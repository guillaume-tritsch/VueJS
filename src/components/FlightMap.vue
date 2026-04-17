<script setup lang="ts">
import { ref, shallowRef, onMounted, onUnmounted, watch } from 'vue'
import L from 'leaflet'
import { createPlaneIcon, makePopup } from '@/services/mapService'
import type { FlightState } from '@/types/flight'

const props = defineProps<{
  flights: FlightState[]
}>()

const emit = defineEmits<{
  favorite: [flight: { icao24: string; callsign: string }]
  details: [icao24: string]
}>()

const mapContainer = ref<HTMLElement | null>(null)
const map = shallowRef<L.Map | null>(null)
const markers = new Map<string, L.Marker>()

function updateMarkers(list: FlightState[]) {
  if (!map.value) return

  const active = new Set<string>()

  for (const f of list) {
    active.add(f.icao24)

    const icon = createPlaneIcon(f.altitude, f.heading)
    const popup = makePopup(f.icao24, f.callsign, f.country, f.altitude, f.speed, f.heading)

    let m = markers.get(f.icao24)
    if (m) {
      m.setLatLng([f.lat, f.lng])
      m.setIcon(icon)
      const p = m.getPopup()
      if (p && p.isOpen()) p.setContent(popup)
      else m.bindPopup(popup)
    } else {
      m = L.marker([f.lat, f.lng], { icon }).addTo(map.value!)
      m.bindPopup(popup)
      markers.set(f.icao24, m)
    }
  }

  for (const [id, m] of markers.entries()) {
    if (!active.has(id)) {
      m.remove()
      markers.delete(id)
    }
  }
}

watch(() => props.flights, (v) => updateMarkers(v), { deep: true })

function onLocate(e: Event) {
  const icao24 = (e as CustomEvent).detail
  const f = props.flights.find(p => p.icao24 === icao24)
  if (f && map.value) {
    map.value.setView([f.lat, f.lng], 6)
  }
}

function onFavorite(e: Event) {
  emit('favorite', (e as CustomEvent).detail)
}

function onOpenDetails(e: Event) {
  emit('details', (e as CustomEvent).detail)
}

onMounted(() => {
  if (!mapContainer.value) return

  window.addEventListener('locatePlane', onLocate)
  window.addEventListener('toggleFavorite', onFavorite)
  window.addEventListener('openDetails', onOpenDetails)

  map.value = L.map(mapContainer.value, { zoomControl: false }).setView([20, 0], 3)
  L.control.zoom({ position: 'bottomright' }).addTo(map.value)

  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
    subdomains: 'abcd',
    maxZoom: 19,
  }).addTo(map.value)

  updateMarkers(props.flights)
})

onUnmounted(() => {
  window.removeEventListener('locatePlane', onLocate)
  window.removeEventListener('toggleFavorite', onFavorite)
  window.removeEventListener('openDetails', onOpenDetails)
})
</script>

<template>
  <div ref="mapContainer" class="map-wrapper"></div>
</template>

<style scoped>
.map-wrapper {
  flex: 1;
  width: 100%;
  height: 100%;
  background: #111;
}

:deep(.leaflet-popup-content-wrapper) {
  background: #1a1a2e;
  border: 1px solid #333;
  color: white;
  border-radius: 6px;
  padding: 0;
}

:deep(.leaflet-popup-tip) {
  background: #1a1a2e;
}

:deep(.leaflet-popup-close-button) {
  color: #aaa !important;
}

:deep(.popup-content h3) {
  color: white;
}

:deep(.popup-content p) {
  margin: 3px 0;
  font-size: 13px;
  color: #aaa;
}
</style>
