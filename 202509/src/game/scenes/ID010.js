import { DefaultScene } from "phaser-ez";
import Button from "../components/Button";

export default class ID010 extends DefaultScene {
    constructor() {
        super("ID010");
    }

    start() {
        this.issue = this.registry.get("thisIssue");
        this.mainSceneKey = `ID005_${this.issue}`;
        this.setupUI();
        this.setupBackButton();
    }

    setupUI() {
        this.stage = this.registry.get("stage");
        const bgKey = (this.stage === 5 || this.stage === 6) ? "bg_010" : "bg_010_mask";
        this.bg = this.add.image(0, 0, bgKey).setOrigin(0, 0);
        this.setupClouds();
        this.title_010 = this.add.image(507, 41, "title_010").setOrigin(0, 0);
        this.setupStage();
    }

    setupClouds() {
        this.clouds = [];
        this.cloudsPos = [
            [479, 287],
            [-2, 197],
            [160, 37],
            [734, 88],
            [726, 0]
        ]
        for (let i = 1; i <= this.cloudsPos.length; i++) {
            const cloud = this.add.sprite(this.cloudsPos[i - 1][0], this.cloudsPos[i - 1][1], `cloud_010_${i}`).setOrigin(0, 0).setAlpha(0).setVisible(i >= this.stage);
            this.clouds.push(cloud);
        }

        this.clouds.forEach((cloud, index) => {
            this.tweens.add({
                targets: cloud,
                duration: 350,
                ease: "Sine.easeInOut",
                alpha: 1,
                delay: 100 * index
            });
        });

    }

    setupStage() {
        this.stages = [];
        this.stagesPos = [
            [601, 572],
            [561, 405],
            [145, 335],
            [239, 107],
            [959, 228],
            [899, 73]
        ]

        for (let i = 1; i <= this.stagesPos.length; i++) {
            const texture = i <= this.stage ? `stage_010_${i}` : `stage_010_${i}_dis`;
            const stage = this.add.sprite(this.stagesPos[i - 1][0], this.stagesPos[i - 1][1], texture).setOrigin(0, 0).setAlpha(0);
            this.stages.push(stage);
        }

        this.time.addEvent({
            delay: 1000,
            callback: this.showStages,
            callbackScope: this
        });
    }

    showStages() {
        this.stages.forEach((stage, index) => {
            this.tweens.add({
                targets: stage,
                duration: 350,
                ease: "Sine.easeInOut",
                alpha: 1,
                delay: 100 * index,
                onComplete: () => {
                    console.log("stage", index + 1);
                }
            });
        });
    }

    setupBackButton() {
        this.backButton = new Button(this).create("btn_back_def", 13, 13);
        this.backButton.onceClick(() => {
            DefaultScene.start(this, this.mainSceneKey);
            this.sound.play("paper");
        });
    }

    dispose() {
        if (this.timeline) {
            this.timeline.stop();
            this.timeline.destroy();
        }
    }
}
