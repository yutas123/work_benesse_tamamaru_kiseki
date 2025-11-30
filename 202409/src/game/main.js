import Phaser from "phaser";
import Preloader from "@/game/libs/Preloader";
import { useAppStore } from "@/stores/useAppStore";
import { getFileNameWithoutExtension } from "@/utils/getFileNameWithoutExtension";

const scenes = import.meta.glob(["./scenes/*.js"], {
    eager: true,
    import: "default",
});

const width = 1280;
const height = 731;

// Find out more information about the Game Config at:
// https://newdocs.phaser.io/docs/3.70.0/Phaser.Types.Core.GameConfig
const config = {
    type: Phaser.CANVAS,
    width: width,
    height: height,
    // backgroundColor: '#028af8',
    scene: [Preloader, ...Object.values(scenes)],
    autoStart: false,
    dom: {
        createContainer: true,
    },
    scale: {
        // mode: Phaser.Scale.FIT,
        // autoCenter: Phaser.Scale.CENTER_BOTH,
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
};

const StartGame = (parent) => {
    const appStore = useAppStore();
    const sceneKeys = Object.keys(scenes).map(getFileNameWithoutExtension);

    appStore.addScene("Preloader");
    sceneKeys.forEach((sceneKey) => {
        appStore.addScene(sceneKey);
    });

    return new Phaser.Game({ ...config, parent });
};

export { StartGame, width, height };
