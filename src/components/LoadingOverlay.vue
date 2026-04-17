<script setup lang="ts">
defineProps<{
  message?: string
}>()
</script>

<template>
  <div class="loading-screen">
    <div class="spinner"></div>
    <p>{{ message ?? 'Loading...' }}</p>
  </div>
</template>

<style scoped>
.loading-screen {
  position: absolute;
  inset: 0;
  background: rgba(10, 10, 20, 0.9);
  z-index: 2000;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.spinner {
  width: 36px;
  height: 36px;
  border: 3px solid #333;
  border-radius: 50%;
  border-top-color: #4fc3f7;
  animation: spin 0.7s linear infinite;
  margin-bottom: 16px;
}

.loading-screen p {
  color: #aaa;
  font-size: 14px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
