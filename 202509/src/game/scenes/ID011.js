import { DefaultScene } from "phaser-ez";
import { createShowAnimation } from "@/libs/phaser/tweens/createShowAnimation";
import Button from "../components/Button";
export default class ID011 extends DefaultScene {
    constructor() {
        super("ID011");
    }

    start() {
        this.issue = this.registry.get("thisIssue");
        DefaultScene.preload(this, "ID009", "ID005_" + this.issue);
        this.todayLogin = this.registry.get("thisTodayLogin");
        this.animationIndex = 1; 

        this.add.image(0, 0, "bg_common").setOrigin(0, 0);
        this.container = this.add.container(180, 85);

        this.panel = this.add.image(0, 0, "panel_011").setOrigin(0, 0);

        this.img_01 = this.add
            .image(450, 110, `img_01`)
            .setOrigin(0.5, 0)
            .setAlpha(0);

        this.nextButton = new Button(this).create("btn_next2_def", 362, 445);

        this.container.add(this.panel);
        this.container.add(this.img_01);
        this.container.add(this.nextButton.btn);

        this.nextButton.onClick(() => {
            this.onNextButtonClicked();
        });

        this.showAnimation(this.animationIndex);
    }

    onNextButtonClicked() {
        this.animationIndex++;
        console.log(this.animationIndex);

        if (this.animationIndex > 4) {
            if (this.todayLogin >= 2) {
                DefaultScene.start(this, `ID005_${this.issue}`);
            } else {
                DefaultScene.start(this, "ID009");
            }
            this.sound.play("paper");
        }

        this.showAnimation(this.animationIndex);
    }
    
    showAnimation(index) {
        switch (index) {
            case 1:
                createShowAnimation(this, this.img_01);
                break;
            case 2:
                this.img_01.setTexture("img_02");
                createShowAnimation(this, this.img_01);
                break;
            case 3:
                this.img_01.setTexture("img_03");
                createShowAnimation(this, this.img_01);
                break;
            case 4:
                this.img_01.setTexture("img_04");
                createShowAnimation(this, this.img_01);
                this.nextButton.setTexture("btn_ok_def");
                break;
            default:
                break;
        }
    }

    dispose() {
    }
}
