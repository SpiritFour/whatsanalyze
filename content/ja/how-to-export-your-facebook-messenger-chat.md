---
title: "Facebook Messenger のチャットを書き出す方法"
description: "Facebook Messenger のチャットを書き出し、ブラウザで開いて統計を確認したり、PDF を作成したりする方法を説明します。"
analyzerTitle: "Facebook Messenger チャット分析ツール"
analyzerDescription: "Facebook Messenger の JSON または ZIP の書き出しデータを、ブラウザ内で分析します。チャットの活動を確認し、ボイスメッセージを再生して、会話と文字起こしを PDF で保存できます。"
---

このガイドでは、Facebook Messenger のチャットについて説明します。標準の書き出しは Facebook の アカウントセンター から始まります。その書き出しに含まれない暗号化されたメッセージは、下で説明する Messenger の専用の安全なストレージのダウンロードから取得してください。

## Facebook Messenger のチャットを JSON で書き出す

1. Facebook で [アカウントセンター](https://accountscenter.facebook.com/info_and_permissions/) を開き、**お客様の情報と権限 → 情報をエクスポート** に進みます。アカウントによっては **情報をダウンロード** と表示されます。
2. **Facebook プロフィール** を選び、**デバイスにエクスポート** を選びます。**メッセージ** を選択し、期間を指定して、形式を **JSON** に設定します。

## [書き出したデータを開く]{#open}

書き出しの準備ができたら、ZIP をダウンロードします。[Facebook Messenger 分析ツール](#dropzone-slot)で開き、会話を選んでください。テキストだけを分析する場合は、そのチャットの番号付き JSON ファイル（例：`message_1.json` と `message_2.json`）をまとめて選ぶこともできます。

ダウンロードした ZIP の中で JSON ファイルを探してください。`message_1.html` のようなファイルが見つかった場合は、JSON 形式で書き出し直してください。

[Facebook ヘルプセンター：情報の書き出し手順](https://www.facebook.com/help/212802592074644)

## エンドツーエンド暗号化された Messenger のチャットをダウンロードする

会話や最近のメッセージが見当たらない場合は、パソコンで [Facebook の Messenger](https://www.facebook.com/messages/) を開きます。Messenger で **設定 → プライバシーとセーフティ → エンドツーエンド暗号化されたチャット → メッセージストレージ** に進み、安全なストレージのデータをダウンロードするオプションを探します。利用できるかどうかは、アカウントと安全なストレージの設定によって異なります。求められた場合は、Messenger で安全なストレージの PIN を入力してください。

ダウンロードしたデータは、それぞれ個別に WhatsAnalyze で開いてください。ZIP に含まれるものを含め、読める JSON を開けます。Messenger で形式を選べる場合は、**JSON** を選んでください。

[Messenger ヘルプセンター：暗号化されたチャット履歴のダウンロード手順](https://www.facebook.com/help/messenger-app/677912386869109)

## [Messenger のチャットを PDF で保存する]{#pdf}

Facebook からダウンロードできるのは JSON または HTML ファイルで、PDF ではありません。WhatsAnalyze は、その中の 1 つの会話を、読みやすく、保存や印刷もできる PDF にします。

1. メッセージを JSON で書き出します。エンドツーエンド暗号化されたチャットは別のダウンロードになるため、PDF はそのファイルから作成してください。
2. [チャット PDF ツール](/ja/tools/whatsapp-to-pdf/)でファイルを開き、会話を選びます。
3. デザインを選んで、PDF を保存または印刷します。

最初の 100 件のメッセージのプレビューは無料で、完全版の PDF は一度の購入で利用できます。ブラウザ内で作成されるため、メッセージがアップロードされることはありません。弁護士や裁判所に提出する場合は、行番号、正確なタイムスタンプ、書き出しファイルの指紋が入った[法廷証拠 PDF](/ja/tools/court-evidence/)をご利用ください。

## Messenger の音声を含めて文字起こしする

元の ZIP を、メディアのフォルダと一緒にアップロードしてください。展開した書き出しデータを再度 ZIP にする場合は、ファイル名とフォルダのパスを保持してください。JSON ファイル単体には、添付ファイルの参照とテキストだけが含まれます。音声プレーヤーには音声ファイルが必要です。Messenger は、音声のみの `.mp4` ファイルとして保存する場合があります。

分析ツールで、対応している録音を再生できます。[チャット PDF ツール](/ja/tools/whatsapp-to-pdf/)では、Pro の **ボイスメッセージをテキストに** を使えます。初回の実行時に、約 77 MB の音声認識モデルがダウンロードされ、音声はブラウザ内で処理されます。完了した文字起こしは、HTML プレビューとダウンロードした PDF のボイスメッセージの下に表示されます。チャットを [Wrapped](/ja/wrapped/?messenger=facebook-messenger) で開くこともできます。

[ボイスメッセージの文字起こしガイド](/ja/tools/voice-message-transcription/)
