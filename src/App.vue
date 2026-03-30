<script setup lang="ts">
import { onMounted } from 'vue';
import * as Cesium from 'cesium';
import './style.css'; // This brings in Tailwind 4

onMounted(() => {
  const viewer = new Cesium.Viewer('cesiumContainer', {
    terrain: Cesium.Terrain.fromWorldTerrain(),
  });
});

</script>

<template>
  <div class="relative h-screen w-full">
    <div id="cesiumContainer" class="h-full w-full"></div>

    <div
      class="absolute top-4 left-4 z-10 p-4 bg-white/80 backdrop-blur-md rounded-xl shadow-lg border border-slate-200">
      <h1 class="text-xl font-bold text-slate-900">Vite + Cesium + Tailwind 4</h1>
      <p class="text-sm text-slate-600">The modern 3D web stack.</p>
      <button class="mt-3 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
        Take Action
      </button>
    </div>
  </div>
</template>

<!-- <style scoped>
header {
  line-height: 1.5;
  max-height: 100vh;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

nav {
  width: 100%;
  font-size: 12px;
  text-align: center;
  margin-top: 2rem;
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }

  nav {
    text-align: left;
    margin-left: -1rem;
    font-size: 1rem;

    padding: 1rem 0;
    margin-top: 1rem;
  }
}
</style> -->
