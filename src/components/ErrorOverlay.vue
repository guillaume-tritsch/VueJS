<script setup lang="ts">
defineProps<{
  message: string
}>()
</script>

<template>
  <div class="error-screen">
    <div class="error-card">
      <h2>Error</h2>
      <p>{{ message }}</p>
    </div>
  </div>
</template>

<style scoped>
.error-screen {
  position: absolute;
  inset: 0;
  background: rgba(10, 10, 20, 0.9);
  z-index: 2000;
  display: flex;
  justify-content: center;
  align-items: center;
}

.error-card {
  background: #1a1a2e;
  border: 1px solid #622;
  border-radius: 8px;
  padding: 20px 30px;
  max-width: 380px;
  text-align: center;
}

.error-card h2 {
  color: #f87171;
  margin-bottom: 10px;
  font-size: 18px;
}

.error-card p {
  color: #ccc;
  line-height: 1.4;
  font-size: 14px;
}
</style>
