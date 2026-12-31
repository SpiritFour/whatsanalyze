import messages from "../../utils/translations/ko.js";
import messengerLanding from "../../utils/messengers/landing/ko.js";
import wrapped from "./wrapped/ko.json";

export default {
  ...messages,
  messengerLanding,
  ...wrapped,
  trial: {
    title: "WhatsAnalyze Pro 체험",
    info: "이 브라우저에서 무료로 이용하세요. 결제나 갱신 없이 유료 요금제가 우선 적용됩니다.",
    email: "초대받은 이메일 주소",
    code: "일회용 코드",
    start: "무료 체험 시작",
    until: "Pro 체험 종료일 {date}",
    ended: "Pro 체험이 종료되었습니다.",
    feedback: "의견 남기기",
    deadline:
      "{date}까지 선택 사항입니다. 1점(전혀 아님)부터 5점(매우)까지 평가해 주세요.",
    useful: "Pro가 유용했나요?",
    easy: "사용하기 쉬웠나요?",
    comment: "무엇을 바꾸고 싶나요? (선택)",
    privacy:
      "답변은 팀만 볼 수 있습니다. 채팅 메시지나 개인 정보는 적지 마세요.",
    send: "의견 보내기",
    thanks: "의견 감사합니다!",
    error:
      "입력 내용을 확인하거나 나중에 다시 시도하세요. 코드는 유효 기간 내에 한 번만 사용할 수 있습니다.",
  },
};
