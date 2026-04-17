<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { getFlights } from '@/services/apiService'
import FlightMap from '@/components/FlightMap.vue'
import DashboardPanel from '@/components/DashboardPanel.vue'
import LoadingOverlay from '@/components/LoadingOverlay.vue'
import ErrorOverlay from '@/components/ErrorOverlay.vue'
import AircraftDetails from '@/components/AircraftDetails.vue'
import { useFavorites } from '@/composables/useFavorites'
import type { FlightState } from '@/types/flight'

const flights = ref<FlightState[]>([])
const search = ref('')
const loading = ref(true)
const error = ref('')
const selectedPlane = ref<string | null>(null)

const { toggleFavorite } = useFavorites()

const shown = computed(() => {
  const q = search.value.trim().toLowerCase()
  let list = flights.value

  if (q) {
    list = list.filter(
      f => f.callsign.toLowerCase().includes(q) || f.country.toLowerCase().includes(q),
    )
  }

  return list.slice(0, 500)
})

const countriesRanking = computed(() => {
  const counts: Record<string, number> = {}
  for (const f of flights.value) {
    counts[f.country] = (counts[f.country] || 0) + 1
  }
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, count]) => ({ name, count }))
})

function onFavorite(flight: { icao24: string; callsign: string }) {
  toggleFavorite(flight)
}

function onOpenDetails(icao24: string) {
  selectedPlane.value = icao24
}

onMounted(async () => {
  try {
    const res = await getFlights()
    const states: unknown[][] = res.data?.states ?? []

    flights.value = states
      .filter((s) => s[5] !== null && s[6] !== null && s[8] === false)
      .map((s): FlightState => ({
        icao24: s[0] as string,
        callsign: ((s[1] as string) || 'UNKNOWN').trim(),
        country: (s[2] as string) || 'Unknown',
        lng: s[5] as number,
        lat: s[6] as number,
        altitude: (s[7] as number) ?? 0,
        speed: s[9] ? Math.round((s[9] as number) * 3.6) : 0,
        heading: (s[10] as number) ?? 0,
      }))
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Failed to load flights.'
    error.value = msg
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="home">
    <DashboardPanel
      :total-count="flights.length"
      :shown-count="shown.length"
      :countries-ranking="countriesRanking"
      :search-query="search"
      @update:search-query="search = $event"
    />

    <FlightMap
      :flights="shown"
      @favorite="onFavorite"
      @details="onOpenDetails"
    />

    <AircraftDetails
      :icao24="selectedPlane"
      @close="selectedPlane = null"
    />

    <LoadingOverlay v-if="loading" message="Loading flights..." />
    <ErrorOverlay v-if="error && flights.length === 0" :message="error" />
  </div>
</template>

<style scoped>
.home {
  position: relative;
  flex: 1;
  width: 100%;
  height: 100%;
  overflow: hidden;
}
</style>
