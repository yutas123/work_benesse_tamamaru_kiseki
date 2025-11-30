import { DefaultScene } from "phaser-ez";
import Button from "../components/Button";
import { EventBus } from "phaser-ez";

export default class ID004 extends DefaultScene {
    constructor() {
        super("ID004");
        this.isSkipping = false;
    }

    start() {
        this.isIssue = this.registry.get("thisIssue");
        this.isShowIssue = this.registry.get("thisShowIssue");
        this.showIssue = Number(this.isShowIssue);
        DefaultScene.preload(this, "ID005_" + this.isIssue);
        this.monthLoginArray = this.registry.get("monthLoginArray");
        this.beforeWandLevel = this.registry.get("wandLevel");
        this.afterWandLevel = this.beforeWandLevel;
        this.stage = this.registry.get("stage");
        this.isChapter2 = this.stage === 5 || this.stage === 6;
        
        this.add.image(0, 0, "bg_common").setOrigin(0, 0);
        this.add.image(1113, 480, "chara").setOrigin(0, 0);

        this.container = this.add.container(184, 93);
        this.panel = this.add.image(0, 0, "panel_004").setOrigin(0, 0);
        this.nextButton = new Button(this).create("btn_next2_def", 546, 540).disable();
        this.nextButton.onClick(() => {
            this.isSkipping = true;
            this.onNextButtonClicked();
        });
        this.title = this.add.image(393 + 60, 85, `title_${this.stage}`).setOrigin(0.5, 0);
        this.title_sub = this.add.image(263, 125, "title_sub_004").setOrigin(0);

        this.container.add(this.panel);
        this.container.add(this.title);
        this.container.add(this.title_sub);

        this.calendarContainer = this.add.container(
            this.isChapter2 ? 282 : 48,
            this.isChapter2 ? 222 : 172
        );        
        
        const totalCells = this.isChapter2 ? 3 : 14;
        this.createCalendar(totalCells);

        this.container.add(this.calendarContainer);

        this.monthLoginArray = this.monthLoginArray.map(date => (date === 1 || date === 2 ? 3 : date));
        EventBus.emit("update-monthLoginArray", this.monthLoginArray);
    }

    createCalendar(totalCells) {
        const cellSize = 107;
        const spacing = 10;
        let unLoggedCount = Math.min(this.monthLoginArray.filter(date => date === 1 || date === 2).length, 11);
        let loggedInCount = Math.min(this.monthLoginArray.filter(date => date >= 3).length, 11);

        if (this.isChapter2 && loggedInCount >= 3) {
            loggedInCount = 2;
            unLoggedCount = 1;
            this.afterWandLevel = 5;
            EventBus.emit("set-wandLevel", this.afterWandLevel);
        } else if (!this.isChapter2 && loggedInCount >= 11) {
            loggedInCount = 10;
            unLoggedCount = 1;
            this.afterWandLevel = 4;
            EventBus.emit("set-wandLevel", this.afterWandLevel);
        }
        
        for (let i = 0; i < totalCells; i++) {
            const x = (i % 7) * (cellSize + spacing);
            const y = Math.floor(i / 7) * (cellSize + spacing + 2);
            
            const cell = this.add.image(x, y, `cell_bg_${i + 1}`).setOrigin(0, 0);
            this.calendarContainer.add(cell);
        
            if (i === 2 || i === 7 || i === 10) {
                const levelUpImageKey = this.isChapter2 ? "level_up_11" : `level_up_${i + 1}`;
                const levelUpImage = this.add.image(x + 58, y + 60, levelUpImageKey).setOrigin(0.5);
                this.calendarContainer.add(levelUpImage);
            }
        
            if (i < loggedInCount) {
                // 最初に表示するスタンプ
                const stamp = this.add.image(x + 22, y + 24, "stamp").setOrigin(0);
                this.calendarContainer.add(stamp);
            }

            if (i >= loggedInCount && i < loggedInCount + unLoggedCount) {
                const stamp = this.add.image(x + 22, y + 24, "stamp").setOrigin(0).setAlpha(0);
                this.calendarContainer.add(stamp);
    
                const delayTime = 200 * (i - loggedInCount) + 800;
    
                this.time.delayedCall(delayTime, () => {
                    this.tweens.add({
                        targets: stamp,
                        alpha: 1,
                        duration: 500,
                        ease: 'easeOut',
                        onComplete: () => {
                            this.sound.play("stamp");
                            if (i === loggedInCount + unLoggedCount - 1) {
                                const totalCount = loggedInCount + unLoggedCount;
                                if (this.isChapter2) {
                                    if (totalCount >= 3) {
                                        this.afterWandLevel = 5;
                                    }
                                } else {
                                    if (totalCount >= 3 && totalCount <= 7) {
                                        this.afterWandLevel = 2;
                                    } else if (totalCount >= 8 && totalCount <= 10) {
                                        this.afterWandLevel = 3;
                                    } else if (totalCount > 10) {
                                        this.afterWandLevel = 4;
                                    }
                                }
                                if (totalCount === 3 || totalCount === 8 || totalCount === 11) {
                                    setTimeout(() => {
                                        this.wandLevelUpAnimation();
                                    }, 1000);
                                }
                                EventBus.emit("set-wandLevel", this.afterWandLevel);
                                this.nextButton.enable();
                            }
                        }
                    });
                });
            }
        }
    }

    wandLevelUpAnimation() {
        if (this.isSkipping) {
            this.onNextButtonClicked();
            return;
        }
        this.nextButton.disable();
        this.bg_mask = this.add.image(0, 0, "bg_mask").setOrigin(0, 0);
        this.levelup_text = this.add.image(430, 35, "levelup_text").setOrigin(0, 0);
        this.wand = this.add.image(471 + 150, 185 + 180, `stick_${this.showIssue}_${this.beforeWandLevel}`).setOrigin(0.5);

        this.time.delayedCall(1000, () => {
            const newWand = this.add.image(471 + 150, 185 + 180, `stick_${this.showIssue}_${this.afterWandLevel}`).setOrigin(0.5).setAlpha(0);
            this.tweens.add({
                targets: newWand,
                alpha: 1,
                duration: 1000,
                ease: 'easeOut',
                onStart: () => this.sound.play("stick_levelup")
            });
            this.tweens.add({
                targets: this.wand,
                alpha: 0,
                duration: 1000,
                ease: 'easeOut',
                onComplete: () => {
                    this.wand = newWand;
                    this.nextButton.enable().setDepth(20);
                }
            });
        });
    }

    onNextButtonClicked() {
        DefaultScene.start(this, "ID005_" + this.isIssue);
        this.sound.play("paper");
    }

    dispose() {}
}
