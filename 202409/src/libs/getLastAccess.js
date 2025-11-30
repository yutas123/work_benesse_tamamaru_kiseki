import { getCookie } from "@/utils/getCookie";
/**
 * 最終アクセス日時を取得する
 */
export function getLastAccess() {
    const cookieName = import.meta.env.VITE_APP_COOKIES_NAME_ACCESS;

    let access = getCookie(cookieName);

    if (!access) {
        console.log("get:", access);
        return null;
    } else {
        access = JSON.parse(access);
        console.log("get:", access);
        return access;
    }
}
