import { ref, watch } from 'vue'

export interface FavoriteFlight {
  icao24: string
  callsign: string
  addedAt: number
}

const favorites = ref<FavoriteFlight[]>([])

const saved = localStorage.getItem('skytracker_favorites')
if (saved) {
  try {
    favorites.value = JSON.parse(saved)
  } catch (e) {
    favorites.value = []
  }
}

watch(favorites, (newVal) => {
  localStorage.setItem('skytracker_favorites', JSON.stringify(newVal))
}, { deep: true })

export function useFavorites() {
  const isFavorite = (icao24: string) => {
    return favorites.value.some(f => f.icao24 === icao24)
  }

  const toggleFavorite = (flight: { icao24: string, callsign: string }) => {
    const idx = favorites.value.findIndex(f => f.icao24 === flight.icao24)
    if (idx !== -1) {
      favorites.value.splice(idx, 1)
    } else {
      favorites.value.push({
        icao24: flight.icao24,
        callsign: flight.callsign,
        addedAt: Date.now()
      })
    }
  }

  const removeFavorite = (icao24: string) => {
    const idx = favorites.value.findIndex(f => f.icao24 === icao24)
    if (idx !== -1) {
      favorites.value.splice(idx, 1)
    }
  }

  return {
    favorites,
    isFavorite,
    toggleFavorite,
    removeFavorite
  }
}
