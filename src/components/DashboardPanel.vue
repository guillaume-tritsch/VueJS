<script setup lang="ts">
import type { CountryEntry } from '@/types/flight'

defineProps<{
  totalCount: number
  shownCount: number
  countriesRanking: CountryEntry[]
  searchQuery: string
}>()

const emit = defineEmits<{
  'update:searchQuery': [value: string]
}>()
</script>

<template>
  <aside class="sidebar card">
    <h2>Dashboard</h2>

    <div class="stats">
      <div class="stat-item">
        <span class="stat-number">{{ totalCount }}</span>
        <span>Total planes</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">{{ shownCount }}</span>
        <span>Displayed planes</span>
      </div>
    </div>

    <div class="search-section">
      <label for="search-input">Search</label>
      <input
        id="search-input"
        type="text"
        :value="searchQuery"
        @input="emit('update:searchQuery', ($event.target as HTMLInputElement).value)"
      />
    </div>

    <div class="countries-section">
      <h3>Plane by country</h3>
      <ul>
        <li v-for="(c, i) in countriesRanking" :key="i">
          <span>{{ c.name }}</span>
          <span class="flight-count">{{ c.count }}</span>
        </li>
      </ul>
    </div>

    <div class="legend-section">
      <h3>Colors</h3>
      <div class="legend-item"><span class="dot" style="background:#f87171"></span> < 3 000 m</div>
      <div class="legend-item"><span class="dot" style="background:#fbbf24"></span> 3000 – 8000 m</div>
      <div class="legend-item"><span class="dot" style="background:#4fc3f7"></span> > 8 000 m</div>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  position: absolute;
  top: 10px;
  left: 10px;
  bottom: 10px;
  width: 280px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  padding: 15px;
  gap: 15px;
  overflow-y: auto;
  font-size: 13px;
}

.sidebar h2 {
  font-size: 17px;
  color: white;
  padding-bottom: 10px;
  border-bottom: 1px solid #333;
}

.stats {
  display: flex;
  gap: 8px;
}

.stat-item {
  flex: 1;
  background: #16213e;
  border: 1px solid #333;
  border-radius: 6px;
  padding: 10px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 2px;
  color: #ccc;
  font-size: 12px;
}

.stat-number {
  font-size: 20px;
  font-weight: bold;
  color: white;
}

.search-section {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.search-section label {
  font-size: 12px;
  color: #aaa;
}

.search-section input {
  background: #16213e;
  border: 1px solid #333;
  color: white;
  padding: 8px 10px;
  border-radius: 4px;
  outline: none;
  font-family: inherit;
  font-size: 13px;
}

.search-section input:focus {
  border-color: #4fc3f7;
}

.countries-section h3,
.legend-section h3 {
  font-size: 12px;
  color: #aaa;
  border-bottom: 1px solid #333;
  padding-bottom: 5px;
  margin-bottom: 8px;
}

.countries-section ul {
  list-style: none;
  padding: 0;
}

.countries-section li {
  display: flex;
  justify-content: space-between;
  padding: 4px 0;
  color: #ccc;
}

.flight-count {
  color: #4fc3f7;
  font-weight: bold;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #ccc;
  margin-bottom: 4px;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: inline-block;
}
</style>
