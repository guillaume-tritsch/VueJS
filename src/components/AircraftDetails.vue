<script setup lang="ts">
import { ref, watch } from 'vue'
import axios from 'axios'
import type { AircraftData } from '@/types/flight'

const props = defineProps<{
  icao24: string | null
}>()

const emit = defineEmits<{
  close: []
}>()

const isLoading = ref(false)
const error = ref('')
const info = ref<AircraftData | null>(null)

watch(() => props.icao24, async (id) => {
  if (!id) return

  isLoading.value = true
  error.value = ''
  info.value = null

  try {
    const res = await axios.get<AircraftData>(`https://hexdb.io/api/v1/aircraft/${id}`)
    if (res.data && !res.data.error) {
      info.value = res.data
    } else {
      error.value = 'No data found for this plane.'
    }
  } catch {
    error.value = 'Could not load data.'
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <transition name="slide">
    <div v-if="icao24" class="details-panel card">
      <div class="panel-top">
        <h2>Plane info</h2>
        <button @click="emit('close')">&times;</button>
      </div>

      <div class="panel-body">
        <p v-if="isLoading" class="msg">Loading...</p>

        <p v-else-if="error" class="msg error">{{ error }}</p>

        <div v-else-if="info" class="info-list">
          <div class="info-row">
            <span class="key">ICAO24</span>
            <span>{{ info.ICAO || icao24 }}</span>
          </div>
          <div class="info-row">
            <span class="key">Registration</span>
            <span>{{ info.Registration || 'N/A' }}</span>
          </div>
          <div class="info-row">
            <span class="key">Manufacturer</span>
            <span>{{ info.Manufacturer || 'N/A' }}</span>
          </div>
          <div class="info-row">
            <span class="key">Type</span>
            <span>{{ info.Type || 'N/A' }}</span>
          </div>
          <div class="info-row">
            <span class="key">Operator</span>
            <span>{{ info.RegisteredOwners || 'N/A' }}</span>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.details-panel {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 280px;
  z-index: 1000;
}

.panel-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 15px;
  border-bottom: 1px solid #333;
}

.panel-top h2 {
  font-size: 15px;
  color: white;
}

.panel-top button {
  background: none;
  color: #aaa;
  border: none;
  font-size: 20px;
  cursor: pointer;
}

.panel-top button:hover {
  color: white;
}

.panel-body {
  padding: 12px 15px;
}

.msg {
  text-align: center;
  font-size: 13px;
  color: #aaa;
  padding: 15px 0;
}

.msg.error {
  color: #f87171;
}

.info-row {
  margin-bottom: 10px;
}

.key {
  display: block;
  font-size: 11px;
  color: #888;
  margin-bottom: 2px;
}

.info-row span:last-child {
  color: white;
  font-size: 14px;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.2s, opacity 0.2s;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
  opacity: 0;
}
</style>
