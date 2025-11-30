import Button from "./Button";
import { createShowAnimation } from "@/libs/phaser/tweens/createShowAnimation";
import { DefaultScene } from "phaser-ez";

export default class Opening {
    constructor(scene) {
        this.scene = scene;
        this.width = this.scene.cameras.main.width;
        this.height = this.scene.cameras.main.height;
    }

    create({
        title: {
            key: ttlKey = "ttl_007_2",
            x: ttlX = 297,
            y: ttlY = 115,
        },
        infoButtonOnClick = () => {},
        startButtonOnClick = () => {},
        resultButtonOnClick = () => {},
    }){
        this.mask = this.scene.add.graphics();
        this.mask.fillStyle(0x000000);
        this.mask.fillRect(0, 0, this.width, this.height);
        this.mask.setAlpha(0.8).setDepth(1000);

        this.ttl = this.scene.add.image(ttlX, ttlY, ttlKey).setOrigin(0, 0).setAlpha(0).setDepth(1000);
        this.content = this.scene.add.image(562, 262, "content_007_2").setOrigin(0, 0).setAlpha(0).setDepth(1000);
        this.startButton = new Button(this.scene).create("btn_start_game_def", 650, 586).hide().setDepth(1000);
        this.startButton.onClick(() => {
            startButtonOnClick();
        });
        this.infoButton = new Button(this.scene).create("btn_game_info_def", 409, 586).hide().setDepth(1000);
        this.infoButton.onClick(() => {
            infoButtonOnClick();
        });
        this.resultButton = new Button(this.scene).create("btn_result_def", 531, 586).hide().setDepth(1000);
        this.resultButton.onClick(() => {
            resultButtonOnClick();
        });
        this.scene.time.delayedCall(250, () => {
            createShowAnimation(this.scene, this.ttl);
        });
        this.scene.time.delayedCall(500, () => {
            createShowAnimation(this.scene, this.content);
        });
        this.scene.time.delayedCall(1000, () => {
            if (ttlKey.includes("skip")) {
                this.resultButton.show();
            } else {
                this.startButton.show();
                this.infoButton.show();
            }
        });
    }

    dispose() {
        this.mask?.destroy();
        this.ttl?.destroy();
        this.content?.destroy();
        this.startButton?.dispose();
        this.infoButton?.dispose();
        this.resultButton?.dispose();
    }
}