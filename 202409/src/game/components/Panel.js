import { createShowAnimation } from "@/game/tweens/createShowAnimation";
import Button from "@/game/components/Button";
import Label from "@/game/components/Label";
import { getTrophyForPanel } from "@/game/libs/getTrophy";
import { checkAccess } from "@/game/libs/checkAccess";
import { DefaultScene } from "../libs/DefaultScene";
import { calcWeekGoalAccess } from "@/game/libs/calcWeekGoalAccess";

export default class Panel {
    constructor(scene) {
        this.scene = scene;
        this.trophyMap = [
            {
                w: 576 / 409 * 131,
                h: 131,
            },
            {
                w: 127.59,
                h: 131,
            },
            {
                w: 118,
                h: 141,
            },
            {
                w: 239.24,
                h: 150.32,
            },
        ];
    }

    createView(data) {
        // console.log("[Panel]createView:data:", data);
        this.showIssue = data.thisMonth;
        this.thisMonth = this.scene.registry.get("thisMonth");
        this.thisMonthTotalAccess = data.thisMonthTotalAccess;
        this.keepAccessCount = this.scene.registry.get("keepAccessCount");
        this.thisWeekTotalAccess = this.scene.registry.get("thisWeekTotalAccess");
        this.thisWeekGoalAccess = this.scene.registry.get("thisWeekGoalAccess");
        this.lastWeekTotalAccess = this.scene.registry.get("lastWeekTotalAccess");

        this.container = this.scene.add.container(20, 40).setSize(376, 546);
        this.panel_bg = this.scene.add.sprite(0, 0, "panel_bg").setOrigin(0, 0).setDepth(20);
        this.panel_ttl = this.scene.add
            .sprite(79, 18, "panel_ttl")
            .setOrigin(0, 0);

        this.container.add(this.panel_bg);
        this.container.add(this.panel_ttl);

        this.createMonth();
        this.createTrophy(Number(getTrophyForPanel(this.thisMonthTotalAccess)));
        this.createAccess(checkAccess(this.thisMonthTotalAccess));
        this.createInfo(true);

        return this;
    }

    create() {
        this.showIssue = this.scene.registry.get("showIssue");
        this.thisMonth = this.scene.registry.get("thisMonth");
        this.thisMonthTotalAccess = this.scene.registry.get("thisMonthTotalAccess");
        this.keepAccessCount = this.scene.registry.get("keepAccessCount");
        this.thisWeekTotalAccess = this.scene.registry.get("thisWeekTotalAccess");
        this.thisWeekGoalAccess = this.scene.registry.get("thisWeekGoalAccess");
        this.lastWeekTotalAccess = this.scene.registry.get("lastWeekTotalAccess");

        this.container = this.scene.add.container(20, 40).setSize(376, 546);
        this.panel_bg = this.scene.add.sprite(0, 0, "panel_bg").setOrigin(0, 0).setDepth(20);
        this.panel_ttl = this.scene.add
            .sprite(79, 18, "panel_ttl")
            .setOrigin(0, 0);

        this.container.add(this.panel_bg);
        this.container.add(this.panel_ttl);

        this.createMonth();
        this.createTrophy(Number(getTrophyForPanel(this.thisMonthTotalAccess)));
        this.createAccess(checkAccess(this.thisMonthTotalAccess));
        this.createInfo();
        return this;
    }

    createMonth() {
        this.month = this.scene.add.container(125, 105).setSize(145, 30);

        this.createMonthPrevBtn();
        this.createMonthNextBtn();

        this.month_text = this.scene.add
            .sprite(115 - 43.43, 30 / 2, "month_text")
            .setOrigin(0, 0.5);
        this.month_num = this.scene.add
            .sprite(50.765, 30 / 2, "month_" + Number(this.showIssue))
            .setOrigin(0.5, 0.5);

        this.month.add(this.month_text);
        this.month.add(this.month_num);

        this.container.add(this.month);
    }

    createMonthNextBtn() {
        this.next_btn = this.scene.add
            .sprite(115, 0, "btn_next_def")
            .setOrigin(0, 0)
            .setInteractive();
        this.next_btn.on("pointerup", () => {
            this.next_btn.setAlpha(1);
            const nextMonth = String(Number(this.showIssue) + 1);
            DefaultScene.start(
                this.scene,
                "ID004" + nextMonth.padStart(2, "0"),
            );
            this.scene.sound.play("paper");

        });
        this.next_btn.on("pointerdown", () => {
            this.scene.sound.play("SE_03");
            this.next_btn.setTexture("btn_next_tap");
        });
        this.next_btn.on("pointerout", () => {
            this.next_btn.setTexture("btn_next_def");
        });
        if (Number(this.showIssue) >= 11) {
            this.next_btn.setTexture("btn_next_dis");
            // this.next_btn.setAlpha(0);
            this.next_btn.disableInteractive();
        }
        if (Number(this.thisMonth) <= Number(this.showIssue)) {
            this.next_btn.setTexture("btn_next_dis");
            // this.next_btn.setAlpha(0);
            this.next_btn.disableInteractive();
        }
        this.month.add(this.next_btn);

    }

    createMonthPrevBtn() {
        this.prev_btn = this.scene.add
            .sprite(0, 0, "btn_prev_def")
            .setOrigin(0, 0)
            .setInteractive();
        this.prev_btn.on("pointerup", () => {
            this.prev_btn.setAlpha(1);
            const prevMonth = String(Number(this.showIssue) - 1);
            DefaultScene.start(
                this.scene,
                "ID004" + prevMonth.padStart(2, "0"),
            );
            this.scene.sound.play("paper");

        });
        this.prev_btn.on("pointerdown", () => {
            this.scene.sound.play("SE_03");
            this.prev_btn.setTexture("btn_prev_tap");
        });
        this.prev_btn.on("pointerout", () => {
            this.prev_btn.setTexture("btn_prev_def");
        });
        if (Number(this.showIssue) <= 9) {
            this.prev_btn.setTexture("btn_prev_dis");
            // this.prev_btn.setAlpha(0);
            this.prev_btn.disableInteractive();
        }
        this.month.add(this.prev_btn);
    }

    createTrophy(trophyIndex) {
        const index = trophyIndex ? trophyIndex : 0;
        const trophyTexture = !!index ? `trophy_0${index}` : "trophy";

        this.trophy = this.scene.add
            .image(140 + 118 / 2, 149 + 141 / 2, trophyTexture)
            .setOrigin(0.5, 0.5);
        this.trophy.displayWidth = this.trophyMap[index].w;
        this.trophy.displayHeight = this.trophyMap[index].h;
        this.container.add(this.trophy);
    }

    createAccess(number) {
        if (!number) {
            this.access_text = this.scene.add
                .sprite(104.8, 292.68, "access_text_finish")
                .setOrigin(0, 0);
            this.container.add(this.access_text);
        }else{
            this.access = this.scene.add
                .container(114.07, 292.65)
                .setSize(168, 42);
            this.access_text = this.scene.add
                .sprite(0, 0, "access_text")
                .setOrigin(0, 0);
            // this.access_num = this.scene.add.text(48, 19, number, {
            //     fontFamily: "MaruFoPro-Bold-Brown",
            //     fontSize: 25,
            //     color: "#6A3E1B",
            // });
            this.access_num = this.scene.add.bitmapText(48 + 9.5, 19 + 12.5, "MaruFoPro-Bold-Brown", number, 25).setOrigin(0.5, 0.5);

            this.access.add(this.access_text);
            this.access.add(this.access_num);
            this.container.add(this.access);
        }
    }

    createInfo(viewMode = false) {
        this.info = this.scene.add.container(14, 359).setSize(366, 192);

        this.createThisMonthAccess();
        this.createKeepAccess();
        this.createThisWeekAccess();
        this.createGoal(calcWeekGoalAccess(this.thisWeekGoalAccess, this.lastWeekTotalAccess));
        this.createThisWeekTotalAccess(this.thisWeekTotalAccess);
        this.createTargetButton(viewMode);

        this.container.add(this.info);
    }

    createThisMonthAccess() {
        // const offset =
        //     10 * (this.thisMonthTotalAccess.toString().split("").length - 1);
        this.thisMonthAccess = this.scene.add.image(this.info.width / 2, 17, "label_text_this_month_access").setOrigin(0.5, 0).setDepth(20);
        // this.thisMonthAccessNumber = this.scene.add.text(this.info.width / 2 + 55 - offset, 11.5, this.thisMonthTotalAccess, {
        //     fontFamily: "MaruFoPro-Bold-Brown",
        //     fontSize: 30,
        //     color: "#413521",
        // });
        this.thisMonthAccessNumber = this.scene.add.bitmapText(this.info.width / 2 + 55 + 8, 11.5 + 15, "MaruFoPro-Bold-Brown", this.thisMonthTotalAccess, 30).setOrigin(0.5, 0.5);
        this.info.add(this.thisMonthAccessNumber);
        this.info.add(this.thisMonthAccess);
    }

    createKeepAccess() {
        // const offset =
        //     10 * (this.keepAccessCount.toString().split("").length - 1);
        this.keepAccess = this.scene.add.image(this.info.width / 2, 47, "label_text_keep_access").setOrigin(0.5, 0).setDepth(20);
        // this.keepAccessNumber = this.scene.add.text(this.info.width / 2 + 55 - offset, 41.5, this.keepAccessCount, {
        //     fontFamily: "MaruFoPro-Bold-Brown",
        //     fontSize: 30,
        //     color: "#413521",
        // });
        this.keepAccessNumber = this.scene.add.bitmapText(this.info.width / 2 + 55 + 8, 41.5 + 15, "MaruFoPro-Bold-Brown", this.keepAccessCount, 30).setOrigin(0.5, 0.5);
        this.info.add(this.keepAccessNumber);
        this.info.add(this.keepAccess);
    }

    createThisWeekAccess() {
        this.thisWeekAccess = this.scene.add.image(72, 96, "label_text_this_week_access").setOrigin(0, 0).setDepth(20);
        this.info.add(this.thisWeekAccess);
    }

    createGoal(number) {
        // const x = 78.03;
        // const y = 95.7;
        // const offset = 13 * (number.toString().split("").length - 1);
        // const text1 = this.scene.add.text(x - offset, y, "目標", {
        //     fontFamily: "Maru Folk Pro B",
        //     fontSize: 18,
        //     color: "#6A3E1B",
        // });
        // const numberText = this.scene.add.text(141 - offset, 130, number, {
        //     fontFamily: "MaruFoPro-Bold-Red",
        //     fontSize: 24,
        //     color: "#ED6428",
        // });
        const numberText = this.scene.add.bitmapText(141 + 9, 130 + 12, "MaruFoPro-Bold-Red", number, 24).setOrigin(0.5, 0.5);
        // const text2 = this.scene.add.text(x + 63, y, "日", {
        //     fontFamily: "Maru Folk Pro B",
        //     fontSize: 18,
        //     color: "#6A3E1B",
        // });
        // this.info.add(text1);
        this.info.add(numberText);
        // this.info.add(text2);
        this.goalText = this.scene.add.image(81, 134, "label_text_target").setOrigin(0, 0).setDepth(20);
        this.info.add(this.goalText);
    }

    createThisWeekTotalAccess(number) {
        // const x = 178.03;
        // const y = 95.7;
        // const offset = 13 * (number.toString().split("").length - 1);
        // const text1 = this.scene.add.text(x, y, "実績", {
        //     fontFamily: "Maru Folk Pro B",
        //     fontSize: 18,
        //     color: "#6A3E1B",
        // });
        // const numberText = this.scene.add.text(141 - offset, 157, number, {
        //     fontFamily: "MaruFoPro-Bold-Brown",
        //     fontSize: 24,
        //     color: "#6A3E1B",
        // });
        const numberText = this.scene.add.bitmapText(141 + 9, 157 + 12, "MaruFoPro-Bold-Brown", number, 24).setOrigin(0.5, 0.5);
        // const text2 = this.scene.add.text(x + 63 + offset, y, "日", {
        //     fontFamily: "Maru Folk Pro B",
        //     fontSize: 18,
        //     color: "#6A3E1B",
        // });
        // this.info.add(text1);
        this.info.add(numberText);
        // this.info.add(text2);
        this.thisWeekTotalAccessText = this.scene.add.image(81, 160, "label_text_result").setOrigin(0, 0).setDepth(20);
        this.info.add(this.thisWeekTotalAccessText);
    }

    hide() {
        this.btn.setAlpha(0);
        return this;
    }

    show() {
        createShowAnimation(this.scene, this.btn);
        return this;
    }

    createTargetButton(viewMode = false) {
        const thisWeekGoalAccess = this.scene.registry.get("thisWeekGoalAccess");
        this.button_target_bg = this.scene.add.image(192, 88, "btn_target_active").setOrigin(0, 0).setAlpha(0).setDepth(20);



        this.button_target = this.scene.add.image(192, 88, "btn_target_def").setOrigin(0, 0).setDepth(20);
        this.button_target.setInteractive(this.scene.input.makePixelPerfect());
        this.button_target.on("pointerdown", () => {
            this.scene.sound.play("SE_03");
            this.button_target.setTexture("btn_target_tap");
        });
        this.button_target.on("pointerup", () => {
            this.button_target.setTexture("btn_target_def");
            DefaultScene.start(this.scene, "ID007");
            this.scene.sound.play("paper");

        });
        this.button_target.on("pointerout", () => {
            this.button_target.setTexture("btn_target_def");
        });

        if (viewMode) {
            this.button_target.disableInteractive();
            this.button_target.setAlpha(0);
        } else{
            if (!thisWeekGoalAccess){
                this.scene.add.tween({
                    targets: this.button_target_bg,
                    alpha: 1,
                    duration: 500,
                    ease: "Power1",
                    repeat: -1,
                    yoyo: true,
                });
            }
        }

        this.info.add(this.button_target_bg);
        this.info.add(this.button_target);
    }

    dispose() {
        this.container.destroy();
    }
}
