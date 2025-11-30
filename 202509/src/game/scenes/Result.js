import { DefaultScene } from "phaser-ez";

export default class Result extends DefaultScene {
  constructor() {
    super("Result");
  }

  create() {
    super.create();
    this.centerX = this.cameras.main.centerX;
    this.centerY = this.cameras.main.centerY;
    this.defeatedMonsters = {};
    this.defeatedMonstersTitle = {};
    this.defeatedMonstersText = {};
  }

  start() {
    DefaultScene.preload(this, "ID006_2");
    for (let i = 1; i <= 5; i++) {
      this.addMonsterRecord(i);
    }
    this.addBossRecord();
  }

  addMonsterRecord(id) {
    this.defeatedMonstersTitle[id] = this.add.text(
      this.centerX - 80,
      this.centerY + 50 * id - 250,
      `Lv${id} 鉱石獲得数`,
      {
        fontSize: "16px",
        color: "#ffffff",
        padding: { x: 10, y: 5 },
        align: "center",
      }
    );
    this.defeatedMonsters[id] = this.registry.get(`defeatedMonsters${id}`) || 0;
    this.defeatedMonstersText[id] = this.add.text(
      this.centerX + 80,
      this.centerY + 50 * id - 250,
      this.defeatedMonsters[id],
      {
        fontSize: "16px",
        color: "#ffffff",
        padding: { x: 10, y: 5 },
        align: "center",
      }
    );
  }

  addBossRecord() {
    this.defeatedBossesTitle = this.add.text(
      this.centerX - 100,
      this.centerY + 50 * 6 - 250,
      `Boss 受けたダメージ`,
      {
        fontSize: "16px",
        color: "#ffffff",
        padding: { x: 10, y: 5 },
        align: "center",
      }
    );
    this.defeatedBosses = this.registry.get("totalScore") || 0;
    this.defeatedBossesText = this.add.text(
      this.centerX + 100,
      this.centerY + 50 * 6 - 250,
      `${this.defeatedBosses ? "-" : ""}${this.defeatedBosses}`,
      {
        fontSize: "16px",
        color: "#ffffff",
        padding: { x: 10, y: 5 },
        align: "center",
      }
    );
  }

  dispose() {
    Object.keys(this.defeatedMonstersTitle).forEach((key) => {
      this.defeatedMonstersTitle[key].destroy();
    });
    this.defeatedMonsters = {};
    Object.keys(this.defeatedMonstersText).forEach((key) => {
      this.defeatedMonstersText[key].destroy();
    });
    this.defeatedBossesTitle.destroy();
    this.defeatedBossesText.destroy();
  }
}
