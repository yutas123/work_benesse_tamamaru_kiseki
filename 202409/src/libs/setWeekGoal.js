import { setCookie } from "@/utils/setCookie";
import { getCookie } from "@/utils/getCookie";
import { toLocalISO } from "@/utils/toLocalISO";
/**
 * 毎週の目標をセットする
 */
export function setWeekGoal(goal, _year, _month, _week) {
    const cookieName = import.meta.env.VITE_APP_COOKIES_NAME_ACCESS;
    const date = new Date();
    const now = toLocalISO(date).toJSON();
    const nowMonth = _month || now.split("-")[1];
    const nowYear = _year || now.split("-")[0];
    const nowDate = now.split("T")[0].split("-")[2];
    const nowWeek = _week || Math.ceil(Number(nowDate) / 7);
    // const nowTime = now.split("T")[1];

    let access = getCookie(cookieName);
    access = JSON.parse(access);

    if (!access?.[nowYear]) {
        console.log("create year", access[nowYear]);
        access[nowYear] = {};
    }

    if (!access[nowYear][nowMonth]) {
        console.log("create month", access[nowYear][nowMonth]);
        access[nowYear][nowMonth] = {};
    }

    if (!access[nowYear][nowMonth].goal) {
        console.log("create goal", access[nowYear][nowMonth][nowDate]);
        access[nowYear][nowMonth].goal = {};
    }

    access[nowYear][nowMonth].goal[nowWeek] = goal;

    setCookie(cookieName, JSON.stringify(access), 365);
    console.log(
        "set week goal:",
        `${nowYear}-${nowMonth} ${nowWeek}週目の目標：`,
        goal,
    );
    return access;
}
