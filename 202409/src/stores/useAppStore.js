import { defineStore } from "pinia";
import { toLocalISO } from "@/utils/toLocalISO";
import { setLastAccess } from "@/libs/setLastAccess";
import { setWater } from "@/libs/setWater";
import { getLastAccess } from "@/libs/getLastAccess";
import { setWeekGoal as setGoal } from "@/libs/setWeekGoal";
import { setCookie } from "@/utils/setCookie";

export const useAppStore = defineStore("app", {
    state: () => ({
        isLoading: true,
        isError: false,
        isDebugMode: import.meta.env.APP_DEBUG || false,
        isDebuging: false,
        scenes: [],
        today: toLocalISO(new Date()).toJSON(),
        access: {},
        issue: {
            "09": {
                start: "2024-08-26",
                end: "2024-09-22",
            },
            "10": {
                start: "2024-09-23",
                end: "2024-10-20",
            },
            "11": {
                start: "2024-10-21",
                end: "2024-11-24",
            },
        }
    }),
    getters: {
        nowYear() {
            return new Date(this.today).toJSON().split("-")[0];
        },
        nowMonth() {
            return new Date(this.today).toJSON().split("-")[1];
        },
        nowDate() {
            return new Date(this.today).toJSON().split("T")[0].split("-")[2];
        },
        nowFullDate() {
            return new Date(this.today).toJSON().split("T")[0];
        },
        nowWhichWeek() {
            const date = clearTime(new Date(this.nowFullDate));
            let whichIssue = this.showIssue;         
            const start = clearTime(new Date(this.issue[whichIssue].start));
            const diffTime = date.getTime() - start.getTime();
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            return Math.floor((diffDays + 7) / 7);
        },
        isAccessToday() {
            const date = clearTime(new Date(this.nowFullDate));
            // console.log("[isAccessToday]nowFullDate", this.nowFullDate);
            // console.log("[isAccessToday]date", date, clearTime(new Date(this.issue["09"].end)), clearTime(new Date(this.issue["09"].start)));
            if (!this.isIssue09(date) && !this.isIssue10(date) && !this.isIssue11(date)) return true;
            // console.log("isAccessToday", this.access);
            // console.log("isAccessToday", this.nowYear);
            // console.log("isAccessToday", this.nowMonth);
            // console.log("isAccessToday", this.nowDate);
            // console.log("isAccessToday", !!this.access?.[this.nowYear]?.[this.nowMonth]?.[this.nowDate]);
            return !!this.access?.[this.nowYear]?.[this.nowMonth]?.[
                this.nowDate
            ];
        },
        isFirstThisMonth() {
            const date = clearTime(new Date(this.nowFullDate));
            if (this.isIssue09(date)) {
                return !this.hasLoginRecordInRange(this.access, this.issue["09"].start, this.issue["09"].end);
            } else if (this.isIssue10(date)) {
                return !this.hasLoginRecordInRange(this.access, this.issue["10"].start, this.issue["10"].end);
            } else if (this.isIssue11(date)) {
                return !this.hasLoginRecordInRange(this.access, this.issue["11"].start, this.issue["11"].end);
            } else {
                return false;
            }
        },
        thisMonth() {
            const date = clearTime(new Date(this.nowFullDate));
            if(this.isIssue09(date)) {
                return "09";
            } else if(this.isIssue10(date)) {
                return "10";
            } else if(this.isIssue11(date)) {
                return "11";
            } else {
                return this.nowMonth;
            }
        },
        showIssue() {
            const date = clearTime(new Date(this.nowFullDate));
            if(this.isIssue09(date)) {
                return "09";
            } else if(this.isIssue10(date)) {
                return "10";
            } else if(this.isIssue11(date)) {
                return "11";
            } else {
                return "09";
            }
        },
        isActiveMode() {
            const date = clearTime(new Date(this.nowFullDate));
            const activeMode = {
                "09": false,
                "10": false,
                "11": false,
            }
            if(this.isIssue09(date)) {
                activeMode["09"] = true;
            } else if(this.isIssue10(date)) {
                activeMode["10"] = true;
            } else if(this.isIssue11(date)) {
                activeMode["11"] = true;
            }

            return activeMode;
        },
        thisMonthTotalAccess() {
            const date = clearTime(new Date(this.nowFullDate));
            let totalAccess = 0;
            // console.log("[thisMonthTotalAccess]this.isIssue09(date)", date);            
            // console.log("[thisMonthTotalAccess]this.isIssue09(date)", this.isIssue09(date));            

            if (this.isIssue09(date)) {
                totalAccess = this.getIssueTotalAccessByMonth("09");
            } else if (this.isIssue10(date)) {
                totalAccess = this.getIssueTotalAccessByMonth("10");
            } else if (this.isIssue11(date)) {
                totalAccess = this.getIssueTotalAccessByMonth("11");
            } else {
                return 0;
            }
            // console.log("[thisMonthTotalAccess]this.access", this.access);            
            // console.log("[thisMonthTotalAccess]this.today", this.today);
            // console.log("[thisMonthTotalAccess]this.nowYear", this.nowYear);
            // console.log("[thisMonthTotalAccess]this.nowMonth", this.nowMonth);
            // console.log("[thisMonthTotalAccess]this.nowDate", this.nowDate);
            // console.log("[thisMonthTotalAccess]totalAccess", totalAccess);

            return totalAccess;
        },
        keepAccessCount() {
            let count = 0;
            const today = new Date(`${this.nowYear}-${this.nowMonth}-${this.nowDate}`);
            
            const access = this.access?.[this.nowYear]?.[this.nowMonth]?.[this.nowDate];
            if (access) {
                count++;
            }
            
            let currentDate = new Date(today);
        
            while (true) {
                currentDate.setDate(currentDate.getDate() - 1);
                
                const year = currentDate.getFullYear();
                const month = String(currentDate.getMonth() + 1).padStart(2, '0');
                const date = String(currentDate.getDate()).padStart(2, '0');
        
                // console.log("[keepAccessCount]year", year);
                // console.log("[keepAccessCount]month", month);
                // console.log("[keepAccessCount]date", date);

                if (this.access?.[year]?.[month]?.[date]) {
                    count++;
                } else {
                    break;
                }
            }
        
            return count;
        },
        isWaterToady() {
            const isWaterToady =
                this.access?.[this.nowYear]?.[this.nowMonth]?.[this.nowDate] ===
                2;
            // console.log("[appstore]isWaterToady", isWaterToady);
            return isWaterToady;
        },
        thisMonthTotalWater() {
            const date = clearTime(new Date(this.nowFullDate));
            let totalWater = 0;

            if (this.isIssue09(date)) {
                totalWater = this.getIssueTotalWaterByMonth("09");
                // console.log("[thisMonthTotalWater][this.isIssue09(date)]totalWater", totalWater);
            } else if (this.isIssue10(date)) {
                totalWater = this.getIssueTotalWaterByMonth("10");
                // console.log("[thisMonthTotalWater][this.isIssue10(date)]totalWater", totalWater);
            } else if (this.isIssue11(date)) {
                totalWater = this.getIssueTotalWaterByMonth("11");
                // console.log("[thisMonthTotalWater][this.isIssue11(date)]totalWater", totalWater);
            } else {
                return 0;
            }  
            return totalWater;
        },
        thisWeekGoalAccess() {
            const year = this.nowYear;
            const month = this.showIssue;
            // const whichWeek = Math.ceil(Number(nowDate) / 7);
            const whichWeek = this.nowWhichWeek;
            let goal = 0;
            if (this.access?.[year]?.[month]?.goal?.[whichWeek]) {
                goal = this.access[year][month].goal[whichWeek];
            }
            // console.log("[thisWeekGoalAccess]: goal", goal);
            // console.log("[thisWeekGoalAccess]: access", this.access);
            // console.log("[thisWeekGoalAccess]: year", year);
            // console.log("[thisWeekGoalAccess]: month", month);
            // console.log("[thisWeekGoalAccess]: whichWeek", whichWeek);
            // console.log("thisWeekGoalAccess", goal);
            return goal;
        },
        thisWeekTotalAccess() {
            let count = 0;
            const today = clearTime(new Date(this.nowFullDate));
            let day = today.getDay() === 0 ? 7 : today.getDay();

            // console.log("[thisWeekTotalAccess]today", today);
            // console.log("[thisWeekTotalAccess]day", day);

            const startDate = new Date(today);
            startDate.setDate(today.getDate() - day + 1);
            const endDate = new Date(today);
            endDate.setDate(today.getDate() - day + 7);

            // console.log("[thisWeekTotalAccess]countAccessInRange:", "startDate", startDate, "endDate", endDate);
            count = this.countAccessInRange(this.access, startDate, endDate);

            return count;
        },
        lastWeekTotalAccess() {
            let count = 0;
            const today = clearTime(new Date(this.nowFullDate));
            let day = today.getDay() === 0 ? 7 : today.getDay();

            // console.log("[lastWeekTotalAccess]today", today);
            // console.log("[lastWeekTotalAccess]day", day);

            const startDate = new Date(today);
            startDate.setDate(today.getDate() - day - 6);
            const endDate = new Date(today);
            endDate.setDate(today.getDate() - day);

            // console.log("[lastWeekTotalAccess]countAccessInRange:", "startDate", startDate, "endDate", endDate);
            count = this.countAccessInRange(this.access, startDate, endDate);

            return count;
        },
    },
    actions: {
        initialize() {
            if (this.isReady) return;
            this.isLoading = true;
            this.isError = false;
            this.scenes = [];
            this.access = {};
        },
        getIssueTotalAccessByMonth(month) {
            // console.log("[getIssueTotalAccessByMonth]month", month);
            // console.log("[getIssueTotalAccessByMonth]this.issue", this.issue);
            // console.log("[getIssueTotalAccessByMonth]this.issue[month]", this.issue[month]);
            if (!this.issue[month]) {
                return 0;
            }
            let totalAccess = 0;
            for (const year in this.access) {
                for (const m in this.access[year]) {
                    for (const day in this.access[year][m]) {
                        if (day !== 'goal') {
                            const dateStr = `${year}-${m}-${day}`;
                            const currentDate = clearTime(new Date(dateStr));
                            if (currentDate >= clearTime(new Date(this.issue[month].start)) && currentDate <= clearTime(new Date(this.issue[month].end))) {
                                totalAccess++ ;
                            }
                        }
                    }
                }
            }
            // console.log("[getIssueTotalAccessByMonth]this.access", this.access);
            return totalAccess;
        },
        getIssueTotalWaterByMonth(month) {
            if (!this.issue[month]) {
                // console.log("[getIssueTotalWaterByMonth]this.issue[month]", this.issue[month]);
                return 0;
            }
            let totalWater = 0;
    
            for (const year in this.access) {
                for (const m in this.access[year]) {
                    for (const day in this.access[year][m]) {
                        if (day !== 'goal') {
                            const dateStr = `${year}-${m}-${day}`;
                            const currentDate = clearTime(new Date(dateStr));
                            if (currentDate >= clearTime(new Date(this.issue[month].start)) && currentDate <= clearTime(new Date(this.issue[month].end))) {
                                // console.log("[getIssueTotalWaterByMonth]this.access[year][m][day]", this.access[year][m][day]);
                                if (this.access[year][m][day] === 2) {
                                    totalWater++ ;
                                    // console.log("[getIssueTotalWaterByMonth]totalWater", totalWater);
                                }
                                // console.log("[getIssueTotalWaterByMonth]totalWater", totalWater);
                            }
                        }
                    }
                }
            }
            return totalWater;
        },
        isIssue09(date) {
            return date <= clearTime(new Date(this.issue["09"].end)) && date >= clearTime(new Date(this.issue["09"].start)) ? true : false;
        },
        isIssue10(date) {
            return date >= clearTime(new Date(this.issue["10"].start)) && date <= clearTime(new Date(this.issue["10"].end)) ? true : false;
        },
        isIssue11(date) {
            // console.log("[isIssue11]date", date)
            // console.log("[isIssue11]start", clearTime(new Date(this.issue["11"].start)))
            // console.log("[isIssue11]end", clearTime(new Date(this.issue["11"].end)))
            return date >= clearTime(new Date(this.issue["11"].start)) && date <= clearTime(new Date(this.issue["11"].end)) ? true : false;
        },
        clearData() {
            this.initialize();
            this.setToday();
            setCookie(import.meta.env.VITE_APP_COOKIES_NAME_ACCESS, "", 0);
        },
        setDebugMode(value = true) {
            this.isDebugMode = value;
        },
        setToday(date) {
            const _date = date || toLocalISO(new Date()).toJSON();
            if(this.isDebugMode && !this.isDebuging) {
                console.log("[debug]setToday", _date);
                console.log("[debug]this.today", this.today);
                return;
            }
            this.today = _date;
            console.log("[debug]this.isDebugMode", this.isDebugMode);
            console.log("[debug]this.isDebuging", this.isDebuging);
            console.log("setToday", this.today);
        },
        getAccess(){
            this.access = getLastAccess();
        },
        setAccess(year, month, day, access) {
            const nowMonth = month || this.nowMonth;
            const nowYear = year || this.nowYear;
            const nowDate = day || this.nowDate;
            const value = access || 1;
            // console.log("[setAccess]this.today", this.today);
            // console.log("[setAccess]nowMonth", new Date(this.today).toJSON().split("-")[1]);
            // console.log("[setAccess]nowYear", new Date(this.today).toJSON().split("-")[0]);
            // console.log("[setAccess]nowDate", new Date(this.today).toJSON().split("T")[0].split("-")[2]);
            this.access = setLastAccess(nowYear, nowMonth, nowDate, value);
        },
        setWater(year, month, day, water) {
            const nowMonth = month || this.nowMonth;
            const nowYear = year || this.nowYear;
            const nowDate = day || this.nowDate;
            const value = water || true;
            this.access = setWater(nowYear, nowMonth, nowDate, value);
        },
        setWeekGoal(goal) {
            if (!goal) {
                throw new Error("goal is required");
            }
            const nowYear = this.nowYear;
            const nowMonth = this.showIssue;
            const nowWeek = this.nowWhichWeek;
            this.access = setGoal(goal, nowYear, nowMonth, nowWeek);
        },
        getAccessDataByMonth({ year: year, month: month }) {
            const data = this.access?.[year]?.[month] || {};
            const newData = {
                thisMonth: month,
                thisMonthTotalAccess: this.getIssueTotalAccessByMonth(month),
                thisMonthTotalWater: this.getIssueTotalWaterByMonth(month),
            };

            return Object.assign({}, data, newData);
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
        hasLoginRecordInRange(data, startDate, endDate) {
            const start = clearTime(new Date(startDate));
            const end = clearTime(new Date(endDate));
          
            for (const year in data) {
              for (const month in data[year]) {
                for (const day in data[year][month]) {
                  if (day !== 'goal') { 
                    const dateStr = `${year}-${month}-${day}`;
                    const currentDate = clearTime(new Date(dateStr));
                    if (currentDate >= start && currentDate <= end) {
                        // console.log('currentDate', currentDate);
                        // console.log('start', start);
                        // console.log('end', end);
                      return true;
                    }
                  }
                }
              }
            }
            return false;
        },
        countAccessInRange(data, startDate, endDate) {
            const start = clearTime(new Date(startDate));
            const end = clearTime(new Date(endDate));
            let count = 0;
        
            for (const year in data) {
                for (const month in data[year]) {
                    for (const day in data[year][month]) {
                        if (day !== 'goal') {
                            const dateStr = `${year}-${month}-${day}`;
                            const currentDate = clearTime(new Date(dateStr));
                            // console.log('[countAccessInRange:] start:', start);
                            // console.log('[countAccessInRange:] currentDate:', currentDate);
                            // console.log('[countAccessInRange:] end:', end);
                            if (currentDate >= start && currentDate <= end) {
                                count++;
                                // console.log('[countAccessInRange:] count:', count);
                            } else {
                                // console.log('[countAccessInRange:] no count');
                            }
                        }
                    }
                }
            }
            return count;
        }
    },
});

function clearTime(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}