---
title: "如何匯出 Telegram 聊天"
description: "了解如何從 Telegram 匯出聊天，並在瀏覽器中開啟檔案、查看統計資料或製作 PDF。"
analyzerTitle: "Telegram 聊天分析工具"
analyzerDescription: "在瀏覽器中分析 Telegram Desktop 的 JSON 匯出檔。查看訊息數量、活躍度、字詞和表情符號，或把聊天連同照片儲存為 PDF。"
---

Telegram 聊天分析工具會讀取從 Telegram Desktop 匯出的聊天。它會顯示誰發言最多、對話在什麼時候最活躍，以及每個人使用的字詞和表情符號。分析工具會在你的裝置上讀取匯出檔。

## 將 Telegram 聊天匯出為 JSON

1. 在電腦上的 **Telegram Desktop** 中開啟對話。選擇 **⋮ → 匯出聊天紀錄**。
2. 在 **格式** 下，選擇 **機器可讀的 JSON**。在 **媒體** 下，勾選 **語音訊息**。如果你也想把 **照片** 放入聊天或 PDF，也請勾選。然後匯出聊天。

## [開啟匯出檔]{#open}

壓縮整個匯出資料夾，包括 **`result.json`** 和原始媒體子資料夾，例如 **`voice_messages/`**。在[聊天分析工具](#dropzone-slot)中開啟 ZIP。若只需要文字統計，可以直接開啟 `result.json`。

若要匯出帳號資料，請選擇 **設定 → 進階 → 匯出 Telegram 資料**，勾選你要的聊天，並使用相同的 JSON 格式。當匯出檔包含多個對話時，WhatsAnalyze 會詢問你要開啟哪一個。請妥善保管原始檔案，因為它仍包含其他對話。

[Telegram 的聊天匯出說明](https://telegram.org/blog/export-and-more)

## [將 Telegram 聊天存成 PDF]{#pdf}

Telegram Desktop 只能將聊天匯出為 HTML 或 JSON，不能匯出為 PDF。WhatsAnalyze 會用 JSON 製作 PDF，每則訊息都有傳送者、日期和時間。

1. 將聊天匯出為 JSON，如果 PDF 要顯示照片，也請選取照片，然後壓縮整個資料夾。
2. 在[聊天 PDF 工具](/zh-hant/tools/whatsapp-to-pdf/)中開啟檔案，並選擇對話。
3. 選擇樣式，然後儲存或列印 PDF。

前 100 則訊息的預覽免費，完整 PDF 只需購買一次。PDF 在你的瀏覽器中製作，訊息不會上傳。若要交給律師或法院，請使用[法庭證據 PDF](/zh-hant/tools/court-evidence/)：包含行號、精確時間戳記和匯出檔的指紋。

## 播放與轉錄 Telegram 語音訊息

在分析工具的聊天視窗中，可以播放匯出檔中包含的語音訊息。Telegram Desktop 通常會把它們匯出為 `.ogg` 檔。JSON 會記錄這些檔案所屬的位置，因此 ZIP 需要包含音訊本身。

若要把語音訊息轉為文字，請開啟[聊天 PDF 工具](/zh-hant/tools/whatsapp-to-pdf/)，並選擇 **語音訊息轉文字**。轉錄需要 Pro 方案，並在你的瀏覽器中執行。第一次執行會下載約 77 MB 的語音辨識模型。完成的逐字稿會顯示在各語音訊息下方，包括 HTML 聊天預覽和下載的 PDF。同一個分頁在重新整理後也能重用它們。詳情請參閱[語音轉錄指南](/zh-hant/tools/voice-message-transcription/)。

## 你可以用匯出檔做什麼

- 在分析工具中比較訊息數量、隨時間的活躍度、字詞和表情符號。
- 開啟[聊天 PDF 工具](/zh-hant/tools/whatsapp-to-pdf/)，預覽並儲存選取的對話。
- 使用 [Wrapped](/zh-hant/wrapped/?messenger=telegram) 回顧你這一年在對話中的點點滴滴。

匯出功能位於 Telegram Desktop 中。`messages.html` 等 HTML 匯出檔需要改以 JSON 格式重新匯出。Telegram 可能會限制公開群組和頻道的匯出內容，只包含你傳送的訊息，因此統計數據也會僅限於這些訊息。
