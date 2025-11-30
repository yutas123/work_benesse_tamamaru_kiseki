import { setCookie } from "@/utils/setCookie";
import { getCookie } from "@/utils/getCookie";
import { toLocalISO } from "@/utils/toLocalISO";
import { deepMerge } from "@/utils/deepMerge";

/**
 * 最終アクセス日時をセットする
 */
export function setLastAccess(_year, _month, _date, _value = 1) {
    const cookieName = import.meta.env.VITE_APP_COOKIES_NAME_ACCESS;
    const date = new Date();
    const now = toLocalISO(date).toJSON();
    const nowMonth = _month || now.split("-")[1];
    const nowYear = _year || now.split("-")[0];
    const nowDate = _date || now.split("T")[0].split("-")[2];
    const value = _value || 1;
    // const nowTime = now.split("T")[1];

    let access = getCookie(cookieName);

    const obj = {
        [nowYear]: {
            [nowMonth]: {
                [nowDate]: value,
            },
        },
    };
    // console.log("setLastAccess", access);
    if (!access) {
        access = obj;
    } else {
        access = JSON.parse(access);
        if (!access[nowYear]?.[nowMonth]?.[nowDate]) {
            deepMerge(access, obj);
        }
    }
    setCookie(cookieName, JSON.stringify(access), 365);
    // console.log("set:", access);

    return access;
}
