import { DefaultScene, EventBus } from "phaser-ez";
import Button from "../components/Button";
import { getMonthFromStage } from "../libs/calcLevel";

export default class ID006_3 extends DefaultScene {
    constructor() {
        super("ID006_3");
    }

    create() {
        super.create();
        this.defeatedMonsters = {};
        this.totalScore = 0;
        this.containers = [];
        this.monsters = [];
    }

    start() {
        // this.issue = this.registry.get("thisIssue");
        this.stage = this.registry.get("stage");
        this.stageChara = getMonthFromStage(this.stage);
        DefaultScene.preload(this, "ID006_4");
        this.add.image(0, 0, "bg_common").setOrigin(0, 0);
        this.container = this.add.container(180, 85);
        this.isBgmOn = this.registry.get("isBgmOn");
        if (this.isBgmOn) {
            EventBus.emit("set-bgm-key", "bgm");
        };

        this.panel = this.add.image(0, 0, "panel_006_3").setOrigin(0, 0);
        this.nextButton = new Button(this).create("btn_next2_def", 362, 445).hide();

        this.container.add(this.panel);
        this.container.add(this.nextButton.btn);

        this.nextButton.onClick(() => {
            DefaultScene.start(this, "ID006_4");
            this.sound.play("paper");
        });

        for (let i = 1; i <= 5; i++) {
            this.addMonsterRecord(i);
        }
        this.sound.play("enemy_result");

        this.time.delayedCall(1000, () => {
            this.changeMonsterImages();
        });

        this.displayTotalScore();
    }

    addMonsterRecord(id) {
        const scoreMap = {
            1: 100,
            2: 200,
            3: 300,
            4: 500,
            5: 1000
        }
        this.monsterContainer = this.add.container(58 + (id - 1) * 160, 128);
        this.containers.push(this.monsterContainer);

        this.container_bg = this.add.image(0, 0, "container_bg").setOrigin(0, 0);

        this.defeatedMonsters[id] = this.registry.get(`defeatedMonsters${id}`) || 0;
        this.monsterScore = Number(scoreMap[id]);
        this.totalScoreForMonster = this.defeatedMonsters[id] * this.monsterScore;

        this.monster = this.add.sprite(75, 75, `monster_${this.stageChara}_${id}`).setOrigin(0.5, 0.5);
        this.defeatedText = this.add.bitmapText(
            130,
            113,
            "VAGRoundedcustom-Regular-Yellow",
            this.defeatedMonsters[id],
            24
        ).setOrigin(0.5, 0);

        this.monsterContainer.add(this.container_bg);
        this.monsterContainer.add(this.monster);
        this.monsterContainer.add(this.defeatedText);
        this.container.add(this.monsterContainer);

        this.monsters.push(this.monster);

        this.totalScore += this.totalScoreForMonster;
        this.registry.set("totalScore", this.totalScore);
    }

    changeMonsterImages() {
        this.monsters.forEach(monster => {
            this.time.delayedCall(2000, () => {
                this.tweens.add({
                    targets: monster,
                    alpha: 0,
                    duration: 500,
                    onComplete: () => {
                        const monsterKey = monster.texture.key.split('_');
                        const monsterId = monsterKey[monsterKey.length - 1];
                        monster.setTexture(`jewelry_${this.stageChara}_${monsterId}`).setScale(0.6);
            
                        this.tweens.add({
                            targets: monster,
                            alpha: 1,
                            duration: 500,
                            onComplete: () => {
                                this.nextButton.show();
                            }
                        });
                    }
                });
            });
        });
    }

    displayTotalScore() {
        this.scoreContainer = this.add.container(316, 308);
        this.container_score = this.add.image(0, 0, "total_score").setOrigin(0, 0);

        this.totalScoreText = this.add.bitmapText(
            157 + 55,
            8,
            "VAGRoundedcustom-Regular-Red",
            this.totalScore,
            32
        ).setOrigin(0.5, 0);

        this.scoreContainer.add(this.container_score);
        this.scoreContainer.add(this.totalScoreText);
        this.container.add(this.scoreContainer);
    }

    dispose() {
        this.containers.forEach(container => {
            container.destroy();
        });
    }
}