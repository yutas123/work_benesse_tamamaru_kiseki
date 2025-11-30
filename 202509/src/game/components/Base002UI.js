import { DefaultScene } from "phaser-ez";
import Button from "@/game/components/Button";
import NextButton from "./NextButton";
import TalkIterator from "./TalkIterator";
import { createShowAnimation } from "@/libs/phaser/tweens/createShowAnimation";
import { EventBus } from "phaser-ez";
import { createXYAnimation } from "@/libs/phaser/tweens/createXYAnimation";

export default class Base002UI {
  constructor(scene) {
    this.scene = scene;
    this.thisMonth = scene.scene.key.replace("ID002_", "");
    this.chara01 = null;
    this.chara02 = null;
    this.chara0202 = null;
  }

  create(talkNumber) {
    const allLogin = this.scene.registry.get("allLoginArray");
    const totalWeekLogin = this.scene.registry.get("weekLoginArray");
    const todayLogin = this.scene.registry.get("thisTodayLogin");
    const wandLevel = this.scene.registry.get("wandLevel");

    this.nextSceneKey = `ID005_${this.thisMonth}`;

    if (!allLogin.some(num => num >= 2)) {
      console.log("アプリ初めて");
      this.nextSceneKey = "ID011";
    } else if (!totalWeekLogin.some(num => num >= 2)) {
      console.log("今週初めて");
      this.nextSceneKey = "ID003";
    } else if (todayLogin < 3) {
      console.log("今日初めて");
      this.nextSceneKey = "ID004";
    } else if (this.thisMonth === "end") {
      this.nextSceneKey = "ID005_2";
    }

    this.talkNumber = talkNumber;
    this.scene.add.image(0, 0, "bg_" + this.thisMonth).setOrigin(0, 0);
    this.sceneImage = this.scene.add
      .image(195, 29, "scene_002_" + this.thisMonth)
      .setOrigin(0, 0);
    this.name01 = this.scene.add
      .sprite(130, 554, `name_002_${this.thisMonth}_01`)
      .setOrigin(0, 0)
      .setAlpha(0);
    this.talkBoard = this.scene.add
      .image(195, 598, "talk_board")
      .setOrigin(0, 0);
    this.chara01 = this.scene.add
      .image(...this.initialPosition("chara01", this.thisMonth), `chara_002_${this.thisMonth}_01`)
      .setOrigin(0, 0)
      .setAlpha(0);
  
    this.chara02 = this.scene.add
      .image(...this.initialPosition("chara02", this.thisMonth), `chara_002_${this.thisMonth}_02_01`)
      .setOrigin(0, 0)
      .setAlpha(0);

    if (this.scene.textures.exists(`chara_002_${this.thisMonth}_02_02`)) {
      this.chara0202 = this.scene.add
        .image(...this.initialPosition("chara0202", this.thisMonth), `chara_002_${this.thisMonth}_02_02`)
        .setOrigin(0, 0)
        .setAlpha(0);
    }

    if (this.scene.textures.exists(`chara_002_${this.thisMonth}_03`)) {
      this.chara03 = this.scene.add
        .image(...this.initialPosition("chara03", this.thisMonth), `chara_002_${this.thisMonth}_03`)
        .setOrigin(0, 0)
        .setAlpha(0);
    }

    if (this.scene.textures.exists(`chara_002_${this.thisMonth}_04`)) {
      this.chara04 = this.scene.add
        .image(...this.initialPosition("chara04", this.thisMonth), `chara_002_${this.thisMonth}_04`)
        .setOrigin(0, 0)
        .setAlpha(0);
    }

    if (this.scene.textures.exists(`chara_002_${this.thisMonth}_05`)) {
      this.chara05 = this.scene.add
        .image(...this.initialPosition("chara05", this.thisMonth), `chara_002_${this.thisMonth}_05`)
        .setOrigin(0, 0)
        .setAlpha(0);
    }


    this.skipButton = new Button(this.scene).create("btn_skip_def", 1102, 32);
    this.nextButton = new NextButton(this.scene).create().hide();
    this.talkIterator = new TalkIterator(this.scene).create(this.talkNumber);
    this.skipButton.onceClick(() => {
      DefaultScene.start(this.scene, this.nextSceneKey);
      this.scene.sound.play("paper");
    });

    return this;
  }

  initialPosition(name, thisMonth) {
    const map = {
      "chara01": {
        "9": [538, 326],
        "10": [544, 309],
        "11": [543, 289],
        "12": [523, 295],
        "1": [320, 170],
        "2": [189, 125],
        "end": [202, 157]
      },
      "chara02": {
        "9": [842, 254],
        "10": [842, 254],
        "11": [842, 254],
        "12": [842, 254],
        "1": [842, 254],
        "2": [842, 254],
        "end": [773, 254]
      },
      "chara0202": {
        "9": [587, 267],
        "10": [587, 267],
        "11": [587, 267],
        "12": [587, 267],
        "1": [587, 267],
        "2": [587, 267],
        "end": [566, 220]
      },
      "chara03": {
        "1": [236, 201],
        "2": [236, 201],
        "end": [251, 150]
      },
      "chara04": {
        "1": [230, 189],
        "2": [230, 189],
        "end": [239, 147]
      },
      "chara05": {
        "1": [221, 202],
        "end": [197, 163]
      }
    }
    return map[name][thisMonth];
  }

  begin() {
    this.scene.time.delayedCall(500, () => {
      switch (this.thisMonth) {
        case "11":
          createShowAnimation(this.scene, this.chara01);
          break;
        case "1":
          createShowAnimation(this.scene, this.chara01);
          createShowAnimation(this.scene, this.chara02);
          break;
        case "2":
          createShowAnimation(this.scene, this.chara01);
          createShowAnimation(this.scene, this.chara02);
          break;
        case "end":
          createShowAnimation(this.scene, this.chara01);
          createShowAnimation(this.scene, this.chara02);
          break;
        default:
          createShowAnimation(this.scene, this.chara0202);
          break;
      }
    });
    this.scene.time.delayedCall(1500, () => {
      this.runTalk();
    });
    this.scene.time.delayedCall(2000, () => {
      this.nextButton.show();
    });
  }

  showChara(index) {
    if (this.thisMonth === "9") {
      this.showCharaAnimation09(index);
    } else if (this.thisMonth === "10") {
      this.showCharaAnimation10(index);
    } else if (this.thisMonth === "11") {
      this.showCharaAnimation11(index);
    } else if (this.thisMonth === "12") {
      this.showCharaAnimation12(index);
    } else if (this.thisMonth === "1") {
      this.showCharaAnimation1(index);
    } else if (this.thisMonth === "2") {
      this.showCharaAnimation2(index);
    } else if (this.thisMonth === "end") {
      this.showCharaAnimationEnd(index);
    } 
  }

  showCharaAnimation09(index) {
    switch (index) {
      case 1:
        this.name01.setTexture(`name_002_${this.thisMonth}_02`);
        break;
      case 2:
        createShowAnimation(this.scene, this.name01);
        break;
      case 3:
        this.name01.setTexture(`name_002_${this.thisMonth}_03`);
        createShowAnimation(this.scene, [this.chara0202], null, {
          reverse: true,
        });
        createShowAnimation(this.scene, [this.chara01]);
        break;
      case 4:
        this.name01.setTexture(`name_002_${this.thisMonth}_02`);
        break;
      case 5:
        createXYAnimation(this.scene, this.chara01, null, { x: 323 });
        createShowAnimation(this.scene, this.name01);
        createShowAnimation(this.scene, this.chara02);
        break;
      case 6:
        this.name01.setTexture(`name_002_${this.thisMonth}_01`);
        break;
      case 11:
        this.name01.setTexture(`name_002_${this.thisMonth}_02`);
        break;
      case 12:
        this.name01.setTexture(`name_002_${this.thisMonth}_01`);
        break;
      case 14:
        this.name01.setTexture(`name_002_${this.thisMonth}_02`);
        break;
      default:
        break;
    }
  }

  showCharaAnimation10(index) {
    switch (index) {
      case 1:
        this.name01.setTexture(`name_002_${this.thisMonth}_02`);
        createShowAnimation(this.scene, this.name01);
        break;
      case 2:
        this.name01.setTexture(`name_002_${this.thisMonth}_03`);
        createShowAnimation(this.scene, [this.chara0202], null, {
          reverse: true,
        });
        createShowAnimation(this.scene, [this.chara01]);
        break;
      case 3:
        this.name01.setTexture(`name_002_${this.thisMonth}_02`);
        break;
      case 4:
        createShowAnimation(this.scene, [this.chara02]);
        createXYAnimation(this.scene, this.chara01, null, { x: 275 });
        this.name01.setTexture(`name_002_${this.thisMonth}_01`);
        break;
      case 7:
        this.name01.setTexture(`name_002_${this.thisMonth}_02`);
        break;
      default:
        break;
    }
  }

  showCharaAnimation11(index) {
    switch (index) {
      case 1:
        this.name01.setTexture(`name_002_${this.thisMonth}_03`);
        createShowAnimation(this.scene, this.name01);
        break;
      case 2:
        this.name01.setTexture(`name_002_${this.thisMonth}_02`);
        createShowAnimation(this.scene, [this.chara01], null, {
          reverse: true,
          onComplete: () => {
            this.chara01.x = 275;
          }
        });
        createShowAnimation(this.scene, [this.chara0202]);
        break;
      case 3:
        createShowAnimation(this.scene, [this.name01, this.chara0202], null, {
          reverse: true,
        });
        createShowAnimation(this.scene, [this.chara01, this.chara02]);
        break;
      case 4:
        this.name01.setTexture(`name_002_${this.thisMonth}_01`);
        createShowAnimation(this.scene, this.name01);
        break;
      case 7:
        this.name01.setTexture(`name_002_${this.thisMonth}_02`);
        break;
      default:
        break;
    }
  }

  showCharaAnimation12(index) {
    switch (index) {
      case 1:
        this.name01.setTexture(`name_002_${this.thisMonth}_02`);
        createShowAnimation(this.scene, this.name01);
        break;
      case 2:
        this.name01.setTexture(`name_002_${this.thisMonth}_03`);
        createShowAnimation(this.scene, this.chara0202, null, { reverse: true });
        createShowAnimation(this.scene, this.chara01);
        break;
      case 3:
        this.name01.setTexture(`name_002_${this.thisMonth}_02`);
        break;
      case 4:
        this.name01.setTexture(`name_002_${this.thisMonth}_03`);
        createXYAnimation(this.scene, this.chara01, null, { x: 275 });
        createShowAnimation(this.scene, this.chara02);
        break;
      case 5:
        this.name01.setTexture(`name_002_${this.thisMonth}_01`);
        break;
      case 7:
        this.name01.setTexture(`name_002_${this.thisMonth}_02`);
        break;
      default:
        break;
    }
  }

  showCharaAnimation1(index) {
    switch (index) {
      case 3:
        this.name01.setTexture(`name_002_${this.thisMonth}_01`);
        createShowAnimation(this.scene, this.name01);
        break;
      case 5:
        this.name01.setTexture(`name_002_${this.thisMonth}_03`);
        createShowAnimation(this.scene, [this.chara01], null, { reverse: true });
        createShowAnimation(this.scene, [this.chara03]);
        break;
      case 6:
        this.name01.setTexture(`name_002_${this.thisMonth}_04`);
        createShowAnimation(this.scene, [this.chara03], null, { reverse: true });
        createShowAnimation(this.scene, [this.chara04]);
        break;
      case 7:
        this.name01.setTexture(`name_002_${this.thisMonth}_02`);
        break;
      case 8:
        this.name01.setTexture(`name_002_${this.thisMonth}_05`);
        createShowAnimation(this.scene, [this.chara04], null, { reverse: true });
        createShowAnimation(this.scene, [this.chara05]);
        break;
      case 9:
        this.name01.setTexture(`name_002_${this.thisMonth}_01`);
        createShowAnimation(this.scene, [this.chara05], null, { reverse: true });
        createShowAnimation(this.scene, [this.chara01]);
        break;
      case 10:
        this.name01.setTexture(`name_002_${this.thisMonth}_03`);
        createShowAnimation(this.scene, [this.chara01], null, { reverse: true });
        createShowAnimation(this.scene, [this.chara03]);
        break;
      default:
        break;
    }
  }

  showCharaAnimation2(index) {
    switch (index) {
      case 1:
        this.name01.setTexture(`name_002_${this.thisMonth}_01`);
        createShowAnimation(this.scene, this.name01);
        break;
      case 2:
        this.name01.setTexture(`name_002_${this.thisMonth}_03`);
        createShowAnimation(this.scene, [this.chara01], null, { reverse: true });
        createShowAnimation(this.scene, [this.chara03]);
        break;
      case 3:
        this.name01.setTexture(`name_002_${this.thisMonth}_04`);
        createShowAnimation(this.scene, [this.chara03], null, { reverse: true });
        createShowAnimation(this.scene, [this.chara04]);
        break;
      case 4:
        this.name01.setTexture(`name_002_${this.thisMonth}_02`);
        break;
      default:
        break;
    }
  }

  showCharaAnimationEnd(index) {
    switch (index) {
      case 1:
        this.name01.setTexture(`name_002_${this.thisMonth}_01`);
        createShowAnimation(this.scene, this.name01);
        break;
      case 2:
        this.name01.setTexture(`name_002_${this.thisMonth}_03`);
        createShowAnimation(this.scene, [this.chara01], null, { reverse: true });
        createShowAnimation(this.scene, [this.chara03]);
        break;
      case 3:
        this.name01.setTexture(`name_002_${this.thisMonth}_04`);
        createShowAnimation(this.scene, [this.chara03], null, { reverse: true });
        createShowAnimation(this.scene, [this.chara04]);
        break;
      case 4:
        this.name01.setTexture(`name_002_${this.thisMonth}_02`);
        break;
      case 5:
        this.name01.setTexture(`name_002_${this.thisMonth}_05`);
        createShowAnimation(this.scene, [this.chara04], null, { reverse: true });
        createShowAnimation(this.scene, [this.chara05]);
        break;
      case 6:
        this.name01.setTexture(`name_002_${this.thisMonth}_02`);
        createShowAnimation(this.scene, [this.chara02], null, { reverse: true });
        createShowAnimation(this.scene, [this.chara05], null, { reverse: true });
        createShowAnimation(this.scene, [this.chara0202]);
        break;
      default:
        break;
    }
  }

  async runTalk() {
    for (let i = 1; i <= this.talkNumber; i++) {
      this.talkIterator.next();
      this.showChara(i);
      if (i === this.talkNumber) {
        this.nextButton.onceClick(() => {
          DefaultScene.start(this.scene, this.nextSceneKey);
          this.scene.sound.play("paper");
        });
      } else {
        await this.delay(3000);
        this.nextButton.removeClick();
      }
    }
  }

  delay(ms) {
    return new Promise((resolve) => {
      // const timeEvent = this.scene.time.delayedCall(ms, resolve, [], this);
      this.nextButton.onceClick(() => {
        // timeEvent.remove();
        resolve();
      });
    });
  }
}
