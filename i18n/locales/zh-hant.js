import messages from "../../utils/translations/zh-hant.js";
import messengerLanding from "../../utils/messengers/landing/zh-hant.js";
import wrapped from "./wrapped/zh-hant.json";

export default {
  ...messages,
  messengerLanding,
  ...wrapped,
  trial: {
    title: "試用 WhatsAnalyze Pro",
    info: "此瀏覽器可免費試用，無須付款，不會自動續訂。付費方案優先。",
    email: "受邀的電子郵件地址",
    code: "一次性代碼",
    start: "開始免費試用",
    until: "Pro 試用至 {date}",
    ended: "Pro 試用已結束。",
    feedback: "提供意見",
    deadline: "可於 {date} 前自由填寫。請評分，從 1（完全不）到 5（非常）。",
    useful: "Pro 有幫助嗎？",
    easy: "使用起來容易嗎？",
    comment: "希望改進什麼？（選填）",
    privacy: "只有團隊能看到回答。請勿填寫聊天訊息或個人資料。",
    send: "送出意見",
    thanks: "謝謝你的意見！",
    error: "請檢查資料或稍後再試。代碼有期限且只能使用一次。",
  },
};
