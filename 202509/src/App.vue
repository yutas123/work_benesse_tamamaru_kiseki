<script setup>
import { ref, onMounted } from "vue";
import Loader from "@/components/Loader.vue";
import DebugModal from "@/components/DebugModal.vue";

// References to the PhaserGame component (game and scene are exposed)
const phaserRef = ref();
const PhaserGame = ref(null);
const isStageDebug = import.meta.env.APP_DEBUG || false;

onMounted(async () => {
  console.log("App built in: ", import.meta.env.APP_BUILD_TIME);
  PhaserGame.value = (await import("./game/PhaserGame.vue")).default;
});
</script>

<template>
  <div>
    <client-only>
      <component :is="PhaserGame" ref="phaserRef" />
    </client-only>
    <Loader />
    <!-- <DebugModal v-if="isStageDebug" /> -->
    <DebugModal />
  </div>
</template>

<style lang="scss">
body {
  margin: 0;
  padding: 0;
  color: rgba(255, 255, 255, 0.87);
  background-color: #000000;
  font-family: Arial, Helvetica, sans-serif;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
}

#app {
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  max-width: 1280px;
  max-height: 731px;
  position: relative;
}

@media (min-aspect-ratio: 1280 / 731) {
  #app {
    width: calc(100vh * 1280 / 731);
    height: 100vh;
  }
}

@media (max-aspect-ratio: 1280 / 731) {
  #app {
    width: 100vw;
    height: calc(100vw * 731 / 1280);
  }
}
@media screen and (min-width: 1280) {
  #app {
    max-width: 1280;
    max-height: 731;
  }
}

.spritePosition {
  margin: 10px 0 0 10px;
  font-size: 0.8em;
}

.button {
  width: 140px;
  margin: 10px;
  padding: 10px;
  background-color: #000000;
  color: rgba(255, 255, 255, 0.87);
  border: 1px solid rgba(255, 255, 255, 0.87);
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    border: 1px solid #0ec3c9;
    color: #0ec3c9;
  }

  &:active {
    background-color: #0ec3c9;
  }

  &:disabled {
    cursor: not-allowed;
    border: 1px solid rgba(255, 255, 255, 0.3);
    color: rgba(255, 255, 255, 0.3);
  }
}

canvas {
  max-width: 100%;
}

.common-back-button {
  display: none !important;
}

#tempBack {
  padding: 0 !important;
}

.wrapper-cw-vertical-auto {
  max-width: 1280px !important;
  margin: 0 auto !important;
}

.main {
  max-width: 1280px !important;
  margin: 0 auto !important;
}
</style>
