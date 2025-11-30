import { defineStore } from "pinia";
import { toLocalISO } from "@/utils/toLocalISO";
import apiCall from "@/api/SampleApi";
import czemiApi from "@/api/czemiApi";
import { issueDateMap, feverTimeMap, spriteExp } from "@/game/libs/store";
import { toRaw } from "vue";

export const useAppStore = defineStore("app", {
  state: () => ({
    isLoading: true,
    isPrepared: false,
    isError: false,
    isDebugMode: import.meta.env.APP_DEBUG || false,
    isDebuging: false,
    scenes: [],
    isAutoMode: false,
    userSession: {},
    today: toLocalISO(new Date()).toJSON(),
    gameCompletionTime: toLocalISO(new Date()).toJSON(),
    currentIssue: null,
    showCurrentIssue: null,
    currentDayIndex: null,
    currentWeekIndex: null,
    currentStage: 1,
    kvsData: {
      TMM_KISEKI: {
        // TODO 
        // STAGE_LOG: [
        //   "09/24","","","","","","","",
        // ],
        SPRITE_EXP: {
          9: 0,
          10: 0,
          11: 0,
          12: 0
        },
        LOGIN_LOGS: {
          9: Array.from({ length: issueDateMap[9].length }, () => 0),
          10: Array.from({ length: issueDateMap[10].length }, () => 0),
          11: Array.from({ length: issueDateMap[11].length }, () => 0),
          12: Array.from({ length: issueDateMap[12].length }, () => 0),
          1: Array.from({ length: issueDateMap[1].length }, () => 0),
          2: Array.from({ length: issueDateMap[2].length }, () => 0),
          3: Array.from({ length: issueDateMap[3].length }, () => 0),
        },
        WEEK_GOAL: {
          9: Array.from(
            { length: Math.ceil(issueDateMap[9].length / 7) },
            () => 3
          ),
          10: Array.from(
            { length: Math.ceil(issueDateMap[10].length / 7) },
            () => 3
          ),
          11: Array.from(
            { length: Math.ceil(issueDateMap[11].length / 7) },
            () => 3
          ),
          12: Array.from(
            { length: Math.ceil(issueDateMap[12].length / 7) },
            () => 3
          ),
          1: Array.from(
            { length: Math.ceil(issueDateMap[1].length / 7) },
            () => 3
          ),
          2: Array.from(
            { length: Math.ceil(issueDateMap[2].length / 7) },
            () => 3
          ),
          3: Array.from(
            { length: Math.ceil(issueDateMap[3].length / 7) },
            () => 3
          ),
        },
        FEVER_TIME: 0,
        WAND_LEVEL: {
          9: 1,
          10: 1,
          11: 1,
          12: 1
        }
      }
    },
    settings: {
      9: {
        monOneTurnTime: 4,
        attackInterval: 0.5,
        monsterGameTime: 30,
        monsterRates: [
          { id: 1, rate: 50, ftRate: 35 },
          { id: 2, rate: 30, ftRate: 30 },
          { id: 3, rate: 20, ftRate: 25 },
          { id: 4, rate: 0, ftRate: 5 },
          { id: 5, rate: 0, ftRate: 5 },
        ],
      },
      10: {
        monOneTurnTime: 4,
        attackInterval: 0.5,
        monsterGameTime: 30,
        monsterRates: [
          { id: 1, rate: 50, ftRate: 35 },
          { id: 2, rate: 30, ftRate: 30 },
          { id: 3, rate: 20, ftRate: 25 },
          { id: 4, rate: 0, ftRate: 5 },
          { id: 5, rate: 0, ftRate: 5 },
        ],
      },
      11: {
        monOneTurnTime: 3.5,
        attackInterval: 0.5,
        monsterGameTime: 30,
        monsterRates: [
          { id: 1, rate: 50, ftRate: 35 },
          { id: 2, rate: 30, ftRate: 30 },
          { id: 3, rate: 20, ftRate: 25 },
          { id: 4, rate: 0, ftRate: 5 },
          { id: 5, rate: 0, ftRate: 5 },
        ],
      },
      12: {
        monOneTurnTime: 3.5,
        attackInterval: 0.5,
        monsterGameTime: 30,
        monsterRates: [
          { id: 1, rate: 50, ftRate: 35 },
          { id: 2, rate: 30, ftRate: 30 },
          { id: 3, rate: 20, ftRate: 25 },
          { id: 4, rate: 0, ftRate: 5 },
          { id: 5, rate: 0, ftRate: 5 },
        ],
      },
    },
    bossSetting: {
      1: {
        oneTurnTime: 5,
        bossGameTime: 30,
      },
      2: {
        oneTurnTime: 4,
        bossGameTime: 30,
      },
      3: {
        oneTurnTime: 3.5,
        bossGameTime: 30,
      },
      4: {
        oneTurnTime: 3,
        bossGameTime: 30,
      },
    },
  }),
  getters: {
    todayStr: (state) => {
      return new Date(state.today)
        .toISOString()
        .slice(0, 10)
        .replace(/-/g, "/");
    },
    dayOfWeek: (state) => {
      return new Date(state.today).getDay();
    },
    isFeverTime: (state) => {
      const now = new Date();
      const hour = now.getHours();

      if (!feverTimeMap[state.kvsData.TMM_KISEKI.FEVER_TIME]) {
        return false;
      }

      const [start, end] = feverTimeMap[state.kvsData.TMM_KISEKI.FEVER_TIME];
      return hour >= start && hour <= end;
    },
    // TODO: チェックしてから削除
    stage: (state) => {
      const stageMap = {
        9: 1,
        10: 2,
        11: 3,
        12: 4,
        1: 5,
        2: 6,
        3: 6
      }
      return  stageMap[state.showCurrentIssue];
    },
    getSpriteExp: (state) => {
      return state.kvsData.TMM_KISEKI.SPRITE_EXP[state.showCurrentIssue];
    },
    getAllSpriteExp: (state) => {
      return state.kvsData.TMM_KISEKI.SPRITE_EXP;
    },
    getWandLevel: (state) => {
      return state.kvsData.TMM_KISEKI.WAND_LEVEL[state.showCurrentIssue];
    },
    getAllWandLevel: (state) => {
      return state.kvsData.TMM_KISEKI.WAND_LEVEL;
    },
    getTodayLogin: (state) => {
      return (
        state.kvsData.TMM_KISEKI.LOGIN_LOGS[state.currentIssue][state.currentDayIndex] || 0
      );
    },
    getTotalLogin: (state) => {
      return (
        state.kvsData.TMM_KISEKI.LOGIN_LOGS[state.currentIssue]?.filter(
          (log) => log !== 0
        ).length || 0
      );
    },
    getContinuousLoginCount: (state) => {
      let allLogs = [];
      let issues = [];
      if (state.currentIssue >= 9) {
        for (let issue = state.currentIssue; issue >= 9; issue--) {
          issues.push(issue);
        };
      } else {
        for (let issue = state.currentIssue; issue >= 1; issue--) {
          issues.push(issue);
        }
        for (let issue = 12; issue >= 9; issue--) {
          issues.push(issue);
        };
      };
      for (const issue of issues) {
        const logs = state.kvsData.TMM_KISEKI.LOGIN_LOGS[issue] || [];
        allLogs = [...logs, ...allLogs];
      };
      let count = 0;
      let startIndex = state.currentDayIndex + (allLogs.length - (state.kvsData.TMM_KISEKI.LOGIN_LOGS[state.currentIssue] || []).length);
    
      for (let i = startIndex; i >= 0; i--) {
        if (allLogs[i] === 0) break;
        count++
      };
      
      return count;
    },          
    getWeekLoginCount: (state) => {
      const logs =
        state.kvsData.TMM_KISEKI.LOGIN_LOGS[state.currentIssue] || [];
      const start = state.currentWeekIndex * 7;
      return logs.slice(start, start + 7).filter((log) => log !== 0).length;
    },
    getLastWeekLoginCount: (state) => {
      let issue = state.currentIssue;
      let start = (state.currentWeekIndex - 1) * 7;
    
      if (start < 0) {
        issue = issue > 1 ? issue - 1 : 12;
        start += state.kvsData.TMM_KISEKI.LOGIN_LOGS[issue]?.length || 0;
      }
      return (state.kvsData.TMM_KISEKI.LOGIN_LOGS[issue] || [])
        .slice(start, start + 7)
        .filter(log => log > 0).length;
    },
    getAllLoginArray: (state) => {
      const allLogs = Object.values(state.kvsData.TMM_KISEKI.LOGIN_LOGS) || [];
      return allLogs.flat();
    },
    getMonthLoginArray: (state) => {
      const logs =
        state.kvsData.TMM_KISEKI.LOGIN_LOGS[state.currentIssue] || [];
      return logs;
    },
    // TODO 
    // showMonthMovie: (state) => {
    //   // 今日のステージを取得 currentStage
    //   // 前のステージのクリアした日付を取得STAGE_LOG[currentStage-1]
    //   // クリアした日付　から　今日までのログを取得
    //   // その中に2があるかを確認
    //   // あったら　スキップ
    //   // なかったら ムービー      
    //   return shouldShow;
    // },
    getWeekLoginArray: (state) => {
      const logs =
        state.kvsData.TMM_KISEKI.LOGIN_LOGS[state.currentIssue] || [];
      const start = state.currentWeekIndex * 7;
      const weekLogs = logs.slice(start, start + 7);
      return weekLogs;
    },
    getLastWeekLoginArray: (state) => {
      const logs = state.kvsData.TMM_KISEKI.LOGIN_LOGS[state.currentIssue] || [];
      const start = (state.currentWeekIndex - 1) * 7;
      if (start < 0) return [];
    
      const weekLogs = logs.slice(start, start + 7);
      return weekLogs;
    },
    getWeekGoal: (state) => {
      return state.kvsData.TMM_KISEKI.WEEK_GOAL[state.currentIssue][
        state.currentWeekIndex
      ];
    }, 
    currentSetting: (state) => {
      const date = new Date(state.today);
      const year = date.getFullYear();

      // 各月号（ステージ）の期間を定義
      const periods = [
        {
          start: new Date(year, 7, 25),
          end: new Date(year, 8, 21, 23, 59, 59),
          index: 9,
        }, // 8/25 ~ 9/21
        {
          start: new Date(year, 8, 22),
          end: new Date(year, 9, 19, 23, 59, 59),
          index: 10,
        }, // 9/22 ~ 10/19
        {
          start: new Date(year, 9, 20),
          end: new Date(year, 10, 23, 23, 59, 59),
          index: 11,
        }, // 10/20 ~ 11/23
        {
          start: new Date(year, 10, 24),
          end: new Date(year, 11, 21, 23, 59, 59),
          index: 12,
        }, // 11/24 ~ 12/21
      ];

      // 今日の日付に合わせた月号のデータを返す
      const setting = periods.find(
        (period) => date >= period.start && date <= period.end
      );
      return setting ? state.settings[setting.index] : state.settings[9];
    },
    currentBossSetting: (state) => {
      const date = new Date(state.today);
      if (isNaN(date.getTime())) {
        throw new Error("Invalid date format in state.today");
      }

      const year = 2025;

      const periods = [
        {
          start: new Date(year, 11, 22),
          end: new Date(year, 11, 28, 23, 59, 59),
          index: 1,
        }, // 2025/12/22 ~ 2025/12/28
        {
          start: new Date(year, 11, 29),
          end: new Date(year + 1, 0, 25, 23, 59, 59),
          index: 2,
        }, // 2025/12/29 ~ 2026/1/25
        {
          start: new Date(year + 1, 0, 26),
          end: new Date(year + 1, 1, 1, 23, 59, 59),
          index: 3,
        }, // 2026/1/26 ~ 2026/2/1
        {
          start: new Date(year + 1, 1, 2),
          end: new Date(year + 1, 2, 1, 23, 59, 59),
          index: 4,
        }, // 2026/2/2 ~ 2026/3/1
      ];

      const setting = periods.find(
        (period) => date >= period.start && date <= period.end
      );
      return setting && state.bossSetting[setting.index]
        ? state.bossSetting[setting.index]
        : state.bossSetting[1];
    },
  },
  actions: {
    clearGameTime() {
      this.gameCompletionTime = toLocalISO(new Date()).toJSON();
    },
    clearData() {
      this.gameCompletionTime = toLocalISO(new Date()).toJSON();
      Object.assign(this.kvsData.TMM_KISEKI, {
        SPRITE_EXP: {
          9: 0,
          10: 0,
          11: 0,
          12: 0
        },
        LOGIN_LOGS: {
          9: Array.from({ length: issueDateMap[9].length }, () => 0),
          10: Array.from({ length: issueDateMap[10].length }, () => 0),
          11: Array.from({ length: issueDateMap[11].length }, () => 0),
          12: Array.from({ length: issueDateMap[12].length }, () => 0),
          1: Array.from({ length: issueDateMap[1].length }, () => 0),
          2: Array.from({ length: issueDateMap[2].length }, () => 0),
          3: Array.from({ length: issueDateMap[3].length }, () => 0),
        },
        WEEK_GOAL: {
          9: Array.from({ length: Math.ceil(issueDateMap[9].length / 7) }, () => 3),
          10: Array.from({ length: Math.ceil(issueDateMap[10].length / 7) }, () => 3),
          11: Array.from({ length: Math.ceil(issueDateMap[11].length / 7) }, () => 3),
          12: Array.from({ length: Math.ceil(issueDateMap[12].length / 7) }, () => 3),
          1: Array.from({ length: Math.ceil(issueDateMap[1].length / 7) }, () => 3),
          2: Array.from({ length: Math.ceil(issueDateMap[2].length / 7) }, () => 3),
          3: Array.from({ length: Math.ceil(issueDateMap[3].length / 7) }, () => 3),
        },
        FEVER_TIME: 0,
        WAND_LEVEL: {
          9: 1,
          10: 1,
          11: 1,
          12: 1
        }
      });
    },
    initialize() {
      if (this.isReady) return;
      this.isLoading = true;
      this.isError = false;
      this.scenes = [];
    },
    setDebugMode(value = true) {
      this.isDebugMode = value;
    },
    setLoading(value) {
      this.isLoading = value;
    },
    setError(value) {
      this.isError = value;
    },
    addScene(sceneKey) {
      this.scenes.push({
        sceneKey,
        isLoading: false,
      });
    },
    setSceneLoading(sceneKey, value) {
      const scene = this.scenes.find((s) => s.sceneKey === sceneKey);
      if (scene) {
        scene.isLoading = value;
        this.updateAppLoading();
      }
    },
    updateAppLoading() {
      if (this.scenes.some((s) => s.isLoading)) {
        this.isLoading = true;
      } else {
        new Promise((resolve) => setTimeout(resolve, 500)).then(() => {
          this.isLoading = false;
        });
      }
    },
    setIsPrepared(value) {
      this.isPrepared = value;
    },
    updateMonsterRate(id, rate, ftRate) {
      const monsterRate = this.currentSetting.monsterRates.find((m) => m.id === id);
      if (monsterRate) {
        monsterRate.rate = rate;
        monsterRate.ftRate = ftRate;
      }
    },
    setToday(date) {
      const _date = date || toLocalISO(new Date()).toJSON();
      this.today = _date;
    },
    setGameCompletionTime(value) {
      const completionTime = value || toLocalISO(new Date()).toJSON().slice(0, 16);
      this.gameCompletionTime = completionTime;
    },  
    setTodayLoginLog(value) {
      this.kvsData.TMM_KISEKI.LOGIN_LOGS[this.currentIssue][this.currentDayIndex] = value;
      this.setKvsLoginLog();
    },
    toggleAutoMode() {
      this.isAutoMode = !this.isAutoMode;
    },
    setSelectedFeverTime(number) {
      this.kvsData.TMM_KISEKI.FEVER_TIME = Number(number);
      this.setKvsFeverTime();
    },
    setSelectedSpriteExp(value, month) {
      this.kvsData.TMM_KISEKI.SPRITE_EXP[month] = Number(value);
    },
    setWeekGoal(value) {
      this.kvsData.TMM_KISEKI.WEEK_GOAL[this.currentIssue][this.currentWeekIndex] = Number(value);
      this.setKvsWeekGoal();
    },
    setWandLevel(level) {
      this.kvsData.TMM_KISEKI.WAND_LEVEL[this.showCurrentIssue] = Number(level);
    },
    setSpriteExp(value) {
      this.kvsData.TMM_KISEKI.SPRITE_EXP[this.showCurrentIssue] = value;
      this.setKvsSpriteExp();
    },
    updateMonthLoginArray(value) {
      this.kvsData.TMM_KISEKI.LOGIN_LOGS[this.currentIssue] = value;
      this.setKvsLoginLog();
    },
    setOneTurnTime(time) {
      this.currentBossSetting.oneTurnTime = time;
    },
    setBossGameTime(time) {
      this.currentBossSetting.bossGameTime = time;
    },
    setMonOneTurnTime(time) {
      this.currentSetting.monOneTurnTime = time;
    },
    setAttackInterval(time) {
      this.currentSetting.attackInterval = time;
    },
    setMonsterGameTime(time) {
      this.currentSetting.monsterGameTime = time;
    },
    updateLoginLogs() {
      this.userSession.accessHistory.forEach(accessDate => {
        for (const month in issueDateMap) {
          issueDateMap[month].forEach((date, index) => {
            if (accessDate === date) {
              if (this.kvsData.TMM_KISEKI.LOGIN_LOGS[month][index] === 0) {
                this.kvsData.TMM_KISEKI.LOGIN_LOGS[month][index] = 1;
              }
            }
          });
        }
      });
    },

    /**
     * KVS登録
     */
    setKvsSpriteExp() {
      apiCall.setKvsSpriteExp(
        this.userSession,
        this.currentIssue,
        this.kvsData.TMM_KISEKI.SPRITE_EXP[this.showCurrentIssue]
      )
      .then(() => {
        console.log(`${this.showCurrentIssue}月号の設定した精霊経験値`, this.kvsData.TMM_KISEKI.SPRITE_EXP[this.showCurrentIssue]); // 後で削除
      })
      .catch((e) => {
        throw new Error("Error:", e);
      });
    },
    setKvsLoginLog() {
      apiCall.setKvsLoginLog(
        this.userSession,
        this.currentIssue,
        this.kvsData.TMM_KISEKI.LOGIN_LOGS[this.currentIssue]
      )
      .then(() => {
        this.kvsData.TMM_KISEKI.LOGIN_LOGS[this.currentIssue][this.currentDayIndex] = loginLog;
        console.log(`${this.today}の設定したログインログ`, this.kvsData.TMM_KISEKI.LOGIN_LOGS); // 後で削除
      })
      .catch((e) => {
        throw new Error("Error:", e);
      });
    },
    setKvsWeekGoal() {
      apiCall.setKvsWeekGoal(
        this.userSession,
        this.currentIssue,
        this.kvsData.TMM_KISEKI.WEEK_GOAL[this.currentIssue]
      )
      .then(() => {
        console.log(`${this.currentIssue}月号${this.currentWeekIndex}週の設定した目標設定`, this.kvsData.TMM_KISEKI.WEEK_GOAL); // 後で削除
      })
      .catch((e) => {
        throw new Error("Error:", e);
      });
    },
    setKvsFeverTime() {
      apiCall.setKvsFeverTime(
        this.userSession,
        this.currentIssue,
        this.kvsData.TMM_KISEKI.FEVER_TIME
      )
      .then(() => {
        console.log("セットしたフィーバータイム：", this.kvsData.TMM_KISEKI.FEVER_TIME); // 後で削除
      })
      .catch((e) => {
        throw new Error("Error:", e);
      });
    },
    getDateInfo() {
      for (let monthKey in issueDateMap) {
        const daysOfMonth = issueDateMap[monthKey];
        const dayIndex = daysOfMonth.indexOf(this.todayStr);

        if (dayIndex >= 0) {
          this.currentIssue = Number(monthKey);
          this.showCurrentIssue = this.currentIssue;
          this.currentDayIndex = dayIndex;

          this.updateShowCurrentIssue();
          return { month: Number(monthKey), dayIndex: dayIndex };
        }
      }
      return null;
    },
    getWeekInfo() {
      for (let monthKey in issueDateMap) {
        const daysOfMonth = issueDateMap[monthKey];
        const dayIndex = daysOfMonth.indexOf(this.todayStr);

        if (dayIndex >= 0) {
          const weekIndex = Math.floor(dayIndex / 7);
          this.currentWeekIndex = weekIndex;
          return { month: Number(monthKey), week: weekIndex };
        }
      }
      return null;
    },
    updateShowCurrentIssue() {
      console.log("処理前の showCurrentIssue:", this.showCurrentIssue);
      switch (this.currentIssue) {
        case 9:
          this.showCurrentIssue = 9;
          break;

        case 10:
          if (this.kvsData.TMM_KISEKI.SPRITE_EXP[9] < 250000) {
            this.showCurrentIssue = 9;
          } else {
            this.showCurrentIssue = 10;
            this.currentStage = 2;
          }
          break;

        case 11:
          if (this.kvsData.TMM_KISEKI.SPRITE_EXP[9] < 250000) {
            this.showCurrentIssue = 9;
          } else if (this.kvsData.TMM_KISEKI.SPRITE_EXP[10] < 250000) {
            this.showCurrentIssue = 10;
            this.currentStage = 2;
          } else {
            this.showCurrentIssue = 11;
            this.currentStage = 3;
          }
          break;

        case 12:
          if (this.kvsData.TMM_KISEKI.SPRITE_EXP[9] < 250000) {
            this.showCurrentIssue = 9;
          } else if (this.kvsData.TMM_KISEKI.SPRITE_EXP[10] < 250000) {
            this.showCurrentIssue = 10;
            this.currentStage = 2;
          } else if (this.kvsData.TMM_KISEKI.SPRITE_EXP[11] < 250000) {
            this.showCurrentIssue = 11;
            this.currentStage = 3;
          } else {
            this.showCurrentIssue = 12;
            this.currentStage = 4;
          }
          break;

        case 1:
          if (this.kvsData.TMM_KISEKI.SPRITE_EXP[9] < 250000) {
            this.showCurrentIssue = 9;
          } else if (this.kvsData.TMM_KISEKI.SPRITE_EXP[10] < 250000) {
            this.showCurrentIssue = 10;
            this.currentStage = 2;
          } else if (this.kvsData.TMM_KISEKI.SPRITE_EXP[11] < 250000) {
            this.showCurrentIssue = 11;
            this.currentStage = 3;
          } else if (this.kvsData.TMM_KISEKI.SPRITE_EXP[12] < 250000) {
            this.showCurrentIssue = 12;
            this.currentStage = 4;
          } else if (this.kvsData.TMM_KISEKI.SPRITE_EXP[9] >= 250000 && this.kvsData.TMM_KISEKI.SPRITE_EXP[9] < 500000) {
            this.showCurrentIssue = 9;
            this.currentStage = 5;
          } else {
            this.showCurrentIssue = 10;
            this.currentStage = 5;
          }
          break;
    
        case 2:
          if (this.kvsData.TMM_KISEKI.SPRITE_EXP[9] < 250000) {
            this.showCurrentIssue = 9;
          } else if (this.kvsData.TMM_KISEKI.SPRITE_EXP[10] < 250000) {
            this.showCurrentIssue = 10;
            this.currentStage = 2;
          } else if (this.kvsData.TMM_KISEKI.SPRITE_EXP[11] < 250000) {
            this.showCurrentIssue = 11;
            this.currentStage = 3;
          } else if (this.kvsData.TMM_KISEKI.SPRITE_EXP[12] < 250000) {
            this.showCurrentIssue = 12;
            this.currentStage = 4;
          } else if (this.kvsData.TMM_KISEKI.SPRITE_EXP[9] >= 250000 && this.kvsData.TMM_KISEKI.SPRITE_EXP[9] < 500000) {
            this.showCurrentIssue = 9;
            this.currentStage = 5;
          } else if (this.kvsData.TMM_KISEKI.SPRITE_EXP[10] >= 250000 && this.kvsData.TMM_KISEKI.SPRITE_EXP[10] < 500000) {
            this.showCurrentIssue = 10;
            this.currentStage = 5;
          } else if (this.kvsData.TMM_KISEKI.SPRITE_EXP[11] >= 250000 && this.kvsData.TMM_KISEKI.SPRITE_EXP[11] < 500000) {
            this.showCurrentIssue = 11;
            this.currentStage = 6;
          } else {
            this.showCurrentIssue = 12;
            this.currentStage = 6;
          }
          break;

        case 3:
          if (this.kvsData.TMM_KISEKI.SPRITE_EXP[9] < 250000) {
            this.showCurrentIssue = 9;
          } else if (this.kvsData.TMM_KISEKI.SPRITE_EXP[10] < 250000) {
            this.showCurrentIssue = 10;
            this.currentStage = 2;
          } else if (this.kvsData.TMM_KISEKI.SPRITE_EXP[11] < 250000) {
            this.showCurrentIssue = 11;
            this.currentStage = 3;
          } else if (this.kvsData.TMM_KISEKI.SPRITE_EXP[12] < 250000) {
            this.showCurrentIssue = 12;
            this.currentStage = 4;
          } else if (this.kvsData.TMM_KISEKI.SPRITE_EXP[9] >= 250000 && this.kvsData.TMM_KISEKI.SPRITE_EXP[9] < 500000) {
            this.showCurrentIssue = 9;
            this.currentStage = 5;
          } else if (this.kvsData.TMM_KISEKI.SPRITE_EXP[10] >= 250000 && this.kvsData.TMM_KISEKI.SPRITE_EXP[10] < 500000) {
            this.showCurrentIssue = 10;
            this.currentStage = 5;
          } else if (this.kvsData.TMM_KISEKI.SPRITE_EXP[11] >= 250000 && this.kvsData.TMM_KISEKI.SPRITE_EXP[11] < 500000) {
            this.showCurrentIssue = 11;
            this.currentStage = 6;
          } else {
            this.showCurrentIssue = 12;
            this.currentStage = 6;
          }
          break;
      }
      console.log("更新後の showCurrentIssue:", this.showCurrentIssue);
    },

    /**
     * KVS取得
     */
    async getMemberID() {
      const res = await czemiApi.getMemberID();
      this.userSession.memberID = res;
    },
    async getMemberInfo() {
      const res = await apiCall.getMemberInfo(this.userSession);
      this.userSession.lineCode = res.result.memberInformation.productLineCode;
      this.userSession.schoolYearCode =
        res.result.memberInformation.currentSchoolYearCode;
    },
    async getKvsSpriteExp() {
      const res = await apiCall.getKvsSpriteExp(this.userSession, this.showCurrentIssue);
      this.kvsData.TMM_KISEKI.SPRITE_EXP[this.showCurrentIssue] = JSON.parse(res.result.kvsValue) || 0;
      console.log(`${this.currentIssue}月号の取得した精霊経験値`, res.result.kvsValue);
    },
    async getKvsLoginLogs() {
      const res = await apiCall.getKvsLoginLogs(this.userSession, this.currentIssue);
      let parsedValue;
      try {
        parsedValue = JSON.parse(res.result.kvsValue);
      } catch (e) {
        parsedValue = null;
      }
      this.kvsData.TMM_KISEKI.LOGIN_LOGS[this.currentIssue] =
        Array.isArray(parsedValue) ? parsedValue
        : this.kvsData.TMM_KISEKI.LOGIN_LOGS[this.currentIssue];
      console.log("取得したログインログ", res);
    },
    async getKvsWeekGoal() {
      const res = await apiCall.getKvsWeekGoal(this.userSession, this.currentIssue);
      let parsedValue;
      try {
        parsedValue = JSON.parse(res.result.kvsValue);
      } catch (e) {
        parsedValue = null;
      }
      this.kvsData.TMM_KISEKI.WEEK_GOAL[this.currentIssue] =
      Array.isArray(parsedValue) ? parsedValue
        : this.kvsData.TMM_KISEKI.WEEK_GOAL[this.currentIssue];
      console.log("取得した目標設定：", res);
    },
    async getKvsFeverTime() {
      const res = await apiCall.getKvsFeverTime(this.userSession, this.currentIssue);
      this.kvsData.TMM_KISEKI.FEVER_TIME = JSON.parse(res.result.kvsValue) || 0;
      console.log("取得したフィーバータイム：", res.result.kvsValue);
    },
    async getDailyApproachNumber(today) {
      const res = await apiCall.getDailyApproachNumber(this.userSession, 1, today);
      this.userSession.dailyApproachNumber =
        res.result.learningHistoryInfo.dailyApproachUnitInfo;
      console.log("取得した日時取り組み数：", res);
    },
    async getAccessHistory(today) {
      const res = await apiCall.getAccessHistory(this.userSession, 206, today);
      this.userSession.accessHistory = res.result.accessHistoryList;
      console.log("取得したアクセス履歴：", res);
    },

    /**
     * KVS削除
     */
    deleteKvsSpriteExp() {
      const res = apiCall.deleteKvsSpriteExp(this.userSession, this.showCurrentIssue);
      console.log("削除した精霊経験値：", res);
    },
    deleteKvsLoginLogs() {
      const res = apiCall.deleteKvsLoginLogs(this.userSession, this.currentIssue);
      console.log("削除したログインログ：", res);
    },
    deleteKvsWeekGoal() {
      const res = apiCall.deleteKvsWeekGoal(this.userSession, this.currentIssue);
      console.log("削除した目標設定：", res);
    },
    deleteKvsFeverTime() {
      const res = apiCall.deleteKvsFeverTime(this.userSession, this.currentIssue);
      console.log("削除したフィーバータイム：", res);
    },
    setSpriteDataPattern(data) {
      if (!data) return;
      this.clearData();
      const dataPattern = data.split("-");
      const key = Number(dataPattern[0]);
      const level = Number(dataPattern[1]);
      const KeyMap = {
        1: 9,
        2: 10,
        3: 11,
        4: 12,
        5: 9,
        6: 10,
        7: 11,
        8: 12
      }
      const issueMap = {
        1: 9,
        2: 10,
        3: 11,
        4: 12,
        5: 1,
        6: 1,
        7: 2,
        8: 2
      }
      const issue = issueMap[key];
      const midPoint = Math.floor(issueDateMap[issue].length / 2);
      const randomIndex = midPoint + Math.floor(Math.random() * (issueDateMap[issue].length - midPoint));
      const today = issueDateMap[issue][randomIndex];
      this.today = toLocalISO(new Date(today)).toJSON();
      const showIssue = KeyMap[key];
      this.kvsData.TMM_KISEKI.LOGIN_LOGS[issue] = this.kvsData.TMM_KISEKI.LOGIN_LOGS[issue].map(() => 5);

      console.log("変更した精霊データパターン", "key:", key, "level:", level, "showIssue:", showIssue, "exp:", this.kvsData.TMM_KISEKI.SPRITE_EXP);
      if (showIssue === undefined) return;
      if(key === 1) {
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue] = spriteExp[level - 1] + 1
      } else if(key === 2) {
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue - 1] = spriteExp[3] + 1
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue] = spriteExp[level - 1] + 1
      } else if(key === 3) {
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue - 2] = spriteExp[3] + 1
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue - 1] = spriteExp[3] + 1
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue] = spriteExp[level - 1] + 1
      } else if(key === 4) {
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue - 3] = spriteExp[3] + 1
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue - 2] = spriteExp[3] + 1
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue - 1] = spriteExp[3] + 1
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue] = spriteExp[level - 1] + 1
      } else if(key === 5) {
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue + 3] = spriteExp[3] + 1
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue + 2] = spriteExp[3] + 1
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue + 1] = spriteExp[3] + 1
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue] = spriteExp[level - 1] + 1
      } else if(key === 6) {
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue + 3] = spriteExp[3] + 1
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue + 2] = spriteExp[3] + 1
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue - 1] = spriteExp[4] + 1
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue] = spriteExp[level - 1] + 1          
      } else if(key === 7) {
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue + 1] = spriteExp[3] + 1
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue - 2] = spriteExp[4] + 1
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue - 1] = spriteExp[4] + 1
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue] = spriteExp[level - 1] + 1
      } else if(key === 8) {
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue - 3] = spriteExp[4] + 1
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue - 2] = spriteExp[4] + 1
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue - 1] = spriteExp[4] + 1
        this.kvsData.TMM_KISEKI.SPRITE_EXP[showIssue] = spriteExp[level - 1] + 1    
      }
      console.log("精霊データパターンをセットしました。", "today:", this.today, "exp:", toRaw(this.kvsData.TMM_KISEKI.SPRITE_EXP));
    }
  },
  persist: {
    enabled: true,
    pick: ["isAutoMode", "isFeverTime", "wandLevel", "kvsData", "today", "gameCompletionTime"],
  },
});
