<script setup>
import { ref, onMounted, computed, reactive } from "vue";
import { useAppStore } from "@/stores/useAppStore";
import { toLocalISO } from "@/utils/toLocalISO";

const appStore = useAppStore();
appStore.setDebugMode();

const modalShowRef = ref(true);
const feverTimeRef = computed(() => appStore.kvsData.TMM_KISEKI.FEVER_TIME);
const today = computed(() => new Date(appStore.today).toISOString().slice(0, 10));
const gameCompletionTime = computed(() => new Date(appStore.gameCompletionTime).toISOString().slice(0, 16));

const isFeverTime = computed(() => appStore.isFeverTime);

const issueDateMap = {
  9: [
    "08/25", "08/26", "08/27", "08/28", "08/29", "08/30", "08/31", "09/01", "09/02", "09/03", "09/04", "09/05", "09/06", "09/07", "09/08", "09/09", "09/10", "09/11", "09/12", "09/13", "09/14", "09/15", "09/16", "09/17", "09/18", "09/19", "09/20", "09/21"
  ],
  10: [
    "09/22", "09/23", "09/24", "09/25", "09/26", "09/27", "09/28", "09/29", "09/30", "10/01", "10/02", "10/03", "10/04", "10/05", "10/06", "10/07", "10/08", "10/09", "10/10", "10/11", "10/12", "10/13", "10/14", "10/15", "10/16", "10/17", "10/18", "10/19"
  ],
  11: [
    "10/20", "10/21", "10/22", "10/23", "10/24", "10/25", "10/26", "10/27", "10/28", "10/29", "10/30", "10/31", "11/01", "11/02", "11/03", "11/04", "11/05", "11/06", "11/07", "11/08", "11/09", "11/10", "11/11", "11/12", "11/13", "11/14", "11/15", "11/16", "11/17", "11/18", "11/19", "11/20", "11/21", "11/22", "11/23"
  ],
  12: [
    "11/24", "11/25", "11/26", "11/27", "11/28", "11/29", "11/30", "12/01", "12/02", "12/03", "12/04", "12/05", "12/06", "12/07", "12/08", "12/09", "12/10", "12/11", "12/12", "12/13", "12/14", "12/15", "12/16", "12/17", "12/18", "12/19", "12/20", "12/21"
  ],
  1: [
    "12/22", "12/23", "12/24", "12/25", "12/26", "12/27", "12/28", "12/29", "12/30", "12/31", "01/01", "01/02", "01/03", "01/04", "01/05", "01/06", "01/07", "01/08", "01/09", "01/10", "01/11", "01/12", "01/13", "01/14", "01/15", "01/16", "01/17", "01/18", "01/19", "01/20", "01/21", "01/22", "01/23", "01/24", "01/25"
  ],
  2: [
    "01/26", "01/27", "01/28", "01/29", "01/30", "01/31", "02/01", "02/02", "02/03", "02/04", "02/05", "02/06", "02/07", "02/08", "02/09", "02/10", "02/11", "02/12", "02/13", "02/14", "02/15", "02/16", "02/17", "02/18", "02/19", "02/20", "02/21", "02/22"
  ],
  3: [
    "02/23", "02/24", "02/25", "02/26", "02/27", "02/28", "02/29", "03/01", "03/02", "03/03", "03/04", "03/05", "03/06", "03/07", "03/08", "03/09", "03/10", "03/11", "03/12", "03/13", "03/14", "03/15", "03/16", "03/17", "03/18", "03/19"
  ]
}
const LOGIN_LOGS = computed(() => appStore.kvsData.TMM_KISEKI.LOGIN_LOGS);

onMounted(() => {
  appStore.isDebuging = true;
  console.log(today.value);
});

function closeModal(e) {
  if (e.target !== e.currentTarget) return;
  modalShowRef.value = false;
  appStore.isDebuging = false;
  console.log(appStore.currentIssue + "月号の" + (Number(appStore.currentDayIndex) + 1) + "日目");
  appStore.setKvsSpriteExp();
  appStore.setKvsFeverTime();
  appStore.setKvsLoginLog();
  // appStore.setKvsWeekGoal();
  console.log("KVSデータ：", appStore.kvsData.TMM_KISEKI);
  console.log("userSession：", appStore.userSession);
}

async function setToday(value) {
  const today = toLocalISO(new Date(value)).toJSON().slice(0, 10);
  appStore.setToday(today);
  console.log("更新された日付：", today);

  await appStore.getDateInfo();
  await appStore.getWeekInfo();

  appStore.getKvsSpriteExp();
}

function setGameCompletionTime(value) {
  const completionTime = toLocalISO(new Date(value)).toJSON().slice(0, 16);
  appStore.setGameCompletionTime(completionTime);
}

function dataClear() {
  appStore.clearData();
}

function gameTimeClear() {
  appStore.clearGameTime();
}

function kvsDataClear() {
  appStore.deleteKvsSpriteExp();
  appStore.deleteKvsLoginLogs();
  appStore.deleteKvsWeekGoal();
  appStore.deleteKvsFeverTime();
}

function updateMonthStatus(month, value) {
  this.LOGIN_LOGS[month] = this.LOGIN_LOGS[month].map(() => Number(value));
}
// フィーバータイムを保存
function setFeverTime(number) {
  appStore.setSelectedFeverTime(number);
  console.log("フィーバータイム：", appStore.isFeverTime);
}

const monsterRates = appStore.currentSetting.monsterRates;

const updateRate = (id, rate, ftRate) => {
  appStore.updateMonsterRate(id, parseFloat(rate), parseFloat(ftRate));
};
</script>

<template>
  <div class="debug-modal" v-if="modalShowRef" @click="closeModal">
    <div class="debug-modal__container">
      <div class="debug-modal__container__setting__detail--common">
        <div class="debug-modal__container__setting__detail--common__wrap">
          <!-- 日付設定 -->
          <div class="debug-modal__container__setting__detail__wrapper">
            日付
            <input
                type="date"
                @change="setToday($event.target.value)"
                :value="today"
            />
          </div>
          <div class="debug-modal__container__setting__detail__wrapper">
            魔物討伐完了した時間
            <input
              type="datetime-local"
              @change="setGameCompletionTime($event.target.value)"
              :value="gameCompletionTime"
            />
          </div>
          <!-- オートモード設定 -->
          <div class="debug-modal__container__setting__detail__wrapper">
            <p>AutoMode：{{ appStore.isAutoMode ? "ON" : "OFF" }}</p>
            <button @click="appStore.toggleAutoMode">
              {{
                appStore.isAutoMode
                  ? "AutoModeをOFFにする"
                  : "AutoModeをONにする"
              }}
            </button>
          </div>
          <!-- フィーバータイム設定 -->
          <div class="debug-modal__container__setting__detail__wrapper">
            <p>FeverTime：{{ isFeverTime ? 'ON' : 'OFF' }}</p>
            <select
              v-model="feverTimeRef"
              @change="setFeverTime($event.target.value)"
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
            </select>
          </div>
        </div>
      </div>
      <div class="debug-modal__container__setting">
        <!-- ログインログ設定 -->
        <div class="debug-modal__container__setting__detail--logs">
          <div v-for="(logs, month) in LOGIN_LOGS" :key="month" :class="`log-item-${month}`">
            <h3>{{ month }}月号</h3>
            <ul>
              <li v-for="(log, index) in logs" :key="index">
                <span>{{ issueDateMap[month][index] }}</span>
                <select v-model="LOGIN_LOGS[month][index]">
                  <option :value="0">0</option>
                  <option :value="1">1</option>
                  <option :value="2">2</option>
                  <option :value="3">3</option>
                  <option :value="4">4</option>
                  <option :value="5">5</option>
                </select>
              </li>
            </ul>
            <div class="flex">
              <!-- 精霊経験値設定 -->
              <div>
                <p>精霊経験値</p>
                <input
                  type="number"
                  min="0"
                  v-model="appStore.kvsData.TMM_KISEKI.SPRITE_EXP[month]"
                >
                </input>
              </div>
              <!-- 杖レベル設定 -->
              <div>
                <p>杖のレベル</p>
                <select v-model="appStore.kvsData.TMM_KISEKI.WAND_LEVEL[month]">
                  <option :value="1">レベル 1</option>
                  <option :value="2">レベル 2</option>
                  <option :value="3">レベル 3</option>
                  <option :value="4">レベル 4</option>
                  <option :value="5">レベル 5</option>
                </select>
              </div>
              <!-- 月号全体ステータス変更 -->
              <div>
                <p>月号全体ステータス変更</p>
                <select @change="updateMonthStatus(month, $event.target.value)">
                  <option :value="0">0</option>
                  <option :value="1">1</option>
                  <option :value="2">2</option>
                  <option :value="3">3</option>
                  <option :value="4">4</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <div class="debug-modal__container__setting__detail--game">
          <div class="debug-modal__container__setting__detail">
            <div>
              <p class="debug-modal__container__setting__detail__title">
                魔物討伐
              </p>

              <div class="debug-modal__container__setting__detail__wrapper">
                  <p>1ターンの時間（秒）</p>
                  <input
                      type="number"
                      @change="appStore.setMonOneTurnTime($event.target.value)"
                      :value="appStore.currentSetting.monOneTurnTime"
                  />
              </div>

              <div class="debug-modal__container__setting__detail__wrapper">
                  <p>攻撃間隔（秒）</p>
                  <input
                      type="number"
                      step="0.5"
                      @change="appStore.setAttackInterval($event.target.value)"
                      :value="appStore.currentSetting.attackInterval"
                  />
              </div>

              <div class="debug-modal__container__setting__detail__wrapper">
                  <p>ゲームの時間（秒）</p>
                  <input
                      type="number"
                      @change="appStore.setMonsterGameTime($event.target.value)"
                      :value="appStore.currentSetting.monsterGameTime"
                  />
              </div>

              <div>
                <p>出現率</p>
                <div class="monster-rate">
                  <div
                    v-for="monsterRate in monsterRates"
                    :key="monsterRate.id"
                  >
                    <p>魔物 {{ monsterRate.id }}</p>
                    <div class="monster-rate__detail">
                      <p>
                        <small>出現率（%）</small>
                        <input
                        type="number"
                        :value="monsterRate.rate"
                        @input="updateRate(monsterRate.id, $event.target.value, monsterRate.ftRate)"
                        />
                      </p>
                      <p>
                        <small>FT出現率（%）</small>
                        <input
                        type="number"
                        :value="monsterRate.ftRate"
                        @input="updateRate(monsterRate.id, monsterRate.rate, $event.target.value)"
                        />
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="debug-modal__container__setting__detail">
            <div>
              <div>
                <p class="debug-modal__container__setting__detail__title">
                  Boss戦
                </p>
                <div class="boss-container">
                  <div>
                    <p><small>１ターンの時間（秒）</small></p>
                    <input
                      type="number"
                      @change="appStore.setOneTurnTime($event.target.value)"
                      :value="appStore.currentBossSetting.oneTurnTime"
                    />
                  </div>
                  <div>
                    <p><small>ゲームの時間（秒）</small></p>
                    <input
                      type="number"
                      @change="appStore.setBossGameTime($event.target.value)"
                      :value="appStore.currentBossSetting.bossGameTime"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="debug-modal__container__setting__detail--live2d">
          <div class="debug-modal__container__setting__detail">
            <div>
              <p class="debug-modal__container__setting__detail__title">
                キャラクターデータパータン
              </p>
              <div class="debug-modal__container__setting__detail__wrapper">
                <select
                  @change="appStore.setSpriteDataPattern($event.target.value)"
                >
                  <option :value="0"></option>
                  <option :value="'1-1'">9月号Lv1</option>
                  <option :value="'1-2'">9月号Lv2</option>
                  <option :value="'1-3'">9月号Lv3</option>
                  <option :value="'1-4'">9月号Lv4</option>
                  <option :value="'5-5'">9月号Lv5</option>
                  <option :value="'2-1'">10月号Lv1</option>
                  <option :value="'2-2'">10月号Lv2</option>
                  <option :value="'2-3'">10月号Lv3</option>
                  <option :value="'2-4'">10月号Lv4</option>
                  <option :value="'6-5'">10月号Lv5</option>
                  <option :value="'3-1'">11月号Lv1</option>
                  <option :value="'3-2'">11月号Lv2</option>
                  <option :value="'3-3'">11月号Lv3</option>
                  <option :value="'3-4'">11月号Lv4</option>
                  <option :value="'7-5'">11月号Lv5</option>
                  <option :value="'4-1'">12月号Lv1</option>
                  <option :value="'4-2'">12月号Lv2</option>
                  <option :value="'4-3'">12月号Lv3</option>
                  <option :value="'4-4'">12月号Lv4</option>
                  <option :value="'8-5'">12月号Lv5</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="setting_button">
        <button @click="closeModal" class="close-button">決定</button>
        <button @click="dataClear" class="clear-button">クリア</button>
        <button @click="gameTimeClear" class="clear-button">ゲーム完了した時間クリア</button>
        <button @click="kvsDataClear" class="clear-button">KVS削除</button>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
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
  &__container {
    background-color: white;
    padding: 20px;
    border-radius: 10px;
    max-width: 730px;
    max-height: 480px;
    // width: calc(731 / 1280 * 100%);
    height: calc(480 / 720 * 100%);
    overflow-y: scroll;
    &__btn {
      width: 100%;
      display: flex;
      justify-content: space-between;
      gap: 0.5em;
    }
    button {
      min-width: 50px;
      height: 25px;
    }
    &__setting {
      width: 100%;
      max-height: 400px;
      overflow-y: scroll;
      div {
        margin-bottom: 10px;
      }
      &__detail {
        width: 45%;
        height: 80%;
        &--common {
          width: 100%;
          &__wrap{
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
        }
        &--logs{
          display: flex;
          flex-direction: column;
          h3 {
            text-align: center;
          }
          ul {
            padding: 0;
            display: flex;
            flex-wrap: wrap;
          }
          li {
            list-style: none;
            margin-right: 23px;
            span {
              margin: 0 5px;
            }
          }
          .flex {
            display: flex;
            gap: 15px;
            margin: 0;
            div {
              display: flex;
              gap: 10px;
              margin: 0;
            }
          }
        }
        &--game {
          display: flex;
          justify-content: space-between;
        }
        &--live2d {
          div {
            width: 100%;
          }
        }
        &__title {
          font-weight: bold;
          border-bottom: solid 2px;
          margin-bottom: 20px;
          text-align: center;
        }
        &__wrapper {
          display: flex;
          flex-direction: column;
        }
      }
    }
  }
}
.day {
  display: flex;
  align-content: center;
  justify-content: flex-start;
  gap: 0.5em;
}
p {
  margin: 0;
}
.monster-rate {
  padding: 10px;
  border: solid 1px;
  &__detail {
    display: flex;
    flex-direction: column;
    p {
      display: flex;
      justify-content: space-between;
    }
  }
}
.setting_button {
  display: flex;
  button {
    width: 50%;
  }
}

.log-item-9 {
  order: 1;
}
.log-item-10 {
  order: 2;
}
.log-item-11 {
  order: 3;
}
.log-item-12 {
  order: 4;
}
.log-item-1 {
  order: 5;
}
.log-item-2 {
  order: 6;
}
.log-item-3 {
  order: 7;
}
</style>
