// The map and its pins. Imported only by the field finder, and only when that page runs.
import * as maplibregl from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
// As a URL, not an import, or the build links this stylesheet from every page with sections.
import styleUrl from 'maplibre-gl/dist/maplibre-gl.css?url';
import type { FieldFacts } from './fields';

// OpenFreeMap: free tiles with no key. Attribution comes with the style.
const STYLE = 'https://tiles.openfreemap.org/styles/positron';

export async function createFieldMap(container: HTMLElement, fields: Map<string, FieldFacts>, onSelect: (slug: string) => void) {
  maplibregl.setWorkerUrl(workerUrl);
  const sheet = document.createElement('link');
  sheet.rel = 'stylesheet';
  sheet.href = styleUrl;
  document.head.append(sheet);
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const map = new maplibregl.Map({
    container,
    style: STYLE,
    center: [-96, 38],
    zoom: 3,
    // Two fingers (or Ctrl and scroll) move the map, so it never traps page scrolling.
    cooperativeGestures: true,
    dragRotate: false,
  });
  map.addControl(new maplibregl.NavigationControl({ showCompass: false }));

  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Map timed out')), 15_000);
    map.once('load', () => {
      clearTimeout(timer);
      resolve();
    });
    // If the style itself can't be fetched, say so at once. A missing tile is not fatal.
    let styled = false;
    map.once('style.load', () => (styled = true));
    map.on('error', (event) => {
      if (!styled) reject(event.error);
    });
  }).catch((error) => {
    map.remove();
    throw error;
  });

  const markers = new Map(
    [...fields].map(([slug, field]) => {
      const pin = document.createElement('button');
      pin.type = 'button';
      pin.className = 'field-pin';
      pin.setAttribute('aria-label', `${field.name}, ${field.city}, ${field.state}`);
      pin.setAttribute('aria-pressed', 'false');
      pin.addEventListener('click', (event) => {
        event.stopPropagation();
        onSelect(slug);
      });
      const marker = new maplibregl.Marker({ element: pin }).setLngLat([field.longitude, field.latitude]).addTo(map);
      return [slug, marker] as const;
    }),
  );

  return {
    show(slugs: string[]) {
      const bounds = new maplibregl.LngLatBounds();
      for (const [slug, marker] of markers) {
        const on = slugs.includes(slug);
        marker.getElement().hidden = !on;
        if (on) bounds.extend(marker.getLngLat());
      }
      if (slugs.length) map.fitBounds(bounds, { padding: { top: 48, right: 80, bottom: 72, left: 40 }, maxZoom: 9, animate: false });
    },
    select(slug: string, move: boolean) {
      for (const [other, marker] of markers) marker.getElement().setAttribute('aria-pressed', String(other === slug));
      const marker = markers.get(slug);
      if (marker && move) map.easeTo({ center: marker.getLngLat(), zoom: Math.max(map.getZoom(), 6), duration: still.matches ? 0 : 500 });
    },
    remove() {
      map.remove();
    },
  };
}
