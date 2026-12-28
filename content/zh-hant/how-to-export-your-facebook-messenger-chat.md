---
title: "如何匯出 Facebook Messenger 聊天"
description: "了解如何從 Facebook Messenger 匯出聊天，並在瀏覽器中開啟檔案、查看統計資料或製作 PDF。"
analyzerTitle: "Facebook Messenger 聊天分析工具"
analyzerDescription: "在瀏覽器中分析 Facebook Messenger 的 JSON 或 ZIP 匯出檔。查看聊天活動、播放語音訊息，並將對話和逐字稿儲存為 PDF。"
---

本指南適用於 Facebook Messenger 的聊天。標準匯出從 Facebook 的帳號中心開始。若有加密訊息未包含在該匯出中，請使用下方 Messenger 另外提供的安全儲存空間下載。

## 將 Facebook Messenger 聊天匯出為 JSON

1. 在 Facebook 中開啟 [帳號中心](https://accountscenter.facebook.com/info_and_permissions/)，前往 **你的資訊和權限 → 匯出你的資訊**。部分帳號會顯示 **下載你的資訊**。
2. 選擇你的 **Facebook 個人檔案**，然後選擇 **匯出到裝置**。勾選 **訊息**，選擇日期範圍，並將格式設為 **JSON**。

## [開啟匯出檔]{#open}

匯出完成後，下載 ZIP 檔。在 [Facebook Messenger 分析工具](#dropzone-slot) 中開啟它，然後選擇一個對話。若只想分析文字，也可以把該聊天的所有編號 JSON 檔一起選取，例如 `message_1.json` 和 `message_2.json`。

在下載的 ZIP 中尋找 JSON 檔。如果看到 `message_1.html` 之類的檔案，請重新以 JSON 格式申請匯出。

[Facebook 說明中心：匯出你的資訊的說明](https://www.facebook.com/help/212802592074644)

## 下載端對端加密的 Messenger 聊天

如果某個對話或最近的訊息不見了，請用電腦開啟 [Facebook 上的 Messenger](https://www.facebook.com/messages/)。在 Messenger 中前往 **設定 → 隱私與安全性 → 端對端加密聊天 → 訊息儲存空間**，尋找下載安全儲存資料的選項。是否可用取決於你的帳號和安全儲存設定。若出現提示，請輸入你在 Messenger 中的安全儲存 PIN。

在 WhatsAnalyze 中分別開啟每一個下載檔。它可以開啟可讀取的 JSON，包括 ZIP 中的 JSON。如果 Messenger 提供格式選項，請選擇 **JSON**。

[Messenger 說明中心：下載加密聊天紀錄的說明](https://www.facebook.com/help/messenger-app/677912386869109)

## [將 Messenger 聊天存成 PDF]{#pdf}

從 Facebook 下載的是 JSON 或 HTML 檔案，不是 PDF。WhatsAnalyze 會把其中一個對話轉成可以閱讀、保存和列印的 PDF。

1. 將訊息匯出為 JSON。端對端加密的聊天需要另外下載，請用該檔案製作 PDF。
2. 在[聊天 PDF 工具](/zh-hant/tools/whatsapp-to-pdf/)中開啟檔案，並選擇對話。
3. 選擇樣式，然後儲存或列印 PDF。

前 100 則訊息的預覽免費，完整 PDF 只需購買一次。PDF 在你的瀏覽器中製作，訊息不會上傳。若要交給律師或法院，請使用[法庭證據 PDF](/zh-hant/tools/court-evidence/)：包含行號、精確時間戳記和匯出檔的指紋。

## 加入並轉錄 Messenger 語音

請上傳包含媒體資料夾的原始 ZIP。如果你重新壓縮了已解壓的匯出檔，請保留檔名和資料夾路徑。單獨的 JSON 檔只包含附件參照和文字。語音播放器需要音訊檔，而 Messenger 有時會把語音儲存為僅含音訊的 `.mp4` 檔。

在分析工具中可以播放支援的錄音。在 [聊天 PDF 工具](/zh-hant/tools/whatsapp-to-pdf/) 中，使用 Pro 方案的 **語音訊息轉文字** 功能。第一次執行時會下載約 77 MB 的語音辨識模型，並在你的瀏覽器中處理音訊。完成的逐字稿會顯示在 HTML 預覽和下載的 PDF 中，位於每則語音訊息下方。你也可以在 [Wrapped](/zh-hant/wrapped/?messenger=facebook-messenger) 中回顧這個對話。

[語音轉錄指南](/zh-hant/tools/voice-message-transcription/)
