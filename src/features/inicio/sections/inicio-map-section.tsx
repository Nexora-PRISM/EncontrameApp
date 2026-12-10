import { MaterialCommunityIcons } from '@expo/vector-icons';
import { forwardRef, useImperativeHandle, useMemo, useRef, type ComponentProps, type RefObject } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';

import { BrandMap, type BrandMapHandle, type MapPadding } from '@/components/brand-map';
import { MapMyLocationFab } from '@/components/map-my-location-fab';
import { Radius, type BrandColors } from '@/constants/brand';
import { Elevation } from '@/constants/theme';
import type { InicioController } from '@/features/inicio/inicio.controller';
import { InicioCategoryFilters } from '@/features/inicio/sections/inicio-category-filters';
import { InicioMapPreviewSection } from '@/features/inicio/sections/inicio-map-preview-section';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';
import { hexToRgba } from '@/lib/map-style';

type SheetGesture = ComponentProps<typeof GestureDetector>['gesture'];

const CARD_RADIUS = 24;
/** Quanto o mapa sobe por cima da faixa do topo (efeito de cartão). */
export const MAP_CARD_OVERLAP = 18;

interface InicioMapSectionProps {
  controller: InicioController;
  mapPadding?: MapPadding;
  /** `overlay` preenche a coluna do mapa no desktop. `card` é o mapa grande do celular. */
  variant?: 'overlay' | 'card';
  /** Arrastar a borda de cima do mapa abre ou fecha os cartões dos alertas. */
  sheetGesture?: SheetGesture;
  /** Cartões visíveis (o puxador anuncia a ação contrária). */
  sheetExpanded?: boolean;
}

export const InicioMapSection = forwardRef<BrandMapHandle, InicioMapSectionProps>(
  function InicioMapSection({ controller, mapPadding, variant = 'overlay', sheetGesture, sheetExpanded = false }, ref) {
    const mapRef = useRef<BrandMapHandle>(null);
    useImperativeHandle(ref, () => ({
      recenterOnUser: () => mapRef.current?.recenterOnUser(),
    }));

    if (variant === 'card') {
      return (
        <MapCard
          mapRef={mapRef}
          controller={controller}
          sheetGesture={sheetGesture}
          sheetExpanded={sheetExpanded}
        />
      );
    }

    return (
      <MapOverlay mapRef={mapRef} controller={controller} mapPadding={mapPadding} />
    );
  },
);

/**
 * Mapa do desktop: a coluna já fica ao lado da lista. Os filtros de idade ficam no header;
 * aqui entram satélite e avisos de segurança. "Adicionar aviso" fica na fileira do rodapé.
 */
function MapOverlay({
  mapRef,
  controller,
  mapPadding,
}: {
  mapRef: RefObject<BrandMapHandle | null>;
  controller: InicioController;
  mapPadding?: MapPadding;
}) {
  const brand = useBrand();
  const styles = useMemo(() => makeCardStyles(brand), [brand]);

  return (
    <View style={[StyleSheet.absoluteFill, overlayStyles.wrapper]}>
      <BrandMap
        ref={mapRef}
        pins={controller.pins}
        userLocation={controller.userLocation}
        onRegionChange={controller.onMapRegionChange}
        mapPadding={mapPadding}
        showLocationFab={false}
        satellite={controller.satellite}
        onMapPress={controller.clearSelection}
        style={overlayStyles.map}
      />
      <MapTools
        controller={controller}
        brand={brand}
        styles={styles}
        top={16}
        bottom={0}
        showAddNote={false}
      />
    </View>
  );
}

/**
 * Mapa grande do celular: filtros por idade no alto; à direita, um grupo de controles (satélite e
 * avisos de segurança); embaixo, "Adicionar aviso" e "minha localização". Tocar num pin abre um
 * cartão flutuante com o resumo (tocar no mapa fecha).
 */
function MapCard({
  mapRef,
  controller,
  sheetGesture,
  sheetExpanded,
}: {
  mapRef: RefObject<BrandMapHandle | null>;
  controller: InicioController;
  sheetGesture?: SheetGesture;
  sheetExpanded: boolean;
}) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeCardStyles(brand), [brand]);

  return (
    <View style={styles.cardShadow}>
      <View style={styles.cardClip}>
        <BrandMap
          ref={mapRef}
          pins={controller.pins}
          userLocation={controller.userLocation}
          onRegionChange={controller.onMapRegionChange}
          showLocationFab={false}
          satellite={controller.satellite}
          onMapPress={controller.clearSelection}
          style={styles.map}
        />

        <InicioCategoryFilters controller={controller} style={styles.chipsScroller} />

        {sheetGesture ? (
          <GestureDetector gesture={sheetGesture}>
            <View
              style={styles.handleHit}
              accessibilityRole="button"
              accessibilityLabel={sheetExpanded ? t('Voltar à fileira') : t('Ver mais pessoas')}
              accessibilityHint={t(
                'Arraste o mapa para baixo para ver mais pessoas. Arraste para cima para voltar à fileira.',
              )}
            >
              <View style={styles.handle} />
            </View>
          </GestureDetector>
        ) : null}

        <MapTools controller={controller} brand={brand} styles={styles} top={86} bottom={16} />

        {controller.hasSelection ? null : (
          <MapMyLocationFab
            onPress={() => mapRef.current?.recenterOnUser()}
            disabled={!controller.userLocation}
            style={styles.locationFab}
          />
        )}

        <InicioMapPreviewSection controller={controller} />
      </View>
    </View>
  );
}

function ControlButton({
  icon,
  label,
  active,
  activeColor,
  activeIconColor,
  badge = 0,
  onPress,
  brand,
  styles,
}: {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  label: string;
  active: boolean;
  activeColor?: string;
  activeIconColor?: string;
  badge?: number;
  onPress: () => void;
  brand: BrandColors;
  styles: CardStyles;
}) {
  const fill = activeColor ?? brand.blue;
  return (
    <Pressable
      onPress={onPress}
      hitSlop={4}
      style={({ pressed }) => [
        styles.control,
        active && { backgroundColor: hexToRgba(fill, 0.2) },
        pressed && styles.pressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: active }}
    >
      <MaterialCommunityIcons
        name={icon}
        size={24}
        color={active ? (activeIconColor ?? brand.blue) : brand.textDark}
      />
      {badge > 0 ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge > 99 ? '99+' : badge}</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

function MapTools({
  controller,
  brand,
  styles,
  top,
  bottom,
  showAddNote = true,
}: {
  controller: InicioController;
  brand: BrandColors;
  styles: CardStyles;
  top: number;
  bottom: number;
  /** No desktop o botão entra na fileira do rodapé, não solto no mapa. */
  showAddNote?: boolean;
}) {
  const t = useT();
  const showEmpty =
    !controller.showPeopleSkeleton &&
    !controller.peopleFailed &&
    !controller.hasSelection &&
    controller.personPinsCount === 0;
  const showAddNoteButton =
    showAddNote && controller.showSafetyNotes && !controller.hasSelection;

  return (
    <>
      <View style={[styles.controls, { top }]}>
        <ControlButton
          icon={controller.satellite ? 'map-outline' : 'satellite-variant'}
          label={controller.satellite ? t('Ver mapa comum') : t('Ver imagem de satélite')}
          active={controller.satellite}
          onPress={controller.toggleSatellite}
          brand={brand}
          styles={styles}
        />
        <View style={styles.controlsDivider} />
        <ControlButton
          icon="shield-alert-outline"
          label={
            controller.showSafetyNotes
              ? t('Esconder avisos de segurança')
              : t('Mostrar avisos de segurança')
          }
          active={controller.showSafetyNotes}
          activeColor={brand.safetyNote}
          activeIconColor={brand.safetyNoteText}
          badge={controller.showSafetyNotes ? controller.safetyNotesCount : 0}
          onPress={controller.toggleSafetyNotes}
          brand={brand}
          styles={styles}
        />
      </View>

      {showEmpty ? (
        <View style={[styles.emptyPill, { top: top + 4 }]} pointerEvents="none">
          <Text style={styles.emptyText}>
            {controller.categoryFilter === 'all'
              ? t('Nenhuma pessoa no mapa por aqui.')
              : t('Nenhuma pessoa desta faixa de idade no mapa.')}
          </Text>
        </View>
      ) : null}

      {showAddNoteButton ? (
        <View style={[styles.addNoteAnchor, { bottom }]} pointerEvents="box-none">
          <Pressable
            onPress={controller.goToNewSafetyNote}
            style={({ pressed }) => [styles.addNote, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel={t('Adicionar aviso de segurança')}
            accessibilityHint={t('Avise sobre uma rua ou lugar perigoso')}
          >
            <MaterialCommunityIcons name="map-marker-plus-outline" size={20} color={brand.safetyNote} />
            <Text style={styles.addNoteText}>{t('Adicionar aviso')}</Text>
          </Pressable>
        </View>
      ) : null}
    </>
  );
}

const overlayStyles = StyleSheet.create({
  wrapper: {
    zIndex: 0,
  },
  map: {
    flex: 1,
    borderWidth: 0,
  },
});

type CardStyles = ReturnType<typeof makeCardStyles>;

function makeCardStyles(brand: BrandColors) {
  return StyleSheet.create({
    cardShadow: {
      flex: 1,
      minHeight: 0,
      marginTop: -MAP_CARD_OVERLAP,
      zIndex: 2,
    },
    cardClip: {
      flex: 1,
      overflow: 'hidden',
      borderTopLeftRadius: CARD_RADIUS,
      borderTopRightRadius: CARD_RADIUS,
      backgroundColor: brand.mapBackground,
    },
    map: {
      flex: 1,
      borderWidth: 0,
      borderTopLeftRadius: CARD_RADIUS,
      borderTopRightRadius: CARD_RADIUS,
    },
    handleHit: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 22,
      zIndex: 4,
      alignItems: 'center',
      justifyContent: 'center',
    },
    handle: {
      width: 40,
      height: 4,
      borderRadius: 2,
      backgroundColor: brand.mapStroke,
    },
    chipsScroller: {
      position: 'absolute',
      top: 26,
      left: 0,
      right: 0,
      zIndex: 3,
    },
    pressed: {
      opacity: 0.8,
    },
    /** Satélite e avisos num só cartão, com borda fina e sombra discreta. */
    controls: {
      position: 'absolute',
      top: 86,
      right: 12,
      zIndex: 3,
      padding: 3,
      gap: 3,
      borderRadius: Radius.lg,
      backgroundColor: brand.surface,
      borderWidth: 1,
      borderColor: brand.divider,
      ...Elevation.card(brand),
    },
    controlsDivider: {
      height: 1,
      marginHorizontal: 8,
      backgroundColor: brand.divider,
    },
    control: {
      width: 44,
      height: 44,
      borderRadius: Radius.md,
      alignItems: 'center',
      justifyContent: 'center',
    },
    badge: {
      position: 'absolute',
      top: -3,
      right: -3,
      minWidth: 18,
      height: 18,
      paddingHorizontal: 4,
      borderRadius: 9,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: brand.safetyNote,
      borderWidth: 2,
      borderColor: brand.surface,
    },
    badgeText: {
      fontSize: 10,
      fontWeight: '800',
      color: brand.onSafetyNote,
    },
    addNoteAnchor: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 16,
      alignItems: 'center',
      zIndex: 3,
    },
    addNote: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      height: 48,
      paddingHorizontal: 20,
      borderRadius: Radius.pill,
      backgroundColor: brand.navy,
      /** Borda clarinha: no mapa escuro o marinho quase some sem ela. */
      borderWidth: 1,
      borderColor: hexToRgba(brand.onPrimary, 0.14),
      ...Elevation.raised(brand),
    },
    addNoteText: {
      fontSize: 15,
      fontWeight: '700',
      color: brand.onPrimary,
    },
    emptyPill: {
      position: 'absolute',
      top: 90,
      left: 12,
      right: 72,
      alignItems: 'flex-start',
      zIndex: 3,
    },
    emptyText: {
      overflow: 'hidden',
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: Radius.md,
      fontSize: 14,
      fontWeight: '700',
      color: brand.textDark,
      backgroundColor: brand.surface,
    },
    locationFab: {
      bottom: 14,
      right: 12,
      zIndex: 3,
    },
  });
}
