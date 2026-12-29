export default {
  aiTitle: "{messenger} AI 聊天分析工具",
  upload: "將您的 {messenger} 聊天匯出檔案拖曳到這裡",
  pdfTitle: "將您的 {messenger} 聊天儲存為 PDF",
  faqTitle: "關於 {messenger} 聊天的常見問題",
  guideLink: "詳細的 {messenger} 匯出指南",
  wrappedAbout: "什麼是 {messenger} Wrapped？",
  mediaQuestion: "如何包含照片與語音訊息？",
  mediaAnswer:
    "匯出時請包含媒體。開啟附有原始媒體資料夾的 ZIP，分析器才能找到這些檔案。",
  encryptedNote:
    "如果近期的加密 Messenger 聊天遺失，請使用 Messenger 另外提供的安全儲存空間下載。指南會說明在哪裡找到它。",
  stepTitles: ["開啟匯出設定", "選擇要包含的內容", "開啟您的匯出檔案"],
  steps: {
    signal: [
      "在 Signal 中，開啟「設定」→「聊天」→「匯出聊天記錄」。在 iPhone 上，請找「匯出聊天」。",
      "解鎖匯出內容，並選擇是否包含媒體。Signal 會一次匯出所有符合條件的對話。",
      "開啟 main.jsonl 以查看文字，或將整個資料夾壓縮成 ZIP 以包含語音與照片。匯入後再選擇您的對話。",
    ],
    telegram: [
      "在 Telegram Desktop 中開啟對話。選擇 ⋮ → 匯出聊天記錄。",
      "選擇「機器可讀的 JSON」。如果您想連同聊天一起匯出語音訊息與照片，請在媒體設定中包含它們。",
      "開啟 result.json 以查看文字，或將完整的匯出資料夾連同媒體壓縮，然後開啟該 ZIP。",
    ],
    meta: [
      "在 {messenger} 中開啟「帳號中心」，然後選擇「您的資訊與權限」→「匯出您的資訊」。",
      "選取您的 {messenger} 個人檔案，匯出到您的裝置，並選擇「訊息」。設定日期範圍，然後選擇 JSON，不要選 HTML。",
      "開啟下載的 ZIP 並選擇一個對話。保留該 ZIP 及其資料夾，即可包含照片與音訊。",
    ],
    line: [
      "在 LINE 中開啟聊天，點選左上角的 ≡，然後選擇「設定」。",
      "選擇「匯出聊天記錄」。LINE 會將對話儲存為文字檔。照片和貼圖會以名稱標示在檔案中，但不會包含在內。",
      "儲存 .txt 檔案或傳送給自己，然後在這裡開啟。",
    ],
    kakaotalk: [
      "在 KakaoTalk 中開啟聊天室，點選 ≡，然後點選 ⚙ 設定圖示。",
      "選擇「匯出訊息」。只匯出文字會得到 .txt 檔案；儲存所有訊息則會在 ZIP 中加入照片與影片。",
      "在這裡開啟 .txt 或 ZIP 檔案。KakaoTalk for Mac 會儲存 .csv 檔案，這個也能開啟。",
    ],
  },
};
