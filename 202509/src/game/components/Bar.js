// import { createShowAnimation } from "@/game/tweens/createShowAnimation";
// import Button from "@/game/components/Button";
// import { calcToLevel } from "@/game/libs/calcLevel";

export default class Bar {
    constructor(scene) {
        this.scene = scene;
    }

    create() {
        this.issueWeekLogin = this.scene.registry.get("thisIssueWeekLogin") || 0;
        this.issueWeekGoal = this.scene.registry.get("weekGoal");

        this.totalProgress = this.issueWeekGoal;
        console.log("目標ログイン：", this.issueWeekGoal);
        // if(this.issueWeekLogin >= 7){
        //     this.issueWeekLogin = 7;
        // }
        this.main();
        return this;
    }

    main() {
        this.progress = this.issueWeekLogin;
        this.container = this.scene.add.container(576, 116);
        this.bar_bg = this.scene.add
            .sprite(0, 0, "bar_bg")
            .setOrigin(0, 0)
            .setDepth(0);
        
        this.bar_main = this.scene.add
            .sprite(3, 2, "bar_main")
            .setOrigin(0, 0)
            .setDepth(1);

        this.bar_base = this.scene.add
            .sprite(0, 0, "bar_base")
            .setOrigin(0, 0)
            .setDepth(2);

        this.container.add(this.bar_bg);
        this.container.add(this.bar_main);
        this.container.add(this.bar_base);

        this.updateProgressBar();
    }

    updateProgressBar() {
        let progressRatio = Math.min(this.progress / this.totalProgress, 1);
        let maxWidth = this.bar_bg.width - 6;
    
        this.bar_main.displayWidth = maxWidth * progressRatio;
    }
    

    hide() {
        this.btn.setAlpha(0);
        return this;
    }

    show() {
        createShowAnimation(this.scene, this.btn);
        return this;
    }

    onClick(callback) {
        this.btnIcon.on("pointerup", callback);
    }

    disable() {
        // this.btn.setTexture("btn_skip_def");
        this.btnIcon.disableInteractive();
    }

    enable() {
        // this.btn.setTexture("btn_skip_def");
        this.btnIcon.setInteractive();
    }

    dispose() {
        this.container.destroy();
    }
}
