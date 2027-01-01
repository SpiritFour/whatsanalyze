import messages from "../../utils/translations/zh-hant.js";
import messengerLanding from "../../utils/messengers/landing/zh-hant.js";
import wrapped from "./wrapped/zh-hant.json";

export default {
  ...messages,
  messengerLanding,
  ...wrapped,
  tester: {
    until: "Pro 試用至 {date}",
    ended: "Pro 試用已結束。",
    feedback: "提供意見",
    deadline: "可於 {date} 前自由填寫。請評分，從 1（完全不）到 5（非常）。",
    useful: "Pro 有幫助嗎？",
    easy: "使用起來容易嗎？",
    realChat: "你有上傳真實的聊天記錄嗎？",
    whyNoChat: "為什麼沒有？（選填）",
    wouldPay: "你願意付費使用嗎？",
    yes: "是",
    no: "否",
    comment: "希望改進什麼？（選填）",
    privacy: "只有團隊能看到回答。請勿填寫聊天訊息或個人資料。",
    send: "送出意見",
    thanks: "謝謝你的意見！",
    error: "操作失敗，請稍後再試。",
    notTester:
      "這份表單供使用我們提供的帳號試用 Pro 的人填寫。如果你有帳號，請先登入。",
  },
};
