export default class BattleScene1UI {
    constructor(scene) {
        this.scene = scene;

        this.create();
    }

    create() {
        this.feverTime = this.scene.registry.get("isFeverTime");

        this.bg = this.scene.add.image(0, 0, "bg_006_2").setOrigin(0, 0);
        this.title = this.scene.add.image(1280 / 2, 9, "ttl_006_2_2").setOrigin(0.5, 0);
        if (this.feverTime) {
            this.title.setTexture("ttl_006_2_2_ft");
            this.label = this.scene.add.image(1019, 25, "ft_label").setOrigin(0);
        }
    }

    dispose() {
        this.bg.destroy();
    }
}
