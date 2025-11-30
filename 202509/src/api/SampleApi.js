import ApiClient from "./http-common";
import { v4 as uuid } from "uuid";

const apiClient = new ApiClient();

const TMM_KISEKI_BASE = import.meta.env.VITE_TMM_KISEKI_BASE || "";
console.log("TMM_KISEKI_BASE", TMM_KISEKI_BASE);
const TMM_KISEKI_API = "api";
const kvsKey1 = "TMM_KISEKI";
const appliID = "sp620_HTML";

const apiCall = {
  /**
   * 精霊経験値を登録する
   */
  async setKvsSpriteExp(userSession, currentIssue, number) {
    const method = "common.kvs.set";
    const data = {
      jsonrpc: "2.0",
      method: method,
      id: uuid(),
      params: {
        memberID: userSession.memberID || "",
        appliID: appliID,
        kvsKey1: kvsKey1,
        kvsKey2: "SPRITE_EXP",
        kvsKey3: currentIssue,
        kvsValue: number,
      },
    };
    if (TMM_KISEKI_BASE && TMM_KISEKI_API) {
      return await apiClient.callIf(
        TMM_KISEKI_BASE + TMM_KISEKI_API + "?api=" + method,
        data
      );
    }
  },
  /**
   * ログインログを登録する
   */
  async setKvsLoginLog(userSession, currentIssue, log) {
    const logString = JSON.stringify(log);

    const method = "common.kvs.set";
    const data = {
      jsonrpc: "2.0",
      method: method,
      id: uuid(),
      params: {
        memberID: userSession.memberID || "",
        appliID: appliID,
        kvsKey1: kvsKey1,
        kvsKey2: "LOGIN_LOGS",
        kvsKey3: currentIssue,
        kvsValue: logString,
      },
    };
    if (TMM_KISEKI_BASE && TMM_KISEKI_API) {
      return await apiClient.callIf(
        TMM_KISEKI_BASE + TMM_KISEKI_API + "?api=" + method,
        data
      );
    }
  },

  /**
   * 目標設定を登録する
   */
  async setKvsWeekGoal(userSession, currentIssue, goal) {
    const goalString = JSON.stringify(goal);
    const method = "common.kvs.set";
    const data = {
      jsonrpc: "2.0",
      method: method,
      id: uuid(),
      params: {
        memberID: userSession.memberID || "",
        appliID: appliID,
        kvsKey1: kvsKey1,
        kvsKey2: "WEEK_GOAL",
        kvsKey3: currentIssue,
        kvsValue: goalString,
      },
    };
    if (TMM_KISEKI_BASE && TMM_KISEKI_API) {
      return await apiClient.callIf(
        TMM_KISEKI_BASE + TMM_KISEKI_API + "?api=" + method,
        data
      );
    }
  },

  /**
   * フィーバータイムを登録する
   */
  async setKvsFeverTime(userSession, currentIssue, number) {
    const method = "common.kvs.set";
    const data = {
      jsonrpc: "2.0",
      method: method,
      id: uuid(),
      params: {
        memberID: userSession.memberID || "",
        appliID: appliID,
        kvsKey1: kvsKey1,
        kvsKey2: "FEVER_TIME",
        kvsKey3: currentIssue,
        kvsValue: number,
      },
    };
    if (TMM_KISEKI_BASE && TMM_KISEKI_API) {
      return await apiClient.callIf(
        TMM_KISEKI_BASE + TMM_KISEKI_API + "?api=" + method,
        data
      );
    }
  },

  /**
   * 会員情報(lineCode・schoolYearCode)を取得する
   */
  async getMemberInfo(userSession) {
    const method = "profile.memberInfo.get";
    const data = {
      jsonrpc: "2.0",
      method: method,
      id: uuid(),
      params: {
        memberID: userSession.memberID || "",
        cacheFlag: 0,
      },
    };
    if (TMM_KISEKI_BASE && TMM_KISEKI_API) {
      return await apiClient.callIf(
        TMM_KISEKI_BASE + TMM_KISEKI_API + "?api=" + method,
        data
      );
    }
  },

  /**
   * 精霊経験値を取得する
   */
  async getKvsSpriteExp(userSession, currentIssue) {
    const method = "common.kvs.get";
    const data = {
      jsonrpc: "2.0",
      method: method,
      id: uuid(),
      params: {
        memberID: userSession.memberID || "",
        appliID: appliID,
        kvsKey1: kvsKey1,
        kvsKey2: "SPRITE_EXP",
        kvsKey3: currentIssue,
      },
    };
    if (TMM_KISEKI_BASE && TMM_KISEKI_API) {
      return await apiClient.callIf(
        TMM_KISEKI_BASE + TMM_KISEKI_API + "?api=" + method,
        data
      );
    }
  },

  /**
   * ログインログを取得する
   */
  async getKvsLoginLogs(userSession, currentIssue) {
    const method = "common.kvs.get";
    const data = {
      jsonrpc: "2.0",
      method: method,
      id: uuid(),
      params: {
        memberID: userSession.memberID || "",
        appliID: appliID,
        kvsKey1: kvsKey1,
        kvsKey2: "LOGIN_LOGS",
        kvsKey3: currentIssue,
      },
    };
    if (TMM_KISEKI_BASE && TMM_KISEKI_API) {
      return await apiClient.callIf(
        TMM_KISEKI_BASE + TMM_KISEKI_API + "?api=" + method,
        data
      );
    }
  },

  /**
   * 目標設定を取得する
   */
  async getKvsWeekGoal(userSession, currentIssue) {
    const method = "common.kvs.get";
    const data = {
      jsonrpc: "2.0",
      method: method,
      id: uuid(),
      params: {
        memberID: userSession.memberID || "",
        appliID: appliID,
        kvsKey1: kvsKey1,
        kvsKey2: "WEEK_GOAL",
        kvsKey3: currentIssue,
      },
    };
    if (TMM_KISEKI_BASE && TMM_KISEKI_API) {
      return await apiClient.callIf(
        TMM_KISEKI_BASE + TMM_KISEKI_API + "?api=" + method,
        data
      );
    }
  },

  /**
   * フィーバータイムを取得する
   */
  async getKvsFeverTime(userSession, currentIssue) {
    const method = "common.kvs.get";
    const data = {
      jsonrpc: "2.0",
      method: method,
      id: uuid(),
      params: {
        memberID: userSession.memberID || "",
        appliID: appliID,
        kvsKey1: kvsKey1,
        kvsKey2: "FEVER_TIME",
        kvsKey3: currentIssue,
      },
    };
    if (TMM_KISEKI_BASE && TMM_KISEKI_API) {
      return await apiClient.callIf(
        TMM_KISEKI_BASE + TMM_KISEKI_API + "?api=" + method,
        data
      );
    }
  },

  /**
   * 日時取り組み数を取得する
   */
  async getDailyApproachNumber(userSession, historyAcquDays, referDate) {
    const method = "learningHistory.dailyApproachNumber.get";
    const data = {
      jsonrpc: "2.0",
      method: method,
      id: uuid(),
      params: {
        memberID: userSession.memberID || "",
        line: userSession.lineCode || "",
        referDate: referDate || "",
        historyAcquDays: historyAcquDays || "",
      },
    };
    if (TMM_KISEKI_BASE && TMM_KISEKI_API) {
      return await apiClient.callIf(
        TMM_KISEKI_BASE + TMM_KISEKI_API + "?api=" + method,
        data
      );
    }
  },

  /**
   * アクセス履歴を取得する
   */
  async getAccessHistory(userSession, historyAcquDays, referDate) {
    const method = "profile.accessHistory.get";
    const data = {
      jsonrpc: "2.0",
      method: method,
      id: uuid(),
      params: {
        memberID: userSession.memberID || "",
        line: userSession.lineCode || "",
        schoolYearCode: userSession.schoolYearCode || "",
        historyAcquDays: historyAcquDays || "",
        referDate: referDate || "",
      },
    };
    if (TMM_KISEKI_BASE && TMM_KISEKI_API) {
      return await apiClient.callIf(
        TMM_KISEKI_BASE + TMM_KISEKI_API + "?api=" + method,
        data
      );
    }
  },

  /**
   * 精霊経験値を削除する
   */
  async deleteKvsSpriteExp(userSession, currentIssue) {
    const method = "common.kvs.delete";
    const data = {
      jsonrpc: "2.0",
      method: method,
      id: uuid(),
      params: {
        memberID: userSession.memberID || "",
        appliID: appliID,
        kvsKey1: kvsKey1,
        kvsKey2: "SPRITE_EXP",
        kvsKey3: currentIssue,
      },
    };
    if (TMM_KISEKI_BASE && TMM_KISEKI_API) {
      return await apiClient.callIf(
        TMM_KISEKI_BASE + TMM_KISEKI_API + "?api=" + method,
        data
      );
    }
  },

  /**
   * ログインログを削除する
   */
  async deleteKvsLoginLogs(userSession, currentIssue) {
    const method = "common.kvs.delete";
    const data = {
      jsonrpc: "2.0",
      method: method,
      id: uuid(),
      params: {
        memberID: userSession.memberID || "",
        appliID: appliID,
        kvsKey1: kvsKey1,
        kvsKey2: "LOGIN_LOGS",
        kvsKey3: currentIssue,
      },
    };
    if (TMM_KISEKI_BASE && TMM_KISEKI_API) {
      return await apiClient.callIf(
        TMM_KISEKI_BASE + TMM_KISEKI_API + "?api=" + method,
        data
      );
    }
  },

  /**
   * 目標設定を削除する
   */
  async deleteKvsWeekGoal(userSession, currentIssue) {
    const method = "common.kvs.delete";
    const data = {
      jsonrpc: "2.0",
      method: method,
      id: uuid(),
      params: {
        memberID: userSession.memberID || "",
        appliID: appliID,
        kvsKey1: kvsKey1,
        kvsKey2: "WEEK_GOAL",
        kvsKey3: currentIssue,
      },
    };
    if (TMM_KISEKI_BASE && TMM_KISEKI_API) {
      return await apiClient.callIf(
        TMM_KISEKI_BASE + TMM_KISEKI_API + "?api=" + method,
        data
      );
    }
  },

  /**
   * フィーバータイムを削除する
   */
  async deleteKvsFeverTime(userSession, currentIssue) {
    const method = "common.kvs.delete";
    const data = {
      jsonrpc: "2.0",
      method: method,
      id: uuid(),
      params: {
        memberID: userSession.memberID || "",
        appliID: appliID,
        kvsKey1: kvsKey1,
        kvsKey2: "FEVER_TIME",
        kvsKey3: currentIssue,
      },
    };
    if (TMM_KISEKI_BASE && TMM_KISEKI_API) {
      return await apiClient.callIf(
        TMM_KISEKI_BASE + TMM_KISEKI_API + "?api=" + method,
        data
      );
    }
  },
};

export default apiCall;
