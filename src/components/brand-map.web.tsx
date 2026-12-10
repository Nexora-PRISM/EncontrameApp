import { MaterialCommunityIcons } from '@expo/vector-icons';
import { createElement, forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { StyleSheet, Text, View, type ViewStyle } from 'react-native';

import { MapMyLocationFab } from '@/components/map-my-location-fab';
import { Radius, type BrandColors } from '@/constants/brand';
import { useBrand, useBrandColorScheme } from '@/lib/brand-theme';
import { env } from '@/lib/env';
import {
  loadGoogleMapsJs,
  type GoogleCircle,
  type GoogleMap,
  type GoogleMapsApi,
  type GoogleMarker,
  type GoogleOverlayView,
  type GooglePolyline,
  type LatLngLiteral,
} from '@/lib/google-maps-web';
import { useT } from '@/lib/i18n';
import { brandMapStyle } from '@/lib/map-style';
import { type UserLocation, userAccuracyRadius } from '@/lib/use-user-location';

export type MapPinTooltip = {
  title: string;
  subtitle: string;
};

export type MapPin = {
  id: string;
  latitude: number;
  longitude: number;
  label?: string;
  locked?: boolean;
  photoUri?: string;
  draggable?: boolean;
  opacity?: number;
  emphasized?: boolean;
  zIndex?: number;
  tooltip?: MapPinTooltip;
  /** Cor da borda do avatar (cor do status). Sem ela, a borda fica clara. */
  accentColor?: string;
  /** Pulso suave na borda — pessoa com status de busca ativa. */
  pulse?: boolean;
  /** `note`: aviso de segurança da comunidade (marcador âmbar com ícone, sem foto). */
  variant?: 'person' | 'note';
  /** Ícone do marcador `note` (no web o marcador usa sempre o "!"). */
  icon?: keyof typeof MaterialCommunityIcons.glyphMap;
  onPress?: () => void;
};

export type MapPolyline = {
  id: string;
  coordinates: { latitude: number; longitude: number }[];
  dashed?: boolean;
};

export type MapPadding = {
  top: number;
  right: number;
  bottom: number;
  left: number;
};

export type BrandMapHandle = {
  recenterOnUser: () => void;
};

type Props = {
  pins?: MapPin[];
  polylines?: MapPolyline[];
  userLocation?: UserLocation | null;
  onPress?: () => void;
  onMapPress?: (latitude: number, longitude: number) => void;
  onPinDragEnd?: (id: string, latitude: number, longitude: number) => void;
  /** Centro da área vista, depois que a pessoa termina de mover o mapa. */
  onRegionChange?: (center: { latitude: number; longitude: number }) => void;
  rounded?: boolean;
  mapPadding?: MapPadding;
  showLocationFab?: boolean;
  /** Imagem de satélite com nomes de ruas (Google "hybrid"). */
  satellite?: boolean;
  style?: ViewStyle;
};

const DEFAULT_CENTER = { lat: -19.9167, lng: -43.9345 };
const DEFAULT_ZOOM = 12;

function asHtmlElement(node: unknown): HTMLElement | null {
  if (typeof HTMLElement !== 'undefined' && node instanceof HTMLElement) {
    return node;
  }

  return null;
}

function userDotSvg(fill: string, ring: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22"><circle cx="11" cy="11" r="10" fill="${ring}"/><circle cx="11" cy="11" r="7" fill="${fill}"/></svg>`;
}

function pinIconSvg(fill: string, ring: string, iconColor: string, locked: boolean, emphasized: boolean) {
  const icon = locked
    ? '<path fill="ICON" d="M17.2 11.4V10a3.2 3.2 0 0 0-6.4 0v1.4H9.2V20h11.6v-8.6h-3.6zm-4.8-1.4a1.6 1.6 0 0 1 3.2 0v1.4h-3.2V10z"/>'
    : '<circle fill="ICON" cx="14" cy="11" r="3.2"/><path fill="ICON" d="M8.2 20v-1.4c0-2.1 2.6-3.4 5.8-3.4s5.8 1.3 5.8 3.4V20H8.2z"/>';
  const stroke = emphasized ? 4 : 3;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="36" viewBox="0 0 28 36"><circle cx="14" cy="14" r="12" fill="${fill}" stroke="${ring}" stroke-width="${stroke}"/>${icon.replaceAll('ICON', iconColor)}</svg>`;
}

function photoPinSvg(id: string, photoUri: string, ring: string) {
  const clipId = `face-${id.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const href = photoUri.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="36" height="36" viewBox="0 0 36 36"><defs><clipPath id="${clipId}"><circle cx="18" cy="18" r="14"/></clipPath></defs><circle cx="18" cy="18" r="17" fill="${ring}"/><image href="${href}" xlink:href="${href}" x="4" y="4" width="28" height="28" clip-path="url(#${clipId})" preserveAspectRatio="xMidYMid slice"/></svg>`;
}

/** Aviso de segurança: losango âmbar com "!" (o ícone da categoria aparece no cartão). */
function notePinSvg(fill: string, ring: string, mark: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><rect x="6" y="6" width="20" height="20" rx="5" transform="rotate(45 16 16)" fill="${fill}" stroke="${ring}" stroke-width="2.5"/><path d="M16 10.5v7" stroke="${mark}" stroke-width="2.8" stroke-linecap="round"/><circle cx="16" cy="21.5" r="1.7" fill="${mark}"/></svg>`;
}

function pinIcon(pin: MapPin, brand: BrandColors, emphasized = false) {
  if (pin.variant === 'note') {
    return notePinSvg(
      pin.accentColor ?? brand.safetyNote,
      emphasized ? brand.orange : brand.onPrimary,
      brand.onSafetyNote,
    );
  }
  const ring = pin.accentColor ?? brand.onPrimary;
  if (pin.photoUri) {
    return photoPinSvg(pin.id, pin.photoUri, ring);
  }

  return pinIconSvg(brand.avatarBackground, ring, brand.textMuted, Boolean(pin.locked), emphasized);
}

function pinIconSize(pin: MapPin, emphasized: boolean) {
  if (pin.variant === 'note') {
    const size = emphasized ? 42 : 32;
    return { width: size, height: size, anchorX: size / 2, anchorY: size / 2 };
  }
  const photo = Boolean(pin.photoUri);
  if (photo) {
    const size = emphasized ? 48 : 36;
    return { width: size, height: size, anchorX: size / 2, anchorY: size / 2 };
  }

  return emphasized
    ? { width: 40, height: 48, anchorX: 20, anchorY: 20 }
    : { width: 28, height: 36, anchorX: 14, anchorY: 14 };
}

type MarkerEntry = { marker: GoogleMarker; iconKey: string; posKey: string };

function markerPosKey(pin: MapPin) {
  return `${pin.latitude.toFixed(6)},${pin.longitude.toFixed(6)}`;
}

/** Tudo o que muda o desenho do marcador; se não mudou, o ícone não é trocado (sem piscar). */
function markerIconKey(pin: MapPin, emphasized: boolean) {
  return [
    pin.variant ?? 'person',
    pin.photoUri ?? '',
    pin.accentColor ?? '',
    pin.locked ? 1 : 0,
    emphasized ? 1 : 0,
    pin.opacity ?? 1,
    pin.zIndex ?? 1,
  ].join('|');
}

function applyMarkerIcon(
  gmaps: GoogleMapsApi,
  marker: GoogleMarker,
  pin: MapPin,
  brand: BrandColors,
  emphasized: boolean,
) {
  const size = pinIconSize(pin, emphasized);
  marker.setIcon({
    url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(pinIcon(pin, brand, emphasized))}`,
    scaledSize: new gmaps.Size(size.width, size.height),
    anchor: new gmaps.Point(size.anchorX, size.anchorY),
  });
  marker.setOpacity?.(pin.opacity ?? 1);
  marker.setZIndex?.(pin.zIndex ?? 1);
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function createTooltipElement(tooltip: MapPinTooltip, brand: BrandColors) {
  const root = document.createElement('div');
  root.style.position = 'absolute';
  root.style.transform = 'translate(-50%, calc(-100% - 12px))';
  root.style.background = brand.white;
  root.style.color = brand.textDark;
  root.style.padding = '10px 12px';
  root.style.borderRadius = `${Radius.md}px`;
  root.style.border = `1px solid ${brand.divider}`;
  root.style.boxShadow = '0 8px 20px rgba(11, 36, 66, 0.18)';
  root.style.maxWidth = '220px';
  root.style.pointerEvents = 'none';
  root.style.zIndex = '3';
  root.innerHTML = `<div style="font-size:13px;font-weight:800;line-height:1.3">${escapeHtml(tooltip.title)}</div><div style="margin-top:2px;font-size:12px;font-weight:500;color:${brand.textMuted};line-height:1.35">${escapeHtml(tooltip.subtitle)}</div>`;
  return root;
}

function attachTooltipOverlay(
  gmaps: GoogleMapsApi,
  map: GoogleMap,
  position: LatLngLiteral,
  content: HTMLElement,
): GoogleOverlayView {
  const overlay = new gmaps.OverlayView();
  overlay.onAdd = () => {
    overlay.getPanes?.()?.floatPane?.appendChild(content);
  };
  overlay.draw = () => {
    const point = overlay.getProjection?.()?.fromLatLngToDivPixel(position);
    if (!point) {
      return;
    }
    content.style.left = `${point.x}px`;
    content.style.top = `${point.y}px`;
  };
  overlay.onRemove = () => {
    content.remove();
  };
  overlay.setMap(map);
  return overlay;
}

const PIN_RIPPLE_STYLE_ID = 'encontrame-pin-ripple';

function ensurePinRippleStyle() {
  if (typeof document === 'undefined' || document.getElementById(PIN_RIPPLE_STYLE_ID)) {
    return;
  }

  const style = document.createElement('style');
  style.id = PIN_RIPPLE_STYLE_ID;
  style.textContent = `
    @keyframes encontrame-pin-ripple {
      0% { transform: translate(-50%, -50%) scale(0.86); opacity: 0.5; }
      100% { transform: translate(-50%, -50%) scale(1.9); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
}

/** Anel que cresce atrás do pin. Fica no pane do mapa, sem bloquear o clique. */
function attachPinRipple(
  gmaps: GoogleMapsApi,
  map: GoogleMap,
  position: LatLngLiteral,
  color: string,
): GoogleOverlayView {
  ensurePinRippleStyle();
  const root = document.createElement('div');
  root.style.position = 'absolute';
  root.style.width = '0';
  root.style.height = '0';
  root.style.pointerEvents = 'none';

  for (const delay of ['0s', '1.15s']) {
    const ring = document.createElement('span');
    ring.style.position = 'absolute';
    ring.style.left = '0';
    ring.style.top = '0';
    ring.style.width = '34px';
    ring.style.height = '34px';
    ring.style.borderRadius = '50%';
    ring.style.boxSizing = 'border-box';
    ring.style.border = `2px solid ${color}`;
    ring.style.animation = `encontrame-pin-ripple 2.3s ease-out ${delay} infinite`;
    root.appendChild(ring);
  }

  const overlay = new gmaps.OverlayView();
  overlay.onAdd = () => {
    overlay.getPanes?.()?.overlayLayer?.appendChild(root);
  };
  overlay.draw = () => {
    const point = overlay.getProjection?.()?.fromLatLngToDivPixel(position);
    if (!point) {
      return;
    }
    root.style.left = `${point.x}px`;
    root.style.top = `${point.y}px`;
  };
  overlay.onRemove = () => {
    root.remove();
  };
  overlay.setMap(map);
  return overlay;
}

function dashedPolylineOptions(path: LatLngLiteral[], color: string) {
  return {
    path,
    geodesic: true,
    strokeOpacity: 0,
    strokeWeight: 3,
    clickable: false,
    zIndex: 0,
    icons: [
      {
        icon: {
          path: 'M 0,-1 0,1',
          strokeOpacity: 1,
          strokeColor: color,
          scale: 3,
        },
        offset: '0',
        repeat: '14px',
      },
    ],
  };
}

/**
 * Mapa no navegador via Maps JavaScript API.
 * react-native-maps não roda na web; o Metro usa este arquivo no lugar de brand-map.tsx.
 */
export const BrandMap = forwardRef<BrandMapHandle, Props>(function BrandMap(
  {
    pins = [],
    polylines = [],
    userLocation = null,
    onPress,
    onMapPress,
    onPinDragEnd,
    onRegionChange,
    rounded = false,
    mapPadding,
    showLocationFab = true,
    satellite = false,
    style,
  },
  ref,
) {
  const t = useT();
  const brand = useBrand();
  const colorScheme = useBrandColorScheme();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const mapStyle = useMemo(() => brandMapStyle(brand, colorScheme), [brand, colorScheme]);
  const mapStyleRef = useRef(mapStyle);
  const satelliteRef = useRef(satellite);
  const apiKey = env.googleMapsWebApiKey;
  const isPreview = Boolean(onPress);
  const [host, setHost] = useState<HTMLElement | null>(null);
  const mapRef = useRef<GoogleMap | null>(null);
  const mapsApiRef = useRef<GoogleMapsApi | null>(null);
  const markersRef = useRef<GoogleMarker[]>([]);
  const markerEntriesRef = useRef(new Map<string, MarkerEntry>());
  const pinsByIdRef = useRef(new Map<string, MapPin>());
  const markerBrandRef = useRef<BrandColors | null>(null);
  const highlightRef = useRef<{ sticky: string | null; hovered: string | null }>({
    sticky: null,
    hovered: null,
  });
  const rippleOverlaysRef = useRef<GoogleOverlayView[]>([]);
  const rippleEntriesRef = useRef(new Map<string, { key: string; overlay: GoogleOverlayView }>());
  const polylinesRef = useRef<GooglePolyline[]>([]);
  const tooltipRef = useRef<GoogleOverlayView | null>(null);
  const clearHighlightRef = useRef<() => void>(() => undefined);
  const userMarkerRef = useRef<GoogleMarker | null>(null);
  const userCircleRef = useRef<GoogleCircle | null>(null);
  const userLocationRef = useRef(userLocation);
  const onPressRef = useRef(onPress);
  const onRegionChangeRef = useRef(onRegionChange);
  const onMapPressRef = useRef(onMapPress);
  const onPinDragEndRef = useRef(onPinDragEnd);
  const mapPaddingRef = useRef(mapPadding);
  const sessionKey = `${Boolean(apiKey)}:${isPreview}:${host ? 'ready' : 'wait'}`;
  const [session, setSession] = useState<{ key: string; ok: boolean } | null>(null);

  const status = !apiKey
    ? 'missing-key'
    : session?.key !== sessionKey
      ? 'loading'
      : session.ok
        ? 'ready'
        : 'error';

  useEffect(() => {
    onPressRef.current = onPress;
  }, [onPress]);

  useEffect(() => {
    onMapPressRef.current = onMapPress;
  }, [onMapPress]);

  useEffect(() => {
    onRegionChangeRef.current = onRegionChange;
  }, [onRegionChange]);

  useEffect(() => {
    onPinDragEndRef.current = onPinDragEnd;
  }, [onPinDragEnd]);

  useEffect(() => {
    userLocationRef.current = userLocation;
  }, [userLocation]);

  useEffect(() => {
    mapStyleRef.current = mapStyle;
    satelliteRef.current = satellite;
    // No satélite o estilo da marca não se aplica (o Google ignora); volta ao sair.
    mapRef.current?.setOptions({
      styles: satellite ? [] : mapStyle,
      mapTypeId: satellite ? 'hybrid' : 'roadmap',
    });
  }, [mapStyle, satellite]);

  useEffect(() => {
    mapPaddingRef.current = mapPadding;
  }, [mapPadding]);

  useEffect(() => {
    if (!apiKey || !host) {
      return;
    }

    let cancelled = false;
    const listeners: { remove: () => void }[] = [];
    const markerEntries = markerEntriesRef.current;
    const rippleEntries = rippleEntriesRef.current;

    loadGoogleMapsJs(apiKey)
      .then((gmaps) => {
        if (cancelled) {
          return;
        }

        const map = new gmaps.Map(host, {
          center: DEFAULT_CENTER,
          zoom: DEFAULT_ZOOM,
          disableDefaultUI: true,
          zoomControl: false,
          gestureHandling: isPreview ? 'none' : 'greedy',
          clickableIcons: !isPreview,
          keyboardShortcuts: !isPreview,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: false,
          styles: satelliteRef.current ? [] : mapStyleRef.current,
          mapTypeId: satelliteRef.current ? 'hybrid' : 'roadmap',
          padding: mapPaddingRef.current,
        });

        mapsApiRef.current = gmaps;
        mapRef.current = map;
        setSession({ key: sessionKey, ok: true });
        requestAnimationFrame(() => {
          gmaps.event.trigger(map, 'resize');
        });

        listeners.push(
          gmaps.event.addListener(map, 'click', (event) => {
            clearHighlightRef.current();
            if (onPressRef.current) {
              onPressRef.current();
              return;
            }

            const latLng = event?.latLng;
            if (latLng) {
              onMapPressRef.current?.(latLng.lat(), latLng.lng());
            }
          }),
        );

        listeners.push(
          gmaps.event.addListener(map, 'idle', () => {
            const center = map.getCenter?.();
            if (center) {
              onRegionChangeRef.current?.({ latitude: center.lat(), longitude: center.lng() });
            }
          }),
        );

        if (typeof ResizeObserver !== 'undefined') {
          const observer = new ResizeObserver(() => {
            gmaps.event.trigger(map, 'resize');
          });
          observer.observe(host);
          listeners.push({ remove: () => observer.disconnect() });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setSession({ key: sessionKey, ok: false });
        }
      });

    return () => {
      cancelled = true;
      listeners.forEach((listener) => listener.remove());
      tooltipRef.current?.setMap(null);
      tooltipRef.current = null;
      markersRef.current.forEach((marker) => marker.setMap(null));
      markersRef.current = [];
      markerEntries.clear();
      markerBrandRef.current = null;
      rippleOverlaysRef.current.forEach((overlay) => overlay.setMap(null));
      rippleOverlaysRef.current = [];
      rippleEntries.clear();
      polylinesRef.current.forEach((line) => line.setMap(null));
      polylinesRef.current = [];
      userMarkerRef.current?.setMap(null);
      userCircleRef.current?.setMap(null);
      userMarkerRef.current = null;
      userCircleRef.current = null;
      if (mapRef.current && mapsApiRef.current) {
        mapsApiRef.current.event.clearInstanceListeners(mapRef.current);
      }
      mapRef.current = null;
      mapsApiRef.current = null;
    };
  }, [apiKey, host, isPreview, sessionKey]);

  useEffect(() => {
    const map = mapRef.current;
    const gmaps = mapsApiRef.current;
    if (status !== 'ready' || !map || !gmaps) {
      return;
    }

    // Os marcadores são atualizados no lugar (posição, ícone, ordem) em vez de recriados a cada
    // mudança da lista: recriar todos — e trocar o ícone de todos ao passar o mouse — fazia as
    // fotos e os pins piscarem.
    pinsByIdRef.current = new Map(pins.map((pin) => [pin.id, pin]));
    const brandChanged = markerBrandRef.current !== brand;
    markerBrandRef.current = brand;

    const hideTooltip = () => {
      tooltipRef.current?.setMap(null);
      tooltipRef.current = null;
    };

    const showTooltip = (pin: MapPin) => {
      hideTooltip();
      if (!pin.tooltip) {
        return;
      }
      const content = createTooltipElement(pin.tooltip, brand);
      tooltipRef.current = attachTooltipOverlay(gmaps, map, {
        lat: pin.latitude,
        lng: pin.longitude,
      }, content);
    };

    /** Troca o ícone só dos marcadores cujo destaque mudou. */
    const setEmphasized = (pinId: string | null) => {
      markerEntriesRef.current.forEach((entry, id) => {
        const pin = pinsByIdRef.current.get(id);
        if (!pin) {
          return;
        }
        const emphasized = id === pinId || Boolean(pin.emphasized);
        const iconKey = markerIconKey(pin, emphasized);
        if (entry.iconKey === iconKey) {
          return;
        }
        applyMarkerIcon(gmaps, entry.marker, pin, brand, emphasized);
        entry.iconKey = iconKey;
      });
    };

    const activeId = () => highlightRef.current.sticky ?? highlightRef.current.hovered;

    clearHighlightRef.current = () => {
      highlightRef.current = { sticky: null, hovered: null };
      hideTooltip();
      setEmphasized(null);
    };

    const createMarker = (pin: MapPin) => {
      const emphasized = Boolean(pin.emphasized);
      const size = pinIconSize(pin, emphasized);
      const marker = new gmaps.Marker({
        map,
        position: { lat: pin.latitude, lng: pin.longitude },
        title: pin.tooltip ? undefined : pin.label,
        draggable: Boolean(pin.draggable) && !onPressRef.current,
        opacity: pin.opacity ?? 1,
        zIndex: pin.zIndex ?? 1,
        icon: {
          url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(pinIcon(pin, brand, emphasized))}`,
          scaledSize: new gmaps.Size(size.width, size.height),
          anchor: new gmaps.Point(size.anchorX, size.anchorY),
        },
      });
      const id = pin.id;
      const current = () => pinsByIdRef.current.get(id);

      gmaps.event.addListener(marker, 'mouseover', () => {
        const latest = current();
        if (onPressRef.current || !latest) {
          return;
        }
        highlightRef.current.hovered = id;
        setEmphasized(activeId());
        showTooltip(latest);
      });

      gmaps.event.addListener(marker, 'mouseout', () => {
        if (onPressRef.current) {
          return;
        }
        highlightRef.current.hovered = null;
        const stickyId = highlightRef.current.sticky;
        if (stickyId) {
          const stickyPin = pinsByIdRef.current.get(stickyId);
          setEmphasized(stickyId);
          if (stickyPin) {
            showTooltip(stickyPin);
          }
          return;
        }
        hideTooltip();
        setEmphasized(null);
      });

      gmaps.event.addListener(marker, 'click', () => {
        if (onPressRef.current) {
          onPressRef.current();
          return;
        }
        const latest = current();
        if (!latest) {
          return;
        }
        highlightRef.current.sticky = id;
        setEmphasized(id);
        showTooltip(latest);
        latest.onPress?.();
      });

      gmaps.event.addListener(marker, 'dragend', () => {
        const position = marker.getPosition?.();
        if (!position) {
          return;
        }
        onPinDragEndRef.current?.(id, position.lat(), position.lng());
      });

      return { marker, iconKey: markerIconKey(pin, emphasized), posKey: markerPosKey(pin) };
    };

    const seen = new Set<string>();
    for (const pin of pins) {
      seen.add(pin.id);
      const entry = markerEntriesRef.current.get(pin.id);
      if (!entry) {
        markerEntriesRef.current.set(pin.id, createMarker(pin));
        continue;
      }
      const posKey = markerPosKey(pin);
      if (entry.posKey !== posKey) {
        entry.marker.setPosition({ lat: pin.latitude, lng: pin.longitude });
        entry.posKey = posKey;
      }
      const emphasized =
        Boolean(pin.emphasized) ||
        pin.id === (highlightRef.current.sticky ?? highlightRef.current.hovered);
      const iconKey = markerIconKey(pin, emphasized);
      if (brandChanged || entry.iconKey !== iconKey) {
        applyMarkerIcon(gmaps, entry.marker, pin, brand, emphasized);
        entry.iconKey = iconKey;
      } else {
        entry.marker.setOpacity?.(pin.opacity ?? 1);
        entry.marker.setZIndex?.(pin.zIndex ?? 1);
      }
      entry.marker.setTitle?.(pin.tooltip ? '' : (pin.label ?? ''));
      entry.marker.setDraggable?.(Boolean(pin.draggable) && !onPressRef.current);
    }
    markerEntriesRef.current.forEach((entry, id) => {
      if (!seen.has(id)) {
        entry.marker.setMap(null);
        markerEntriesRef.current.delete(id);
      }
    });
    markersRef.current = Array.from(markerEntriesRef.current.values()).map((entry) => entry.marker);

    const stickyId = highlightRef.current.sticky;
    if (stickyId && !seen.has(stickyId)) {
      highlightRef.current.sticky = null;
      hideTooltip();
    }

    // Ondas de quem está sendo procurado: também mantidas, para a animação não reiniciar.
    const rippleSeen = new Set<string>();
    for (const pin of pins) {
      if (!pin.pulse || pin.variant === 'note' || !pin.accentColor) {
        continue;
      }
      const key = `${markerPosKey(pin)}|${pin.accentColor}`;
      rippleSeen.add(pin.id);
      const existing = rippleEntriesRef.current.get(pin.id);
      if (existing && existing.key === key) {
        continue;
      }
      existing?.overlay.setMap(null);
      rippleEntriesRef.current.set(pin.id, {
        key,
        overlay: attachPinRipple(gmaps, map, { lat: pin.latitude, lng: pin.longitude }, pin.accentColor),
      });
    }
    rippleEntriesRef.current.forEach((entry, id) => {
      if (!rippleSeen.has(id)) {
        entry.overlay.setMap(null);
        rippleEntriesRef.current.delete(id);
      }
    });
    rippleOverlaysRef.current = Array.from(rippleEntriesRef.current.values()).map(
      (entry) => entry.overlay,
    );

    polylinesRef.current.forEach((line) => line.setMap(null));
    polylinesRef.current = polylines.map((line) => {
      const path = line.coordinates.map((point) => ({
        lat: point.latitude,
        lng: point.longitude,
      }));
      return new gmaps.Polyline(
        line.dashed
          ? { map, ...dashedPolylineOptions(path, brand.blue) }
          : {
              map,
              path,
              geodesic: true,
              strokeColor: brand.blue,
              strokeOpacity: 1,
              strokeWeight: 3,
              clickable: false,
              zIndex: 0,
            },
      );
    });
  }, [brand, pins, polylines, status]);

  useEffect(() => {
    const map = mapRef.current;
    const gmaps = mapsApiRef.current;
    if (status !== 'ready' || !map || !gmaps) {
      return;
    }

    if (!userLocation) {
      userMarkerRef.current?.setMap(null);
      userCircleRef.current?.setMap(null);
      userMarkerRef.current = null;
      userCircleRef.current = null;
      return;
    }

    const position = { lat: userLocation.latitude, lng: userLocation.longitude };
    const radius = userAccuracyRadius(userLocation.accuracy);

    if (!userMarkerRef.current) {
      const marker = new gmaps.Marker({
        map,
        position,
        title: t('Você está aqui'),
        zIndex: 10,
        icon: {
          url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
            userDotSvg(brand.blue, brand.onPrimary),
          )}`,
          scaledSize: new gmaps.Size(22, 22),
          anchor: new gmaps.Point(11, 11),
        },
      });

      if (onPressRef.current) {
        gmaps.event.addListener(marker, 'click', () => {
          onPressRef.current?.();
        });
      }

      userMarkerRef.current = marker;
    } else {
      userMarkerRef.current.setPosition(position);
      userMarkerRef.current.setTitle?.(t('Você está aqui'));
      userMarkerRef.current.setIcon({
        url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
          userDotSvg(brand.blue, brand.onPrimary),
        )}`,
        scaledSize: new gmaps.Size(22, 22),
        anchor: new gmaps.Point(11, 11),
      });
    }

    if (!userCircleRef.current) {
      userCircleRef.current = new gmaps.Circle({
        map,
        center: position,
        radius,
        fillColor: brand.blue,
        fillOpacity: 0.18,
        strokeColor: brand.blue,
        strokeOpacity: 0.4,
        strokeWeight: 1,
        clickable: false,
      });
      return;
    }

    userCircleRef.current.setCenter(position);
    userCircleRef.current.setRadius(radius);
    userCircleRef.current.setOptions({
      fillColor: brand.blue,
      strokeColor: brand.blue,
    });
  }, [brand.blue, brand.onPrimary, status, t, userLocation]);

  const fallbackMessage =
    status === 'missing-key'
      ? t('Defina EXPO_PUBLIC_GOOGLE_MAPS_WEB_API_KEY no ambiente')
      : t('Não foi possível carregar o mapa');
  const mapBoxStyle = [styles.map, rounded && styles.rounded, style];
  const flattened = StyleSheet.flatten(mapBoxStyle) as ViewStyle;
  const fillsParent = flattened.height == null && flattened.minHeight == null;
  const explicitHeight = typeof flattened.height === 'number' ? flattened.height : undefined;

  const recenterOnUser = () => {
    const map = mapRef.current;
    if (!map || !userLocation) {
      return;
    }
    map.setCenter({ lat: userLocation.latitude, lng: userLocation.longitude });
    map.setZoom(16);
  };

  useImperativeHandle(ref, () => ({ recenterOnUser }));

  return (
    <View style={[styles.map, fillsParent && styles.fill, rounded && styles.rounded, style]}>
      {apiKey
        ? createElement('div', {
            ref: (node: HTMLDivElement | null) => {
              const element = asHtmlElement(node);
              setHost((current) => (current === element ? current : element));
            },
            style: {
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: explicitHeight ?? '100%',
              minHeight: explicitHeight,
              overflow: 'hidden',
              borderRadius: rounded ? Radius.lg : 0,
            },
          })
        : null}

      {status === 'missing-key' || status === 'error' ? (
        <View style={styles.fallback} pointerEvents="none">
          <MaterialCommunityIcons name="map-outline" size={40} color={brand.mapStroke} />
          <Text style={styles.hint}>{fallbackMessage}</Text>
        </View>
      ) : null}
      {isPreview || !showLocationFab ? null : (
        <MapMyLocationFab onPress={recenterOnUser} disabled={!userLocation} />
      )}
    </View>
  );
});

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    map: {
      position: 'relative',
      backgroundColor: brand.mapBackground,
      borderWidth: 1,
      borderColor: brand.mapStroke,
      overflow: 'hidden',
    },
    fill: {
      flex: 1,
    },
    rounded: {
      borderRadius: Radius.lg,
      overflow: 'hidden',
    },
    fallback: {
      ...StyleSheet.absoluteFill,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
    },
    hint: {
      fontSize: 13,
      fontWeight: '600',
      color: brand.textMuted,
      textAlign: 'center',
      paddingHorizontal: 16,
    },
  });
}
