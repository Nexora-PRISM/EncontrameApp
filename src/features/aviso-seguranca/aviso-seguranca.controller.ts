import { isAxiosError } from 'axios';
import { type Href, useRouter } from 'expo-router';
import { useState } from 'react';

import { moderateText } from '@/lib/content-moderation';
import { confirmAction, showAlert } from '@/lib/dialog';
import { useT } from '@/lib/i18n';
import { moderationMessage } from '@/lib/moderation-messages';
import { useSafeBack } from '@/lib/safe-back';
import {
  containsPersonalData,
  SAFETY_NOTE_REFERENCE_MIN,
  SAFETY_NOTE_VALID_DAYS,
} from '@/lib/safety-notes';
import { findDuplicateSafetyNote, sanitizeSafetyNotes, snapSearchCenter } from '@/lib/safety-note-rules';
import { useUserLocation } from '@/lib/use-user-location';
import {
  useCreateSafetyNoteMutation,
  useNearbySafetyNotesQuery,
  useVoteSafetyNoteMutation,
} from '@/services/safety-notes/safety-notes.service';
import type {
  SafetyNoteCategory,
  SafetyNotePeriod,
} from '@/services/safety-notes/safety-notes.types';

type Point = { latitude: number; longitude: number };
type FieldKey = 'point' | 'category' | 'reference' | 'note' | 'declaration';

/** Publicar um aviso de segurança sobre um lugar (conta conectada; rota protegida). */
export function useAvisoSegurancaController() {
  const t = useT();
  const router = useRouter();
  const goBack = useSafeBack('/inicio');
  const { location, denied: locationDenied } = useUserLocation();
  const createMutation = useCreateSafetyNoteMutation();
  const voteMutation = useVoteSafetyNoteMutation();

  const [chosenPoint, setChosenPoint] = useState<Point | null>(null);
  const [category, setCategory] = useState<SafetyNoteCategory | null>(null);
  const [period, setPeriod] = useState<SafetyNotePeriod>('any');
  const [reference, setReference] = useState('');
  const [note, setNote] = useState('');
  const [declared, setDeclared] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});

  /** Sem toque no mapa, o ponto começa onde a pessoa está (ela pode ajustar). */
  const point: Point | null =
    chosenPoint ?? (location ? { latitude: location.latitude, longitude: location.longitude } : null);

  // Avisos já publicados perto do ponto: um aviso igual vira confirmação, não um segundo pin.
  const nearbyQuery = useNearbySafetyNotesQuery(point ? snapSearchCenter(point) : null, point != null);

  const clearError = (key: FieldKey) =>
    setErrors((current) => (current[key] ? { ...current, [key]: undefined } : current));

  const choosePoint = (latitude: number, longitude: number) => {
    setChosenPoint({ latitude, longitude });
    clearError('point');
  };

  const centerOnMyLocation = () => {
    if (!location) {
      showAlert(
        t('Localização indisponível'),
        t('Permita o acesso à localização ou toque no mapa para marcar o lugar.'),
      );
      return;
    }
    choosePoint(location.latitude, location.longitude);
  };

  const validate = (): Partial<Record<FieldKey, string>> => {
    const found: Partial<Record<FieldKey, string>> = {};
    const personalData = t('Não coloque telefone, CPF, e-mail ou perfil. Fale do lugar, não de pessoas.');
    if (!point) found.point = t('Marque o local no mapa.');
    if (!category) found.category = t('Escolha o tipo de aviso.');
    if (reference.trim().length < SAFETY_NOTE_REFERENCE_MIN) {
      found.reference = t('Escreva uma referência do local (rua, praça ou ponto conhecido).');
    } else if (containsPersonalData(reference)) {
      found.reference = personalData;
    }
    if (note.trim() && containsPersonalData(note)) found.note = personalData;
    if (!found.reference) {
      const check = moderateText(reference, 'community');
      if (check.action === 'block') found.reference = moderationMessage(check.category, t);
    }
    if (!found.note && note.trim()) {
      const check = moderateText(note, 'community');
      if (check.action === 'block') found.note = moderationMessage(check.category, t);
    }
    if (!declared) found.declaration = t('Confirme a declaração para publicar.');
    return found;
  };

  const submit = async () => {
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0 || !point || !category) return;

    const duplicate = findDuplicateSafetyNote(sanitizeSafetyNotes(nearbyQuery.data ?? []), {
      category,
      latitude: point.latitude,
      longitude: point.longitude,
    });
    if (duplicate) {
      if (duplicate.mine) {
        showAlert(
          t('Você já avisou sobre este lugar'),
          t('Já existe um aviso seu igual aqui perto. Ele continua no mapa enquanto for confirmado.'),
        );
        return;
      }
      const confirmExisting = await confirmAction({
        title: t('Já existe um aviso igual aqui perto'),
        message: t('Em vez de publicar outro, confirme o aviso que já existe. Assim o mapa não repete o mesmo relato.'),
        confirmLabel: t('Confirmar o aviso existente'),
      });
      if (!confirmExisting) return;
      try {
        await voteMutation.mutateAsync({ id: duplicate.id, vote: 'confirm' });
        showAlert(t('Aviso confirmado'), t('Obrigado. A confirmação mantém o aviso no mapa por mais tempo.'));
        router.dismissTo('/inicio' as Href);
      } catch (error) {
        if (!isAxiosError(error)) {
          showAlert(t('Não foi possível confirmar'), t('Tente de novo em instantes.'));
        }
      }
      return;
    }

    try {
      await createMutation.mutateAsync({
        category,
        period,
        reference: reference.trim(),
        note: note.trim() || undefined,
        latitude: point.latitude,
        longitude: point.longitude,
        declarationAcceptedAt: new Date().toISOString(),
      });
      showAlert(
        t('Aviso publicado'),
        t('Ele aparece no mapa para quem estiver por perto e fica {days} dias, ou mais se outras pessoas confirmarem.', {
          days: SAFETY_NOTE_VALID_DAYS,
        }),
      );
      router.dismissTo('/inicio' as Href);
    } catch (error) {
      // Erros da API já aparecem no aviso geral de erro; aqui cobre o modo de demonstração.
      if (!isAxiosError(error)) {
        showAlert(t('Não foi possível publicar'), t('Tente de novo em instantes.'));
      }
    }
  };

  return {
    goBack,
    point,
    pointChosen: chosenPoint != null,
    locationDenied,
    choosePoint,
    centerOnMyLocation,
    category,
    setCategory: (value: SafetyNoteCategory) => {
      setCategory(value);
      clearError('category');
    },
    period,
    setPeriod,
    reference,
    setReference: (value: string) => {
      setReference(value);
      clearError('reference');
    },
    note,
    setNote: (value: string) => {
      setNote(value);
      clearError('note');
    },
    declared,
    toggleDeclared: () => {
      setDeclared((current) => !current);
      clearError('declaration');
    },
    errors,
    submit: () => void submit(),
    submitting: createMutation.isPending || voteMutation.isPending,
    goToRules: () => router.push('/regras' as Href),
  };
}

export type AvisoSegurancaController = ReturnType<typeof useAvisoSegurancaController>;
