import { DefaultScene } from "@/game/libs/DefaultScene";
import { EventBus } from "@/game/libs/EventBus";
import { getTrophy } from "@/game/libs/getTrophy";

export default class Preloader extends DefaultScene {
    constructor() {
        super("Preloader");
        this.nextSceneKey = "ID004";
    }

    init() {
        //  We loaded this image in our Boot Scene, so we can display it here
        // this.add.image(512, 384, "background");
        //  A simple progress bar. This is the outline of the bar.
        // this.add.rectangle(this.game.canvas.width / 2, this.game.canvas.height / 2, 468, 32).setStrokeStyle(1, 0xffffff);
        //  This is the progress bar itself. It will increase in size from the left based on the % of progress.
        // const bar = this.add.rectangle(this.game.canvas.width / 2 - 230, this.game.canvas.height / 2, 4, 28, 0xffffff);
        //  Use the 'progress' event emitted by the LoaderPlugin to update the loading bar
        // this.load.on("progress", (progress) => {
        //  Update the progress bar (our bar is 464px wide, so 100% = 464px)
        // bar.width = 4 + 460 * progress;
        // });
    }

    preload() {
        EventBus.emit("scene-loading", {
            sceneKey: this.scene.key,
            isLoading: true,
        });
        //  Load the assets for the game - Replace with your own assets
        // this.load.setPath('assets');

        // this.load.image('logo', 'logo.png');
        // this.load.image('star', 'star.png');
        super.preload();
        this.load.bitmapFont(
            "MaruFoPro-Bold-Brown",
            "assets/fonts/bitmap/MaruFoPro-Bold-Brown.png",
            "assets/fonts/bitmap/MaruFoPro-Bold-Brown.xml",
        );
        this.load.bitmapFont(
            "MaruFoPro-Bold-Red",
            "assets/fonts/bitmap/MaruFoPro-Bold-Red.png",
            "assets/fonts/bitmap/MaruFoPro-Bold-Red.xml",
        );
        // this.load.bitmapFont(
        //     "VAGRoundedcustomSuccess",
        //     "assets/fonts/bitmap/VAGRoundedcustom-success.png",
        //     "assets/fonts/bitmap/VAGRoundedcustom-success.xml",
        // );
        // this.load.bitmapFont(
        //     "VAGRoundedcustomFailure",
        //     "assets/fonts/bitmap/VAGRoundedcustom-failure.png",
        //     "assets/fonts/bitmap/VAGRoundedcustom-failure.xml",
        // );

        const isFirstThisMonth = this.registry.get("isFirstThisMonth");
        const isAccessToday = this.registry.get("isAccessToday");
        const showIssue = this.registry.get("showIssue");

        // console.log("[Preloader]isFirstThisMonth", isFirstThisMonth);
        // console.log("thisMonthTotalAccess", thisMonthTotalAccess);
        // console.log("isAccessToday", isAccessToday);
        // console.log("thisMonth", thisMonth);
        if (isFirstThisMonth) {
            this.nextSceneKey = "ID002" + showIssue;
        } else if (!isAccessToday) {
            this.nextSceneKey = "ID003";
        } else {
            this.nextSceneKey = this.nextSceneKey + showIssue;
        }
        // console.log("this.nextSceneKey", this.nextSceneKey);
        DefaultScene.preload(this, this.nextSceneKey);
    }
    create() {
        EventBus.emit("scene-loading", {
            sceneKey: this.scene.key,
            isLoading: false,
        });
        EventBus.emit("set-access");

        //  When all the assets have loaded, it's often worth creating global objects here that the rest of the game can use.
        //  For example, you can define global animations here, so we can use them in other scenes.

        //  Move to the ID000. You could also swap this for a Scene Transition, such as a camera fade.
        super.create();
        DefaultScene.start(this, this.nextSceneKey);
    }
}
