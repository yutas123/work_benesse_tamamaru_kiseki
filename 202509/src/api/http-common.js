export default class ApiClient {
  constructor(useStaticJSON = false) {
    this.useStaticJSON = useStaticJSON;
  }

  async callIf(url, data) {
    if (this.useStaticJSON) {
      return undefined;
    }

    const requestInit = {
      method: "POST",
      cache: "no-cache",
      headers: {
        "Content-Type": "application/json;charset=UTF-8",
        "X-Api-Version": "1.0",
        "X-Caller-Id": "sp620_HTML"
      },
      mode: "cors",
      credentials: "include",
      body: JSON.stringify(data),
    };

    const response = await fetch(url, requestInit);

    // HTTPステータスコードの判定
    if (!this.isValidHttpStatus(response.status)) {
      return undefined;
    }
    return await response.json();
  }

  isValidHttpStatus(status) {
    return status >= 200 && status < 300;
  }
}
