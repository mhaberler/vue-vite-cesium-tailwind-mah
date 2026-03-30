<script setup lang="ts">
import { onMounted } from 'vue'
import * as Cesium from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css'

onMounted(() => {
  new Cesium.Viewer('cesiumContainer', {
    terrain: Cesium.Terrain.fromWorldTerrain(),
  })
})
</script>

<template>
  <div class="relative h-screen w-full">
    <div id="cesiumContainer" class="h-full w-full"></div>
  </div>
</template>
