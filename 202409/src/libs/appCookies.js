import getCookie from "@/utils/getCookie";
import setCookie from "@/utils/setCookie";

const COOKIE_KEY = "todomvc";

/**
 * アイテムのIDを生成する
 */
export function generateId() {
    return Date.now() + Math.random().toString(16).substr(2, 4);
}

/**
 * すべてのアイテムを取得
 */
export function fetch() {
    const result = getCookie(COOKIE_KEY);
    if (result) {
        return JSON.parse(result);
    }
    return [];
}

/**
 * 全てのアイテムを保存
 * @param {*} items アイテムリスト
 */
export function save(items) {
    setCookie(COOKIE_KEY, JSON.stringify(items), 365);
}

/**
 * 全てのアイテムを保存
 * @param {*} items アイテムリスト
 */
export function get(id) {
    return getCookie(id);
}

export function filter(items, visibility = "all") {
    if (visibility === "all") {
        return items;
    } else if (visibility === "active") {
        return items.filter((it) => !it.completed);
    } else if (visibility === "completed") {
        return items.filter((it) => it.completed);
    }
    throw new Error("invalid visibility value");
}
