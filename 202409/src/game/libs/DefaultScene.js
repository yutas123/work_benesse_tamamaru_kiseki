import { Scene } from "phaser";
import { loadResource } from "@/game/utils/loadResource";
import { EventBus } from "@/game/libs/EventBus";
import { createVNode, render } from "vue";

const soundsContext = import.meta.glob("@/assets/sounds/**/*", {
    eager: true,
});
const imagesContext = import.meta.glob("@/assets/images/**/*", {
    eager: true,
});
const videosContext = import.meta.glob("@/assets/videos/**/*", {
    eager: true,
});
// console.log("soundsContext >> ", soundsContext);
// console.log("imagesContext >> ", imagesContext);
// console.log("videosContext >> ", videosContext);
export class DefaultScene extends Scene {
    vueComponentList = [];

    constructor(key) {
        super(key);
    }

    init() {}

    preload() {
        const sceneKey = this.scene.key;
        const sceneKeyPath = `/${sceneKey}/`;

        const sounds = Object.keys(soundsContext).reduce((acc, key) => {
            const sound = soundsContext[key];
            const currentKey = key.split("/").pop().split(".").shift();
            if (!key.includes(sceneKeyPath)) return acc;
            // console.log("key >> ", key);
            // console.log("currentKey >> ", currentKey);
            // console.log("sceneKey >> ", sceneKey);
            acc[currentKey] = sound.default;
            return acc;
        }, {});

        const images = Object.keys(imagesContext).reduce((acc, key) => {
            const image = imagesContext[key];
            const currentKey = key.split("/").pop().split(".").shift();
            if (!key.includes(sceneKeyPath)) return acc;
            // console.log("key >> ", key);
            // console.log("currentKey >> ", currentKey);
            // console.log("sceneKey >> ", sceneKey);
            acc[currentKey] = image.default;
            return acc;
        }, {});

        const videos = Object.keys(videosContext).reduce((acc, key) => {
            const video = videosContext[key];
            const currentKey = key.split("/").pop().split(".").shift();
            if (!key.includes(sceneKeyPath)) return acc;
            // console.log("key >> ", key);
            // console.log("currentKey >> ", currentKey);
            // console.log("sceneKey >> ", sceneKey);
            acc[currentKey] = video.default;
            return acc;
        }, {});

        if (
            Object.keys(sounds).length === 0 &&
            Object.keys(images).length === 0 &&
            Object.keys(videos).length === 0
        )
            return;

        // console.log('\n----------------------------------------')
        // console.log(`Scene ${sceneKey} begin preload`)
        // Object.keys(sounds).length !== 0 && console.log("sounds >> ", sounds);
        // Object.keys(images).length !== 0 && console.log("images >> ", images);
        // Object.keys(videos).length !== 0 && console.log("videos >> ", videos);
        loadResource(this, Object.assign({}, sounds, images, videos));
        // console.log('----------------------------------------\n')
    }

    create() {
        EventBus.emit("scene-loading", {
            sceneKey: this.scene.key,
            isLoading: false,
        });
        // console.log(`Scene ${this.scene.key} created`);
    }

    addVue(x, y, vueComponent) {
        const div = document.createElement("div");
        render(createVNode(vueComponent), div);
        const vue = this.#createVueComponent(x, y, div);
        return vue;
    }

    #createVueComponent(x, y, div) {
        const vue = this.add.dom(x, y, div).setVisible(false);
        this.vueComponentList.push(vue);
        return vue;
    }

    showAllVue() {
        if (this.vueComponentList.length === 0) return;
        this.vueComponentList.forEach((vue) => {
            vue.setVisible(true);
        });
    }

    hideAllVue() {
        if (this.vueComponentList.length === 0) return;
        this.vueComponentList.forEach((vue) => {
            vue.setVisible(false);
        });
    }

    static start(scene, sceneKey) {
        console.log(
            `%cScene ${sceneKey} start`,
            "font-weight: bold; color: green;",
        );
        const nextScene = scene.scene.get(sceneKey);

        // Stop all sounds except bgm
        scene.sound.forEachActiveSound(function (sound) {
            if (sound.key === "bgm" || sound.key === "SE_03") return;
            sound.stop();
        });
        scene.time.removeAllEvents();

        
        // dispose scene
        if (scene.dispose) {
            console.log(`%cScene ${scene.scene.key} dispose`, 'font-weight: bold; color: red;')
            scene.dispose()
        }

        scene.hideAllVue();

        // If scene is not running, launch it
        const status = scene.scene.getStatus(sceneKey);
        if (status === 1) {
            scene.scene.launch(sceneKey);
        } else if (status === 7) {
            scene.scene.restart(sceneKey);
        }
        // console.log(`%cScene ${sceneKey} status: ${status}`, 'font-weight: bold; color: green;')

        // If scene is loading, wait for it to complete
        const isLoading = nextScene.load.isLoading();

        if (isLoading || status === 1) {
            // console.log(`%cScene ${sceneKey} is loading`, 'font-weight: bold; color: orange;')
            EventBus.emit("scene-loading", {
                sceneKey: sceneKey,
                isLoading: true,
            });
            nextScene.load.once("complete", () => {
                EventBus.emit("scene-start", {
                    scene: scene,
                    sceneKey: sceneKey,
                });
                EventBus.emit("scene-loading", {
                    sceneKey: sceneKey,
                    isLoading: false,
                });
            });
        } else {
            // console.log(`%cScene ${sceneKey} is ready`, 'font-weight: bold; color: green;')
            EventBus.emit("scene-start", {
                scene: scene,
                sceneKey: sceneKey,
            });
        }

        nextScene.showAllVue();
    }

    static preload(scene, ...sceneKey) {
        const sceneKeys = sceneKey.flat();
        sceneKeys.forEach((key) => {
            scene.scene.launch(key);
        });
    }
}
