<script setup>
import { onMounted, ref, computed, watch } from "vue";
import { useAppStore } from "@/stores/useAppStore";
import { getCookie } from "@/utils/getCookie";
import { setWater } from "@/libs/setWater";
import { setWeekGoal } from "@/libs/setWeekGoal";
import { setLastAccess } from "@/libs/setLastAccess";
import { toLocalISO } from "@/utils/toLocalISO";

const appStore = useAppStore();
appStore.setDebugMode();

const modalShowRef = ref(true);
const modalLogShowRef = ref(true);
const modalCookiesShowRef = ref(false);

const today = computed(() => new Date(appStore.today).toISOString().slice(0, 10));
const log = computed(() => sortObjectByKeys(appStore.access));
const date = ref(new Date().toISOString().slice(0, 10));
const access = ref(1);
const cookieName = import.meta.env.VITE_APP_COOKIES_NAME_ACCESS;
const cookie = ref(JSON.parse(getCookie(cookieName)));

onMounted(() => {
    appStore.isDebuging = true;
});

function closeModal(e) {
    if (e.target !== e.currentTarget) return;
    modalShowRef.value = false;
    appStore.isDebuging = false;
}

function handleAddLog() {
    const [year, month, day] = date.value.split("-");
    appStore.setAccess(year, month, day, access.value);
}

function handleContent(number) {
    if (number === 1) {
        modalLogShowRef.value = true;
        modalCookiesShowRef.value = false;
    } else {
        modalLogShowRef.value = false;
        modalCookiesShowRef.value = true;
    }
    // console.log(getCookie(cookieName));
}

function clearCookies() {
    cookie.value = null;
    appStore.clearData();
}

function setToday(value) {
    const today = toLocalISO(new Date(value)).toJSON()
    appStore.setToday(today);
}

function sortObjectByKeys(obj) {
    if (!obj) return {};

    const sortedObj = {};

    const keys = Object.keys(obj).sort();

    for (const key of keys) {
        const value = obj[key];

        if (value && typeof value === 'object' && !Array.isArray(value)) {
            sortedObj[key] = sortObjectByKeys(value);
        } else {
            sortedObj[key] = value;
        }
    }
    return sortedObj;
}
</script>
<template>
    <div class="debug-modal" v-if="modalShowRef" @click="closeModal">
        <div class="debug-modal__container">
            <div class="debug-modal__container__btn">
                <button @click="handleContent(1)" :disabled="modalLogShowRef">debug</button>
                <button @click="handleContent(2)" :disabled="modalCookiesShowRef">cookie</button>
            </div>
            <div class="debug-modal__container__log" v-if="modalLogShowRef">
                <table>
                    <tr>
                        <th>ログ</th>
                    </tr>
                    <tr>
                        <td>
                            今日：
                            <input
                                type="date"
                                @change="setToday($event.target.value)"
                                :value="today"
                            />
                        </td>
                    </tr>
                    <template v-for="year in Object.keys(log)" :key="year">
                        <template
                            v-for="month in Object.keys(log[year])"
                            :key="month"
                        >
                            <template
                                v-for="day in Object.keys(
                                    log[year][month],
                                )"
                                :key="day"
                            >
                                <tr v-if="day !== 'goal'" class="log">
                                    <td class="year">{{ year }}年</td>
                                    <td class="month">{{ month }}月</td>
                                    <td class="day">{{ day }}日</td>
                                    <!-- <td class="water">
                                        水やり：
                                        <input
                                            type="checkbox"
                                            @click="
                                                (event) =>
                                                    setWater(
                                                        year,
                                                        month,
                                                        day,
                                                        event.target.checked,
                                                    )
                                            "
                                            :checked="
                                                log[year][month][
                                                    day
                                                ] === 2
                                            "
                                        />
                                    </td> -->
                                </tr>
                                <!-- <template v-else>
                                    <tr class="goal">
                                        {{
                                            month
                                        }}月の目標
                                    </tr>
                                    <tr
                                        v-for="week in Object.keys(
                                            log[year][month].goal,
                                        )"
                                    >
                                        <td>{{ week }}週目：</td>
                                        <td>
                                            <input
                                                type="number"
                                                @change="
                                                    (event) =>
                                                        setWeekGoal(
                                                            event.target.value,
                                                            year,
                                                            month,
                                                            week,
                                                        )
                                                "
                                                :value="
                                                    log[year][month]
                                                        .goal[week]
                                                "
                                            />
                                        </td>
                                    </tr>
                                </template> -->
                            </template>
                        </template>
                    </template>
                </table>
                <table>
                    <tr>
                        <th>ログ登録<br><small>アクセスのみ：1　+水やり：２</small></th>
                    </tr>
                    <tr>
                        <td>
                            <input type="date" v-model="date" />
                        </td>
                        <td>
                            <input type="number" v-model="access" min="1" max="2"/>
                        </td>
                        <td>
                            <button @click="handleAddLog">
                                登録
                            </button>
                        </td>
                    </tr>
                </table>
            </div>
            <div class="debug-modal__container__log" v-if="modalCookiesShowRef">
                <table>
                    <tr>
                        <th>クッキー</th>
                    </tr>
                    <tr>
                        <td>
                            <pre>
                                {{ cookie }}
                            </pre>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <button @click="clearCookies">clear</button>
                        </td>
                    </tr>
                </table>
            </div>
            <button @click="closeModal">とじる</button>
        </div>
    </div>
</template>

<style scoped>
.debug-modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1100;
    color: #333;
}
.debug-modal__container {
    background-color: white;
    padding: 20px;
    border-radius: 10px;
    max-width: 731px;
    max-height: 480px;
    width: calc(731 / 1280 * 100%);
    height: calc(480 / 720 * 100%);
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    flex-wrap: wrap;
    align-content: space-between;
}
.debug-modal__container__btn{
    width: 100%;
    display: flex;
    justify-content: space-between;
    gap: 0.5em;
}
.debug-modal__container table {
    width: 50%;
    border-collapse: collapse;
}
.debug-modal__container pre {
    width: 100%;
    white-space: pre-wrap;
}

.debug-modal__container button {
    min-width: 50px;
    width: 100%;
    height: 25px;
}
.debug-modal__container table tr {
    display: flex;
    justify-content: flex-start;
    flex-direction: row;
    align-items: center;
    gap: 0.5em;
    text-align: left;
}
.debug-modal__container table tr.log {
    display: flex;
    justify-content: flex-start;
    gap: 0.5em;
}
.debug-modal__container table td {
    display: flex;
}
.debug-modal__container table td input {
    margin: unset;
}
.debug-modal__container__log{
    width: 100%;
    height: 80%;
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    align-content: flex-start;
    justify-content: space-between;
    align-items: flex-start;
    overflow: auto;
}
.day {
    display: flex;
    align-content: center;
    justify-content: flex-start;
    gap: 0.5em;
}
</style>
