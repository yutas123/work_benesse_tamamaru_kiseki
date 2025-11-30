import { DefaultScene } from "@/game/libs/DefaultScene";
import Button from "@/game/components/Button";
import NextButton from "@/game/components/NextButton";
import TalkIterator from "@/game/components/TalkIterator";
import { createShowAnimation } from "@/game/tweens/createShowAnimation";
import { getTrophy } from "@/game/libs/getTrophy";

export default class Base003UI {
    constructor(scene) {
        this.scene = scene;
    }

    create(thisMonthTotalAccess) {
        this.thisMonthTotalAccess = thisMonthTotalAccess;
        this.trophyNumber = getTrophy(thisMonthTotalAccess);
        const pos = this.getPos("trophy", this.trophyNumber);

        // console.log("[Base003UI]thisMonthTotalAccess", this.thisMonthTotalAccess);
        // console.log("[Base003UI]trophy", this.trophyNumber);
        // console.log("[Base003UI]pos", pos);

        this.scene.add.image(0, 0, "bg_003"+this.trophyNumber).setOrigin(0, 0);

        if(thisMonthTotalAccess > 15){
            this.title = this.scene.add
            .image(640, 60.6, "title_00304")
            .setOrigin(0.5, 0)
            .setAlpha(0);
        } else {
            this.title = this.scene.add
            .image(640, 60.6, "title_003"+this.trophyNumber)
            .setOrigin(0.5, 0)
            .setAlpha(0);
        }

        this.trophy = this.scene.add
            .image(640, 190, `trophy${this.trophyNumber.split("").length > 0 ? "_"+this.trophyNumber : "" }`)
            .setOrigin(0.5, 0)
            .setAlpha(0)
            .setSize(pos.w, pos.h);
        this.button = new Button(this.scene).create(`btn_${this.trophyNumber === "" ? "ok" : "receive"}_def`).hide();

        this.begin();

        return this;
    }

    getPos(trophy){
        let pos = {
            w: 337,
            h: 346,
        }
        const posMap = {
            "01": {
                w: 337,
                h: 346,
            },
            "02": {
                w: 284,
                h: 337,
            },
            "03": {
                w: 569.77,
                h: 358,
            },
        }

        if(!!trophy) return pos

        trophy = posMap[trophy]

        return pos
    }

    begin() {
        this.scene.time.delayedCall(500, () => {
            createShowAnimation(this.scene, this.title);
        });
        this.scene.time.delayedCall(1000, () => {
            createShowAnimation(this.scene, this.trophy);
            if(this.trophyNumber === ""){
                this.scene.sound.play("trophy_access");
            }else{
                this.scene.sound.play("trophy_get");
            }
        });
        this.scene.time.delayedCall(2000, () => {
            this.button.show();
        });
    }


    delay(ms) {
        return new Promise((resolve) =>
            this.scene.time.delayedCall(ms, resolve, [], this),
        );
    }
}
