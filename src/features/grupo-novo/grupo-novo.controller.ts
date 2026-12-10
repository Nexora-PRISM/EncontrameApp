import { type Href, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';

import { alertActionError } from '@/lib/action-error';
import { containsContactOrAddress, moderateText } from '@/lib/content-moderation';
import {
  GROUP_DESCRIPTION_MAX,
  GROUP_NAME_MAX,
  GROUP_NAME_MIN,
  GROUP_PHOTO_MAX_BYTES,
  GROUP_PLACE_MAX,
  type GroupCategory,
} from '@/lib/group-rules';
import { useT } from '@/lib/i18n';
import { moderationMessage } from '@/lib/moderation-messages';
import { useSafeBack } from '@/lib/safe-back';
import { usePhotoPicker } from '@/lib/use-photo-picker';
import {
  useCreateGroupMutation,
  useGroupQuery,
  useUpdateGroupMutation,
} from '@/services/grupos/grupos.service';
import type { SaveGroupPayload } from '@/services/grupos/grupos.types';

type Field = 'name' | 'description' | 'category' | 'city' | 'state' | 'neighborhood';

/** Criar grupo (`/grupos/novo`) ou editar (`/grupos/novo?editar=<id>`). */
export function useGrupoNovoController() {
  const t = useT();
  const router = useRouter();
  const goBack = useSafeBack('/grupos' as Href);
  const params = useLocalSearchParams<{ editar?: string | string[] }>();
  const editId = (Array.isArray(params.editar) ? params.editar[0] : params.editar) ?? '';
  const editing = Boolean(editId);

  const existing = useGroupQuery(editId);
  const createMutation = useCreateGroupMutation();
  const updateMutation = useUpdateGroupMutation(editId);
  const photo = usePhotoPicker(GROUP_PHOTO_MAX_BYTES);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<GroupCategory | null>(null);
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [requiresApproval, setRequiresApproval] = useState(true);
  const [removeCurrentPhoto, setRemoveCurrentPhoto] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const filled = useRef(false);

  // Edição: preenche o formulário uma vez, quando o grupo chega.
  useEffect(() => {
    const group = existing.data;
    if (!editing || !group || filled.current) return;
    filled.current = true;
    setName(group.name);
    setDescription(group.description ?? '');
    setCategory(group.category);
    setCity(group.city ?? '');
    setState(group.state ?? '');
    setNeighborhood(group.neighborhood ?? '');
    setRequiresApproval(group.requiresApproval);
  }, [editing, existing.data]);

  const textError = (value: string, field: Field, allowContact = false): string | undefined => {
    if (!value.trim()) return undefined;
    if (!allowContact && containsContactOrAddress(value)) {
      return t('Não coloque telefone, e-mail, @perfil ou endereço com número.');
    }
    const decision = moderateText(value, 'community');
    if (decision.action === 'block') return moderationMessage(decision.category, t);
    return field === 'name' && value.trim().length > GROUP_NAME_MAX
      ? t('Use até {max} caracteres.', { max: GROUP_NAME_MAX })
      : undefined;
  };

  const validate = () => {
    const next: Partial<Record<Field, string>> = {};
    const trimmedName = name.trim();
    if (!trimmedName) next.name = t('Dê um nome ao grupo.');
    else if (trimmedName.length < GROUP_NAME_MIN) next.name = t('Use pelo menos {min} letras.', { min: GROUP_NAME_MIN });
    else next.name = textError(trimmedName, 'name');

    if (description.trim().length > GROUP_DESCRIPTION_MAX) {
      next.description = t('Use até {max} caracteres.', { max: GROUP_DESCRIPTION_MAX });
    } else {
      next.description = textError(description, 'description');
    }

    if (!category) next.category = t('Escolha o assunto do grupo.');
    if (!city.trim()) next.city = t('Informe a cidade do grupo.');
    else if (city.trim().length > GROUP_PLACE_MAX) next.city = t('Use até {max} caracteres.', { max: GROUP_PLACE_MAX });
    next.neighborhood = textError(neighborhood, 'neighborhood');

    const clean = Object.fromEntries(Object.entries(next).filter(([, value]) => Boolean(value)));
    setErrors(clean);
    return Object.keys(clean).length === 0;
  };

  const submit = async () => {
    if (!validate() || !category) return;

    const payload: SaveGroupPayload = {
      name: name.trim(),
      description: description.trim(),
      category,
      city: city.trim(),
      state: state.trim(),
      neighborhood: neighborhood.trim(),
      requiresApproval,
      photoBase64: photo.photoBase64 || null,
      removePhoto: removeCurrentPhoto && !photo.photoBase64,
    };

    try {
      const saved = editing
        ? await updateMutation.mutateAsync(payload)
        : await createMutation.mutateAsync(payload);
      router.replace(`/grupos/${saved.id}` as Href);
    } catch (error) {
      alertActionError(t('Não foi possível salvar o grupo'), error);
      throw error;
    }
  };

  const currentPhotoUrl = removeCurrentPhoto ? null : (existing.data?.photoUrl ?? null);

  return {
    editing,
    loadingExisting: editing && existing.isLoading,
    name,
    setName,
    description,
    setDescription,
    category,
    setCategory,
    city,
    setCity,
    state,
    setState,
    neighborhood,
    setNeighborhood,
    requiresApproval,
    setRequiresApproval,
    errors,
    photoUri: photo.photoUri || currentPhotoUrl || '',
    pickPhoto: photo.pickPhoto,
    removePhoto: () => {
      photo.removePhoto();
      setRemoveCurrentPhoto(true);
    },
    saving: createMutation.isPending || updateMutation.isPending,
    submit,
    goBack,
  };
}

export type GrupoNovoController = ReturnType<typeof useGrupoNovoController>;
