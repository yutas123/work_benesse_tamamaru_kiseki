export default class czemiClient {
    constructor(useStaticJSON = false) {
      // this.baseURL = "https://d2-ut-staging.benesse.ne.jp/";
      this.useStaticJSON = useStaticJSON;
    }
  
    async callIf(url) {
      if (this.useStaticJSON) {
        return undefined;
      }

      const requestInit = {
        method: "POST",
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
  