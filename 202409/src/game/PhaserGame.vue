<script setup>
import { onMounted, onUnmounted, onBeforeMount, ref, watchEffect, watch } from "vue";
import { EventBus } from "@/game/libs/EventBus";
import { StartGame, width, height } from "./main";
import { useAppStore } from "@/stores/useAppStore";
import SceneDebug from "@/components/SceneDebug.vue";
import { useDocumentVisibility } from '@vueuse/core'

// Save the current scene instance
const gameContainerId = "game-container";
const preventScene = ref();
const currentScene = ref();
const game = ref();
const appStore = useAppStore();
const selectedScene = ref(null);
const isDev = import.meta.env.DEV;
const visibility = useDocumentVisibility()

const scenes = import.meta.glob(["./scenes/*.js"], {
    eager: true,
    import: "default",
});

const sceneKeys = [];
Object.keys(scenes).map((key) => {
    const sceneKey = key.split("/")[2].split(".")[0];
    sceneKeys.push(sceneKey);
});

const startNextScene = () => {
    if (!currentScene.value) return;
    if (isDev) selectedScene.value = currentScene.value.sceneKey;
    preventScene.value.scene.sleep();
    if (preventScene.value.scene.isSleeping(currentScene.value.sceneKey))
        preventScene.value.scene.wake(currentScene.value.sceneKey);
    currentScene.value.scene.start();
};

const handleSceneLoading = (scene) => {
    const { sceneKey, isLoading } = scene;
    appStore.setSceneLoading(sceneKey, isLoading);
};

const handleSceneStart = ({ scene, sceneKey }) => {
    preventScene.value = scene;
    currentScene.value = { scene: scene.scene.get(sceneKey), sceneKey };
    startNextScene();
};

const handleSetWeekgoal = (value) => {
    appStore.setWeekGoal(value);
    game.value.registry.set("thisWeekGoalAccess", value);
};

const handleSetAccess = (value) => {
    // console.log("[handleSetAccess]value", value);
    appStore.setAccess(value);
    dataInit();
};

const handleSetWater = (value) => {
    // console.log("[handleSetWater]value", value);
    appStore.setWater();
    game.value.registry.set("thisMonthTotalWater", value);
};

const init = () => {
    game.value = StartGame(gameContainerId);
    EventBus.on("scene-loading", handleSceneLoading);
    EventBus.on("scene-start", handleSceneStart);
    EventBus.on("set-access", handleSetAccess);
    EventBus.on("set-water", handleSetWater);
    EventBus.on("set-weekgoal", handleSetWeekgoal);

    dataInit();

}

const dataInit = () => {
    game.value.registry.set("isAccessToday", appStore.isAccessToday);
    game.value.registry.set("isFirstThisMonth", appStore.isFirstThisMonth);
    game.value.registry.set("thisMonth", appStore.thisMonth);
    game.value.registry.set("isActiveMode", appStore.isActiveMode);
    game.value.registry.set("showIssue", appStore.showIssue);
    game.value.registry.set(
        "thisMonthTotalAccess",
        appStore.thisMonthTotalAccess,
    );
    game.value.registry.set("keepAccessCount", appStore.keepAccessCount);
    game.value.registry.set("isWaterToady", appStore.isWaterToady);
    game.value.registry.set(
        "thisMonthTotalWater",
        appStore.thisMonthTotalWater,
    );
    game.value.registry.set(
        "thisWeekTotalAccess",
        appStore.thisWeekTotalAccess,
    );
    game.value.registry.set(
        "lastWeekTotalAccess",
        appStore.lastWeekTotalAccess,
    );
    game.value.registry.set("thisWeekGoalAccess", appStore.thisWeekGoalAccess);
    game.value.registry.set(
        "month09Data",
        appStore.getAccessDataByMonth({ year: "2024", month: "09" }),
    );
    game.value.registry.set(
        "month10Data",
        appStore.getAccessDataByMonth({ year: "2024", month: "10" }),
    );
    game.value.registry.set(
        "month11Data",
        appStore.getAccessDataByMonth({ year: "2024", month: "11" }),
    );
}

const resumeMedia = () => {
    if (!game.value) return;

    const isBgmOn = game.value.registry.get("isBgmOn") || false;
    // console.log("isBgmOn", isBgmOn);

    if(!isBgmOn) return;
    game.value.sound.play("bgm", { loop: true });
    // console.log("play bgm");
};

const pauseMedia = () => {
    if (!game.value) return;

    const isBgmOn = game.value.registry.get("isBgmOn") || false;
    // console.log("isBgmOn", isBgmOn);

    if(!isBgmOn) return;
    game.value.sound.stopByKey("bgm");
    // console.log("stop bgm");
};

onBeforeMount(() => {
    appStore.setToday();
    appStore.getAccess();
})

onMounted(() => {
    if(appStore.isDebuging) return;
    init();
});

watch(() => appStore.isDebuging, (value) => {
    if (value) return;
    init();
});

watch(visibility, (current, previous) => {
  if (current === 'visible' && previous === 'hidden') {
    // console.log('🎉 Welcome back!')
    resumeMedia();
  }else{
    // console.log('👋 Bye bye!')
    pauseMedia();
  }
})

onUnmounted(() => {
    if (!game.value) return;
    game.value.destroy(true);
    game.value = null;
    EventBus.removeAllListeners();
});

// watchEffect(() => {
//     if (!game.value) return;
// });

defineExpose({ currentScene, game });
</script>

<template>
    <div
        :id="gameContainerId"
        :style="{ 'max-width': `${width}px`, 'max-height': `${height}px` }"
    ></div>
    <SceneDebug
        :scene-keys="sceneKeys"
        :game="game"
        :selectedScene="selectedScene"
        v-if="game && isDev"
    />
</template>
