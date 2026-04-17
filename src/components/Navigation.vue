<template>
  <header class="nav-bar">
    <div class="nav-brand">
      <span>✈</span>
      <span>Flight Tracker</span>
    </div>
    <nav>
      <router-link to="/" exact-active-class="active">Map</router-link>
      <router-link to="/favorites" active-class="active">Fav</router-link>
    </nav>
  </header>
</template>

<style scoped>
.nav-bar {
  height: 50px;
  background: #1a1a2e;
  border-bottom: 1px solid #333;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  z-index: 2000;
  flex-shrink: 0;
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  color: white;
  font-weight: bold;
  font-size: 16px;
}

nav {
  display: flex;
  gap: 10px;
}

nav a {
  color: #aaa;
  text-decoration: none;
  font-size: 14px;
  padding: 6px 12px;
  border-radius: 4px;
}

nav a:hover {
  color: white;
}

nav a.active {
  color: #4fc3f7;
  background: #16213e;
}
</style>
