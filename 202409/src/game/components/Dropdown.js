import { createShowAnimation } from "@/game/tweens/createShowAnimation";
// import { createFloatAnimation } from "@/game/tweens/createFloatAnimation";
// import Phaser from "phaser";

export default class Dropdown {
    constructor(scene) {
        this.scene = scene;
        this.number = 1;
        this.numbers = [1, 2, 3, 4, 5, 6, 7];
        this.isMenuShow = false;
    }

    get menu_size() {
        return {
            w: 90,
            h: this.numbers.length * 28,
        };
    }

    create(number = 1) {
        this.number = number;
        this.container = this.scene.add
            .container(658.76, 436)
            .setSize(96.24, 53);
        this.btn = this.scene.add
            .sprite(0, 0, "dropdown")
            .setOrigin(0, 0)
            .setDepth(1)
            .setInteractive();
        // this.btn_number = this.scene.add
        //     .text(90 / 2 - 10, 53 / 2 + 2, this.number, {
        //         fontFamily: "MaruFoPro-Bold-Brown",
        //         fontSize: 34,
        //         color: "#6A3E1B",
        //     })
        //     .setOrigin(0.5, 0.5);
        this.btn_number = this.scene.add.bitmapText(90 / 2 - 10, 53 / 2 + 2, "MaruFoPro-Bold-Brown", this.number, 34).setOrigin(0.5, 0.5)
        this.menu = this.scene.add
            .container(5 + 90 / 2, 51 + 28 / 2)
            .setSize(this.menu_size.w, this.menu_size.h)
            .setDepth(2)
            .setAlpha(0);
        this.menu_bg = this.scene.add
            .sprite(0, -28 / 2, "dropdown_menu")
            .setOrigin(0.5, 0)
            .setDepth(1)
            .setDisplaySize(this.menu_size.w, this.menu_size.h);
        this.menu.add(this.menu_bg);
        this.createItems();
        this.container.add(this.btn);
        this.container.add(this.btn_number);
        this.container.add(this.menu);

        this.btn.on("pointerdown", () => {
            this.scene.sound.play("SE_03");
            this.isMenuShow ? this.hideMenu() :
            this.showMenu();
        });

        return this;
    }

    changeNumber(number) {
        this.number = number;
        this.btn_number.text = number.toString();
        this.hideMenu();
    }

    createItems() {
        this.items = this.numbers.map((number, index) => {
            const item = new DropdownItem(
                this.scene,
                this.menu,
                this.changeNumber.bind(this),
            );
            return item.create(number, 0, 28 * index);
        });
    }

    showMenu() {
        createShowAnimation(this.scene, this.menu);
        this.isMenuShow = true;
    }

    hideMenu() {
        createShowAnimation(this.scene, this.menu, null, { reverse: true });
        this.isMenuShow = false;
    }
}

class DropdownItem {
    constructor(scene, container, changeNumber) {
        this.scene = scene;
        this.container = container;
        this.changeNumber = changeNumber;
        this.bgShowAnimation = null;
        this.bgHideAnimation = null;
        this.isTap = false;
    }

    create(number, x, y) {
        this.item_container = this.scene.add
            .container(x, y)
            .setSize(90, 28)
            .setInteractive();
        this.bg = this.scene.add
            .image(0, 0, "dropdown_item_bg")
            .setOrigin(0.5, 0.5)
            .setDisplaySize(90, 28)
            .setAlpha(0);
        // this.text = this.scene.add
        //     .text(0, 2, number, {
        //         fontFamily: "MaruFoPro-Bold-Brown",
        //         fontSize: 18,
        //         color: "#6A3E1B",
        //     })
        //     .setOrigin(0.5, 0.5);
        this.text = this.scene.add.bitmapText(0, 2, "MaruFoPro-Bold-Brown", number, 18).setOrigin(0.5, 0.5)
        this.item_container.add(this.bg);
        this.item_container.add(this.text);
        this.container.add(this.item_container);

        this.item_container.on("pointerdown", () => {
            this.scene.sound.play("SE_03");
            this.isTap = true;
            this.showBg();
        });

        this.item_container.on("pointerup", () => {
            this.hideBg();
            this.changeNumber(number);
            this.isTap = false;
        });
        this.item_container.on("pointerout", () => {
            this.hideBg();
            this.isTap = false;
        });
        return this;
    }
    showBg() {
        if (!this.isTap) return;
        createShowAnimation(this.scene, this.bg);
    }
    hideBg() {
        if (!this.isTap) return;
        createShowAnimation(this.scene, this.bg, null, { reverse: true });
    }
}
