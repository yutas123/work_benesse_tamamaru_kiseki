import { DefaultScene } from "phaser-ez";
import Button from "../components/Button";

export default class ID013 extends DefaultScene {
  constructor() {
    super("ID013");
    this.currentTab = "monthly";
    this.issueArr = [9, 10, 11, 12, 1, 2];

  }

  start() {
    this.showIssue = this.registry.get("thisIssue");
  
    DefaultScene.preload(this, "ID005_" + this.showIssue);

    this.currentMonth = Number(this.showIssue);
    this.loginLogs = this.registry.get("loginLogsArray");
    this.weekGoal = this.registry.get("weekGoalsArray");
    this.allLogin = this.registry.get("allLoginArray");

    this.add.image(0, 0, "bg_common").setOrigin(0, 0);
    this.add.image(430, 10, "title").setOrigin(0, 0);

    this.button_back = new Button(this).create("btn_back_def", 27, 21);
    this.button_back.onceClick(() => {
      DefaultScene.start(this, "ID005_" + this.showIssue);
      this.sound.play("paper");
    });

    this.allLoginCount = this.allLogin.filter((log) => log > 0).length;
    this.container_count = this.add.container(105, 132);
    this.panel = this.add.image(0, 0, "panel_count").setOrigin(0, 0);
    this.countText = this.add
      .bitmapText(115, 125, "VAGRoundedcustom-Regular-Orange", this.allLoginCount, 80)
      .setOrigin(0.5, 0.5);
    this.container_count.add(this.panel);
    this.container_count.add(this.countText);

    this.add.image(115, 380, "popup").setOrigin(0, 0);
    this.add.image(148, 446, "tamamaru").setOrigin(0, 0);

    this.container_graph = this.add.container(410, 130 + 10);
    this.panel_graph = this.add.image(0, 0, "panel_graph").setOrigin(0, 0);
    this.panel_tab_monthly = this.add
      .sprite(100, -7, "tab_monthly_on")
      .setDepth(20)
      .setInteractive();
    this.panel_tab_yearly = this.add
      .sprite(200, -3, "tab_yearly_off")
      .setDepth(20)
      .setInteractive();

    this.panel_tab_monthly.on("pointerdown", () => this.switchTab("monthly"));
    this.panel_tab_yearly.on("pointerdown", () => this.switchTab("yearly"));

    this.container_graph.add(this.panel_graph);
    this.container_graph.add(this.panel_tab_monthly);
    this.container_graph.add(this.panel_tab_yearly);

    this.graph_scale = this.add
      .image(466, 313, "graph_scale_monthly")
      .setOrigin(0, 0);
    this.barContainer = this.add.container(0, 0);

    this.monthlyData();
    this.createNavigation();
  }

  switchTab(tab) {
    if (this.currentTab === tab) return;

    this.currentTab = tab;

    this.panel_tab_monthly
      .setTexture(`tab_monthly_${tab === "monthly" ? "on" : "off"}`)
      .setY(tab === "monthly" ? -7 : -3);
    this.panel_tab_yearly
      .setTexture(`tab_yearly_${tab === "yearly" ? "on" : "off"}`)
      .setY(tab === "yearly" ? -7 : -3);

    this.clearGraph();

    if (tab === "monthly") {
      this.graph_scale.setTexture("graph_scale_monthly").setY(313);
      this.monthlyData();
      this.createNavigation();
    } else {
      this.graph_scale.setTexture("graph_scale_yearly").setY(208);
      this.titleContainer.destroy();
      this.yearlyData();
    }
  }

  createNavigation() {
    this.titleContainer = this.add.container(306, 38);
    this.issueText = this.add
      .image(85, 25, "title_013_" + this.currentMonth)
      .setOrigin(0.5);

    this.prevButton = this.add
      .image(0, 10, "arrow_left")
      .setOrigin(0, 0)
      .setAlpha(0)
      .setInteractive();
    this.nextButton = this.add
      .image(150, 10, "arrow_right")
      .setOrigin(0, 0)
      .setAlpha(0)
      .setInteractive();

    this.titleContainer.add(this.issueText);
    this.titleContainer.add(this.prevButton);
    this.titleContainer.add(this.nextButton);
    this.container_graph.add(this.titleContainer);

    this.prevButton.on("pointerdown", () => {
      this.changeMonth(-1);
    });
    this.nextButton.on("pointerdown", () => {
      this.changeMonth(1);
    });
    this.toggleButtons();
  }

  changeMonth(direction) {
    this.currentMonth = Number(this.currentMonth) + direction;

    if (this.currentMonth > 12) {
      this.currentMonth = 1;
    } else if (this.currentMonth < 1) {
      this.currentMonth = 12;
    }

    this.issueText.setTexture("title_013_" + this.currentMonth);
    this.clearGraph();
    this.monthlyData();

    this.toggleButtons();
  }

  monthlyData() {
    const maxHeight = 270;
    const weeks = [];
    const weekGoals = this.weekGoal[this.currentMonth] || [];

    for (let i = 0; i < this.loginLogs[this.currentMonth].length; i += 7) {
      weeks.push(this.loginLogs[this.currentMonth].slice(i, i + 7));
    }

    if (weeks.length === 5) {
      this.graph_scale.setTexture("graph_scale_monthly_5").setY(313);
    } else {
      this.graph_scale.setTexture("graph_scale_monthly").setY(313);
    }

    weeks.forEach((weekLogs, index) => {
      const weeklyLoginCount = weekLogs.filter((log) => log > 0).length;
      const goal = weekGoals[index] || 0;

      if (weeklyLoginCount > 0) {
        const barHeight = Math.min(weeklyLoginCount * 38.5, maxHeight);

        let x, y;
        if (weeks.length === 5) {
          x = 130 + index * 125;
          y = 440;
        } else {
          x = 130 + index * 170;
          y = 440;
        }

        this.bar = this.add
          .rectangle(x, y, 60, barHeight, 0xe66436)
          .setOrigin(0, 1);
        this.barContainer.add(this.bar);

        this.text = this.add
          .text(x + 30, y - barHeight + 20, `${weeklyLoginCount}日`, {
            fontSize: "16px",
            color: "#a23a0d",
            fontStyle: "bold",
          })
          .setOrigin(0.5, 1);

        this.medal = this.add
          .image(x - 6, y - barHeight - 75, "medal_disable")
          .setOrigin(0, 0);
        if (weeklyLoginCount >= goal) {
          this.medal
            .setTexture("medal_active")
            .setX(x - 12)
            .setY(y - barHeight - 80);
        }

        this.barContainer.add(this.text);
        this.barContainer.add(this.medal);
      }
    });
    this.container_graph.add(this.barContainer);
  }

  yearlyData() {
    const months = [9, 10, 11, 12, 1, 2];
    const maxHeight = 350;

    months.forEach((month, index) => {
      const monthlyLogs = this.loginLogs[month];
      const totalLoginCount = monthlyLogs.filter((log) => log > 0).length;

      if (totalLoginCount > 0) {
        const barHeight = Math.min(totalLoginCount * 12, maxHeight);

        const x = 125 + index * 87;
        const y = 417;

        this.bar = this.add
          .rectangle(x, y, 50, barHeight, 0xe66436)
          .setOrigin(0, 1);
        this.barContainer.add(this.bar);

        this.text = this.add
          .text(x + 25, y - barHeight + 20, `${totalLoginCount}日`, {
            fontSize: "16px",
            color: "#a23a0d",
            fontStyle: "bold",
          })
          .setOrigin(0.5, 1);

        this.barContainer.add(this.text);
      }
    });
    this.container_graph.add(this.barContainer);
  }

  toggleButtons() {
    const currentMonthIndex = this.issueArr.indexOf(Number(this.currentMonth));
    // const showIssueIndex = this.issueArr.indexOf(Number(this.showIssue));
    
    const isFirst = currentMonthIndex === 0;
    const isLast = currentMonthIndex === this.issueArr.length - 1;
    
    const canGoPrev = !isFirst
    const canGoNext = !isLast && this.checkNavigationAvailability(this.showIssue, this.currentMonth);    
    // console.log("currentMonthIndex", currentMonthIndex, "showIssueIndex", showIssueIndex, "canGoPrev", canGoPrev, "canGoNext", canGoNext, "isFirst", isFirst, "isLast", isLast);

    this.prevButton.setAlpha(canGoPrev ? 1 : 0);
    this.prevButton.setInteractive(canGoPrev);
    
    this.nextButton.setAlpha(canGoNext ? 1 : 0);
    this.nextButton.setInteractive(canGoNext);
  }

  clearGraph() {
    this.barContainer.removeAll(true);
  }

  get currentIndex() {
    return this.issueArr.indexOf(this.currentMonth);
  }

  checkNavigationAvailability(currentIssue, showIssue) {
    const currentIndex = this.issueArr.indexOf(Number(currentIssue));
    const showIndex = this.issueArr.indexOf(Number(showIssue));
    return currentIndex > showIndex;
  }

  dispose() {}
}
