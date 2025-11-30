import czemiClient from "./czemiClient";
import { v4 as uuidv4 } from 'uuid';

const apiClient = new czemiClient();

const uuid = uuidv4();

const CZEMI_BASE = "/"
const CZEMI_API = "member/"

const apiCall = {
 async getMemberID() {
    const url = "getMemberID/getId.php";
    if (CZEMI_BASE && CZEMI_API) {
      return await apiClient.callIf(
        CZEMI_BASE + CZEMI_API + url
      );
    }
  }
};

export default apiCall;
