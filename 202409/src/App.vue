<script setup>
import { ref, defineAsyncComponent } from "vue";
import Loader from "@/components/Loader.vue";
import DebugModal from "@/components/DebugModal.vue";

//  References to the PhaserGame component (game and scene are exposed)
const phaserRef = ref();
const PhaserGame = defineAsyncComponent(() => import("./game/PhaserGame.vue"));
const isStageDebug = import.meta.env.APP_DEBUG || false;
</script>

<template>
    <client-only>
        <PhaserGame ref="phaserRef" />
    </client-only>
    <Loader />
    <DebugModal v-if="isStageDebug" />
</template>
