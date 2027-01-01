import messages from "../../utils/translations/ja.js";
import messengerLanding from "../../utils/messengers/landing/ja.js";
import wrapped from "./wrapped/ja.json";

export default {
  ...messages,
  messengerLanding,
  ...wrapped,
  tester: {
    until: "Pro 体験は {date} まで",
    ended: "Pro の無料体験は終了しました。",
    feedback: "感想を送る",
    deadline:
      "{date} まで任意で回答できます。1（まったく）〜5（とても）で評価してください。",
    useful: "Pro は役に立ちましたか？",
    easy: "使いやすかったですか？",
    realChat: "実際のチャットをアップロードしましたか？",
    whyNoChat: "アップロードしなかった理由は？（任意）",
    wouldPay: "お金を払ってでも使いたいですか？",
    yes: "はい",
    no: "いいえ",
    comment: "改善してほしい点は？（任意）",
    privacy:
      "回答はチームだけが閲覧します。チャットの内容や個人情報は書かないでください。",
    send: "回答を送信",
    thanks: "ご感想ありがとうございます！",
    error: "うまくいきませんでした。後でもう一度お試しください。",
    notTester:
      "このフォームは、当チームがお渡ししたログイン情報で Pro を試している方専用です。お持ちの方は先にログインしてください。",
  },
};
