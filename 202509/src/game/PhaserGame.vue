<script setup>
import {
  onMounted,
  onUnmounted,
  onBeforeMount,
  computed,
  ref,
  watchEffect,
  reactive,
  toRaw,
  watch,
} from "vue";
import { Main, DefaultScene, Preloader, EventBus } from "phaser-ez";
import { useAppStore } from "@/stores/useAppStore";
import SceneDebug from "@/components/SceneDebug.vue";
import DebugModal from "@/components/DebugModal.vue";
import DebugLog from "@/components/DebugLog.vue";
import { useDocumentVisibility } from "@vueuse/core";
import Phaser from "phaser-ez/Phaser";
import Live2dPlugin from "phaser3-rex-plugins/plugins/live2d-plugin.js";
import apiCall from "@/api/SampleApi";

const appStore = useAppStore();
const isDev = import.meta.env.DEV;
const isStageDebug = import.meta.env.APP_DEBUG || false;
const logs = ref([]);
// Save the current scene instance
const gameContainerId = "game-container";
const game = ref();
const selectedScene = ref(null);
const scenesStatus = reactive(new Map());
const scenesKeys = computed(() => {
  return Array.from(toRaw(scenesStatus).keys());
});
const visibility = useDocumentVisibility();
const width = 1280;
const height = 731;

const formatDate = (date, sep = "") => {
  const yyyy = date.getFullYear();
  const mm = ("00" + (date.getMonth() + 1)).slice(-2);
  const dd = ("00" + date.getDate()).slice(-2);

  return `${yyyy}${sep}${mm}${sep}${dd}`;
};

const today = formatDate(new Date(appStore.today), "/");

const startGame = async () => {
  // Phaser configuration
  // https://newdocs.phaser.io/docs/3.70.0/Phaser.Types.Core.GameConfig
  const config = {
    parent: gameContainerId,
    type: Phaser.WEBGL,
    width: width,
    height: height,
    backgroundColor: "#028af8",
    autoStart: false,
    dom: {
      createContainer: true,
    },
    scale: {
      // mode: Phaser.Scale.FIT, // フィットモードを使用
      // autoCenter: Phaser.Scale.CENTER_BOTH, // 親要素の中央に配置
      width: width,
      height: height,
    },
    physics: {
      default: "arcade",
      arcade: {
        debug: false,
        gravity: { y: 0 },
      },
    },
    plugins: {
      global: [
        {
          key: "rexLive2d",
          plugin: Live2dPlugin,
          start: true,
        },
      ],
    },
  };
  // シーンの読み込み
  const sceneModules = import.meta.glob(["./scenes/*.js"], {
    import: "default",
  });
  const scenes = {};
  for (const [path, importer] of Object.entries(sceneModules)) {
    scenes[path] = await importer();
  }

  // サウンド、画像、ビデオの読み込みおよび設定
  DefaultScene.loadOption = {
    xhrSettings: {
      withCredentials: true,
    },
  };
  DefaultScene.soundsContext = import.meta.glob("@/assets/sounds/**/*", {
    eager: true,
  });
  DefaultScene.imagesContext = import.meta.glob("@/assets/images/**/*", {
    eager: true,
  });
  DefaultScene.videosContext = import.meta.glob("@/assets/videos/**/*", {
    eager: true,
  });

  const phaser = Main({
    config: config,
    scenes: scenes,
  });
  game.value = phaser.game;
  for (const [key, value] of phaser.scenesStatus.entries()) {
    scenesStatus.set(key, value);
  }
  if (scenesStatus) {
    const sceneKeys = Array.from(toRaw(scenesStatus).keys());

    sceneKeys.forEach((sceneKey) => {
      appStore.addScene(sceneKey);
    });
  }

  dataInit();

  // Preloaderの設定
  Preloader.nextSceneKey = `ID002_${appStore.currentIssue}`;
  Preloader.config.autoStart = false;

  const monthLoginWithTwo = appStore.getMonthLoginArray.some(num => num >= 2);
  const allLoginWithTwo = appStore.getAllLoginArray.some(num => num >= 2);
  const weekLoginWithTwo = appStore.getWeekLoginArray.some(num => num >= 2);
  const todayLogin = game.value.registry.get("thisTodayLogin") || 0;
  const stage = game.value.registry.get("stage");
  const isChapter2 = stage === 5 || stage === 6;
  const wandLevel = game.value.registry.get("wandLevel");

  // TODO 
  // if(appStore.showMonthMovie) {
  if (!monthLoginWithTwo) {
    console.log("今月ログインログが2の日がない");
    Preloader.nextSceneKey = `ID002_${appStore.currentIssue}`;
  } else if (!allLoginWithTwo) {
    console.log("今までにログインログが2の日がない");
    Preloader.nextSceneKey = "ID011";
  } else if (!weekLoginWithTwo) {
    console.log("今週ログインログが2の日がない");
    Preloader.nextSceneKey = "ID003";
  } else if (todayLogin < 3) {
    console.log("今日のログインログが3以下");
    if ((!isChapter2 && wandLevel === 4) || (isChapter2 && wandLevel === 5)) {
      appStore.setTodayLoginLog(3);
      Preloader.nextSceneKey = `ID005_${appStore.currentIssue}`;
    } else {
      appStore.setTodayLoginLog(2);
      Preloader.nextSceneKey = "ID004";
    }
  } else {
    console.log("今日のログインログが3以上");
    Preloader.nextSceneKey = `ID005_${appStore.currentIssue}`;
  }

  EventBus.on("scene-loading", (scene) => {
    const { sceneKey, isLoading } = scene;
    appStore.setSceneLoading(sceneKey, isLoading);
    console.log(
      `[scene-loading] sceneKey: ${sceneKey}, isLoading: ${isLoading}`
    );
    if(sceneKey === "Preloader" && isLoading) {
      const preloaderScene = game.value.scene.getScene(sceneKey);
      preloaderScene.load.setBaseURL(import.meta.env.VITE_APP_BASE_URL);
      preloaderScene.load.bitmapFont(
        "SlumpStd-DB-Brown",
        "assets/fonts/bitmap/SlumpStd-DB-Brown.png",
        "assets/fonts/bitmap/SlumpStd-DB-Brown.xml"
      );
      preloaderScene.load.bitmapFont(
        "VAGRoundedcustom-Regular-Orange",
        "assets/fonts/bitmap/VAGRoundedcustom-Regular-Orange.png",
        "assets/fonts/bitmap/VAGRoundedcustom-Regular-Orange.xml"
      );
      preloaderScene.load.bitmapFont(
        "VAGRoundedcustom-Regular-Brown",
        "assets/fonts/bitmap/VAGRoundedcustom-Regular-Brown.png",
        "assets/fonts/bitmap/VAGRoundedcustom-Regular-Brown.xml"
      );
      preloaderScene.load.bitmapFont(
        "VAGRoundedcustom-Regular-Blue",
        "assets/fonts/bitmap/VAGRoundedcustom-Regular-Blue.png",
        "assets/fonts/bitmap/VAGRoundedcustom-Regular-Blue.xml"
      );
      preloaderScene.load.bitmapFont(
        "VAGRoundedcustom-Regular-Red",
        "assets/fonts/bitmap/VAGRoundedcustom-Regular-Red.png",
        "assets/fonts/bitmap/VAGRoundedcustom-Regular-Red.xml"
      );
      preloaderScene.load.bitmapFont(
        "VAGRoundedcustom-Regular-Yellow",
        "assets/fonts/bitmap/VAGRoundedcustom-Regular-Yellow.png",
        "assets/fonts/bitmap/VAGRoundedcustom-Regular-Yellow.xml"
      );
    }
  });

  EventBus.on("scene-start", (scene) => {
    selectedScene.value = scene.sceneKey;
  });

  EventBus.on("scene-log", (log) => {
    logs.value = [`${new Date().toISOString()} ${log}`, ...logs.value];
  });

  EventBus.on("set-autoMode", setAutoMode);
  EventBus.on("set-feverTime", setFeverTime);
  EventBus.on("set-weekGoal", setWeekGoal);
  EventBus.on("set-todayLoginLog", setTodayLoginLog);
  EventBus.on("set-gameCompletionTime", setGameCompletionTime);
  EventBus.on("set-wandLevel", setWandLevel);
  EventBus.on("update-monthLoginArray", updateMonthLoginArray);
  EventBus.on("set-spriteExp", setSpriteExp);
  EventBus.on("set-bgm-key", setBgmKey);
};

const setAutoMode = (value) => {
  appStore.toggleAutoMode();
  game.value.registry.set("isAutoMode", value);
};

const setFeverTime = (value) => {
  appStore.setSelectedFeverTime(value);
  game.value.registry.set("feverTime", value);
  game.value.registry.set("isFeverTime", appStore.isFeverTime);
};

const setWeekGoal = (value) => {
  appStore.setWeekGoal(value);
  game.value.registry.set("weekGoal", value);
};

const setTodayLoginLog = (value) => {
  appStore.setTodayLoginLog(value);
  game.value.registry.set("thisTodayLogin", value);
  registryUpdate();
};

const setGameCompletionTime = (value) => {
  appStore.setGameCompletionTime(value);
  game.value.registry.set("gameCompletionTime", value);
}

const setWandLevel = (value) => {
  appStore.setWandLevel(value);
  game.value.registry.set("wandLevel", value);
  game.value.registry.set("allWandLevel", appStore.getAllWandLevel);
}

const updateMonthLoginArray = (value) => {
  appStore.updateMonthLoginArray(value);
  game.value.registry.set("monthLoginArray", value);
  registryUpdate();
}

const setSpriteExp = (value) => {
  appStore.setSpriteExp(value);
  game.value.registry.set("spriteExp", value);
  game.value.registry.set("allSpriteExp", appStore.getAllSpriteExp);
}

const setBgmKey = (key) => {
  const bgm = game.value.registry.get("thisBgmKey") ?? "bgm";
  game.value.sound.stopByKey(bgm);
  game.value.registry.set("thisBgmKey", key);
  game.value.sound.play(key, { loop: true });
}

const registryUpdate = () => {
  game.value.registry.set("thisTodayLogin", appStore.getTodayLogin);
  game.value.registry.set("thisIssueTotalLogin", appStore.getTotalLogin);
  game.value.registry.set("thisIssueContinuousLogin", appStore.getContinuousLoginCount);
  game.value.registry.set("weekLogin", appStore.getWeekLoginCount);
  game.value.registry.set("weekLoginArray", appStore.getWeekLoginArray);
  game.value.registry.set("thisIssueLastWeekLoginArray", appStore.getLastWeekLoginArray);
  game.value.registry.set("monthLoginArray", appStore.getMonthLoginArray)
  game.value.registry.set("allLoginArray", appStore.getAllLoginArray);
  // game.value.registry.set("stage", appStore.stage);
}

const dataInit = () => {
  game.value.registry.set("learningHistory", appStore.userSession.dailyApproachNumber || []);
  game.value.registry.set("gameCompletionTime", appStore.gameCompletionTime);
  game.value.registry.set("thisIssue", appStore.currentIssue); // 今月号
  game.value.registry.set("thisShowIssue", appStore.showCurrentIssue);
  game.value.registry.set("stage", appStore.currentStage);
  game.value.registry.set("thisIssueDayIndex", appStore.currentDayIndex); // 今月号の何日目
  game.value.registry.set("thisIssueWeekIndex", appStore.currentWeekIndex); // 今月号の何周目
  game.value.registry.set("thisTodayLogin", appStore.getTodayLogin); // 今日のログイン
  game.value.registry.set("thisIssueTotalLogin", appStore.getTotalLogin); // 今月号の累計ログイン
  game.value.registry.set("thisIssueContinuousLogin", appStore.getContinuousLoginCount); // 今月号の連続ログイン
  game.value.registry.set("weekLogin", appStore.getWeekLoginCount); // 今週の累計ログイン
  game.value.registry.set("allLoginArray", appStore.getAllLoginArray); // 全てののログイン配列
  game.value.registry.set("monthLoginArray", appStore.getMonthLoginArray); // 今月のログイン配列
  game.value.registry.set("lastWeekLogin", appStore.getLastWeekLoginCount); // 先週の累計ログイン
  game.value.registry.set("weekLoginArray", appStore.getWeekLoginArray); // 今週のログイン配列
  game.value.registry.set("thisIssueLastWeekLoginArray", appStore.getLastWeekLoginArray); // 先週のログイン配列
  game.value.registry.set("weekGoal", appStore.getWeekGoal);
  game.value.registry.set("dayOfWeek", appStore.dayOfWeek);
  game.value.registry.set("spriteExp", appStore.getSpriteExp);
  game.value.registry.set("allSpriteExp", appStore.getAllSpriteExp);
  game.value.registry.set("loginLogsArray", appStore.kvsData.TMM_KISEKI.LOGIN_LOGS);
  game.value.registry.set("weekGoalsArray", appStore.kvsData.TMM_KISEKI.WEEK_GOAL);
  game.value.registry.set("feverTime", appStore.kvsData.TMM_KISEKI.FEVER_TIME);
  game.value.registry.set("isAutoMode", appStore.isAutoMode);
  game.value.registry.set("isFeverTime", appStore.isFeverTime);
  game.value.registry.set("wandLevel", appStore.getWandLevel);
  game.value.registry.set("allWandLevel", appStore.getAllWandLevel);
  game.value.registry.set("oneTurnTime", appStore.currentBossSetting.oneTurnTime);
  game.value.registry.set("bossGameTime",appStore.currentBossSetting.bossGameTime);
  game.value.registry.set("monOneTurnTime", appStore.currentSetting.monOneTurnTime);
  game.value.registry.set("attackInterval", appStore.currentSetting.attackInterval);
  game.value.registry.set("monsterGameTime", appStore.currentSetting.monsterGameTime);
  game.value.registry.set("monsterRates", appStore.currentSetting.monsterRates);
};

const resumeMedia = () => {
  if (!game.value) return;

  const isBgmOn = game.value.registry.get("isBgmOn") || false;
  // console.log("isBgmOn", isBgmOn);

  if (!isBgmOn) return;
  game.value.sound.play("bgm", { loop: true });
  // console.log("play bgm");
};

const pauseMedia = () => {
  if (!game.value) return;

  const isBgmOn = game.value.registry.get("isBgmOn") || false;
  // console.log("isBgmOn", isBgmOn);

  if (!isBgmOn) return;
  game.value.sound.stopByKey("bgm");
  // console.log("stop bgm");
};

onBeforeMount(async () => {
  await appStore.getDateInfo();
  await appStore.getWeekInfo();
  await appStore.getMemberID();
  await appStore.getMemberInfo();
  await appStore.getDailyApproachNumber(today);
  await appStore.getAccessHistory(today);

  await Promise.all([
    appStore.getKvsSpriteExp(),
    appStore.getKvsLoginLogs(),
    appStore.getKvsWeekGoal(),
    appStore.getKvsFeverTime(),
    appStore.updateLoginLogs()
  ]);
});

onMounted(() => {
  console.log("build in debug mode", isStageDebug);
  if (appStore.isDebuging) return;
  startGame();
});

watch(
  () => appStore.isDebuging,
  (value) => {
    if (value) return;
    startGame();
  }
);

watch(
  () => appStore.isPrepared,
  (value) => {
    if (!value) return;
    EventBus.emit('start-next-scene');
  }, { once: true }
);

watch(visibility, (current, previous) => {
  if (current === "visible" && previous === "hidden") {
    // console.log('🎉 Welcome back!')
    resumeMedia();
  } else {
    // console.log('👋 Bye bye!')
    pauseMedia();
  }
});

onUnmounted(() => {
  if (!game.value) return;
  game.value.destroy(true);
  game.value = null;
  EventBus.removeAllListeners();
});

defineExpose({ game });
</script>

<template>
  <div
    :id="gameContainerId"
    :style="{ 'max-width': `${width}px`, 'max-height': `${height}px` }"
  >
    <SceneDebug
      :scene-keys="scenesKeys"
      :game="game"
      :selectedScene="selectedScene"
      v-if="game && isDev"
    />
    <!-- <DebugModal /> -->
    <!-- <DebugLog :logs="logs" /> -->
  </div>
</template>
