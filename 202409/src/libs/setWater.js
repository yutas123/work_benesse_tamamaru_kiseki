import { setCookie } from "@/utils/setCookie";
import { getCookie } from "@/utils/getCookie";
import { toLocalISO } from "@/utils/toLocalISO";
/**
 * 今日の水やりをセットする
 */
export function setWater(_year, _month, _date, _watered = true) {
    console.log("setWater", _year, _month, _date);
    const cookieName = import.meta.env.VITE_APP_COOKIES_NAME_ACCESS;
    const date = new Date();
    const now = toLocalISO(date).toJSON();
    const nowMonth = _month || now.split("-")[1];
    const nowYear = _year || now.split("-")[0];
    const nowDate = _date || now.split("T")[0].split("-")[2];
    // const nowTime = now.split("T")[1];

    let access = getCookie(cookieName);
    access = JSON.parse(access);
    if (!access[nowYear]?.[nowMonth]?.[nowDate]) {
        window.location.reload();
    }

    const watered = _watered ? 2 : 1;
    console.log("watered", watered);
    console.log("access", access);
    console.log("nowMonth", nowMonth);
    console.log("nowDate", nowDate);
    access[nowYear][nowMonth][nowDate] = watered;

    setCookie(cookieName, JSON.stringify(access), 365);
    console.log("set water:", access);
    return access;
}
