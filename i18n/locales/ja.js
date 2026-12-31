import messages from "../../utils/translations/ja.js";
import messengerLanding from "../../utils/messengers/landing/ja.js";
import wrapped from "./wrapped/ja.json";

export default {
  ...messages,
  messengerLanding,
  ...wrapped,
  trial: {
    title: "WhatsAnalyze Pro を試す",
    info: "このブラウザで無料で使えます。支払いや自動更新はありません。有料プランが優先されます。",
    email: "招待先のメールアドレス",
    code: "使い切りコード",
    start: "無料体験を開始",
    until: "Pro 体験は {date} まで",
    ended: "Pro の無料体験は終了しました。",
    feedback: "感想を送る",
    deadline:
      "{date} まで任意で回答できます。1（まったく）〜5（とても）で評価してください。",
    useful: "Pro は役に立ちましたか？",
    easy: "使いやすかったですか？",
    comment: "改善してほしい点は？（任意）",
    privacy:
      "回答はチームだけが閲覧します。チャットの内容や個人情報は書かないでください。",
    send: "回答を送信",
    thanks: "ご感想ありがとうございます！",
    error:
      "入力内容を確認するか、後でもう一度お試しください。コードには期限があり、一度だけ使えます。",
  },
};
