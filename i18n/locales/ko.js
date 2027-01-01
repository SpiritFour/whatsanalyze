import messages from "../../utils/translations/ko.js";
import messengerLanding from "../../utils/messengers/landing/ko.js";
import wrapped from "./wrapped/ko.json";

export default {
  ...messages,
  messengerLanding,
  ...wrapped,
  tester: {
    until: "Pro 체험 종료일 {date}",
    ended: "Pro 체험이 종료되었습니다.",
    feedback: "의견 남기기",
    deadline:
      "{date}까지 선택 사항입니다. 1점(전혀 아님)부터 5점(매우)까지 평가해 주세요.",
    useful: "Pro가 유용했나요?",
    easy: "사용하기 쉬웠나요?",
    realChat: "실제 채팅을 업로드했나요?",
    whyNoChat: "업로드하지 않은 이유는? (선택)",
    wouldPay: "돈을 내고 사용할 의향이 있나요?",
    yes: "예",
    no: "아니요",
    comment: "무엇을 바꾸고 싶나요? (선택)",
    privacy:
      "답변은 팀만 볼 수 있습니다. 채팅 메시지나 개인 정보는 적지 마세요.",
    send: "의견 보내기",
    thanks: "의견 감사합니다!",
    error: "문제가 발생했습니다. 나중에 다시 시도해 주세요.",
    notTester:
      "이 양식은 저희가 드린 로그인 정보로 Pro를 체험하는 분들을 위한 것입니다. 로그인 정보가 있다면 먼저 로그인해 주세요.",
  },
};
