<script setup lang="ts">
import { ref, computed } from 'vue'
import { useFavorites } from '@/composables/useFavorites'
import type { FavoriteFlight } from '@/composables/useFavorites'

const { favorites, removeFavorite } = useFavorites()

type SortKey = keyof Pick<FavoriteFlight, 'addedAt' | 'callsign'>

const sortKey = ref<SortKey>('addedAt')
const sortDesc = ref(true)

const sorted = computed(() => {
  return [...favorites.value].sort((a, b) => {
    let cmp = 0
    if (sortKey.value === 'addedAt') {
      cmp = a.addedAt - b.addedAt
    } else {
      cmp = a.callsign.localeCompare(b.callsign)
    }
    return sortDesc.value ? -cmp : cmp
  })
})

function sortBy(key: SortKey) {
  if (sortKey.value === key) {
    sortDesc.value = !sortDesc.value
  } else {
    sortKey.value = key
    sortDesc.value = false
  }
}

function formatDate(ts: number): string {
  return new Date(ts).toLocaleString()
}
</script>

<template>
  <div class="fav-page">
    <div class="fav-container card">
      <div class="fav-header">
        <h1>Favorites</h1>
        <p>Saved planes</p>
      </div>

      <div class="fav-body">
        <table v-if="sorted.length > 0">
          <thead>
            <tr>
              <th @click="sortBy('callsign')" class="sortable">
                Callsign
                <span v-if="sortKey === 'callsign'">{{ sortDesc ? '↓' : '↑' }}</span>
              </th>
              <th>ICAO24</th>
              <th @click="sortBy('addedAt')" class="sortable">
                Added
                <span v-if="sortKey === 'addedAt'">{{ sortDesc ? '↓' : '↑' }}</span>
              </th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <transition-group name="row">
              <tr v-for="f in sorted" :key="f.icao24">
                <td class="td-callsign">{{ f.callsign }}</td>
                <td class="td-icao">{{ f.icao24 }}</td>
                <td>{{ formatDate(f.addedAt) }}</td>
                <td>
                  <button @click="removeFavorite(f.icao24)" class="btn-remove">Remove</button>
                </td>
              </tr>
            </transition-group>
          </tbody>
        </table>

        <div v-else class="empty">
          Their is no favorite for the moment
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fav-page {
  flex: 1;
  padding: 30px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  overflow-y: auto;
}

.fav-container {
  width: 100%;
  max-width: 800px;
}

.fav-header {
  padding: 18px 20px;
  border-bottom: 1px solid #333;
}

.fav-header h1 {
  font-size: 20px;
  color: white;
  margin-bottom: 4px;
}

.fav-header p {
  color: #aaa;
  font-size: 13px;
}

.fav-body {
  padding: 15px 20px;
}

table {
  width: 100%;
  border-collapse: collapse;
  color: #ddd;
  font-size: 13px;
}

th,
td {
  padding: 8px 12px;
  text-align: left;
  border-bottom: 1px solid #222;
}

th {
  color: #888;
  font-size: 12px;
}

th.sortable {
  cursor: pointer;
}

th.sortable:hover {
  color: white;
}

.td-callsign {
  color: #4fc3f7;
  font-weight: bold;
}

.td-icao {
  font-family: monospace;
  color: #b39ddb;
}

.btn-remove {
  background: #2a1a1a;
  color: #f87171;
  border: 1px solid #444;
  padding: 4px 10px;
  border-radius: 3px;
  cursor: pointer;
  font-size: 12px;
  font-family: inherit;
}

.btn-remove:hover {
  background: #3a1a1a;
}

.empty {
  text-align: center;
  padding: 40px 15px;
  color: #888;
  font-size: 14px;
}

.row-enter-active,
.row-leave-active {
  transition: opacity 0.2s;
}

.row-enter-from,
.row-leave-to {
  opacity: 0;
}
</style>
