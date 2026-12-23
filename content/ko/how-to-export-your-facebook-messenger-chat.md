---
title: "Facebook Messenger 채팅을 내보내는 방법"
description: "Facebook Messenger 채팅을 내보내고 브라우저에서 열어 통계를 확인하거나 PDF를 만드는 방법을 알아보세요."
analyzerTitle: "Facebook Messenger 채팅 분석기"
analyzerDescription: "브라우저에서 Facebook Messenger JSON 또는 ZIP 내보내기를 분석하세요. 채팅 활동을 보고, 음성 메시지를 재생하고, 대화와 변환 텍스트를 PDF로 저장할 수 있어요."
---

이 가이드는 Facebook Messenger 채팅을 다뤄요. 표준 내보내기는 Facebook의 계정 센터에서 시작해요. 그 내보내기에서 빠진 종단간 암호화 메시지는 아래의 Messenger 보안 저장소 다운로드를 이용하세요.

## Facebook Messenger 채팅을 JSON으로 내보내기

1. Facebook에서 [계정 센터](https://accountscenter.facebook.com/info_and_permissions/)를 여세요 → **회원님의 정보 및 권한 → 정보 내보내기**. 일부 계정에는 **정보 다운로드**로 표시돼요.
2. **Facebook 프로필**을 고른 뒤 **기기로 내보내기**를 선택하세요. **메시지**를 고르고, 날짜 범위를 정한 다음 형식을 **JSON**으로 설정하세요.

## [내보낸 파일 열기]{#open}

내보내기가 준비되면 ZIP을 내려받으세요. [Facebook Messenger 분석기](#dropzone-slot)에서 열고 대화를 고르세요. 텍스트만 분석하려면 그 채팅의 번호가 붙은 JSON 파일(예: `message_1.json`, `message_2.json`)을 한꺼번에 선택해도 돼요.

내려받은 ZIP에서 JSON 파일을 찾으세요. `message_1.html` 같은 파일만 보인다면 JSON으로 다시 요청하세요.

[Facebook 도움말 센터의 정보 내보내기 안내](https://www.facebook.com/help/212802592074644)

## 종단간 암호화된 Messenger 채팅 내려받기

대화나 최근 메시지가 빠져 있다면 컴퓨터에서 [Facebook의 Messenger](https://www.facebook.com/messages/)를 여세요. Messenger에서 **설정 → 개인정보 보호 및 안전 → 종단간 암호화 채팅 → 메시지 저장소**로 가서 보안 저장소 데이터를 내려받는 옵션을 찾으세요. 계정과 보안 저장소 설정에 따라 옵션이 다를 수 있어요. 요청하면 Messenger에서 보안 저장소 PIN을 입력하세요.

내려받은 파일은 각각 따로 WhatsAnalyze에서 여세요. 읽을 수 있는 JSON(ZIP 안의 JSON 포함)을 열 수 있어요. Messenger가 형식을 고르게 하면 **JSON**을 고르세요.

[Messenger 도움말 센터의 암호화된 채팅 기록 내려받기 안내](https://www.facebook.com/help/messenger-app/677912386869109)

## [Messenger 채팅을 PDF로 저장하기]{#pdf}

Facebook에서 내려받는 것은 PDF가 아니라 JSON 또는 HTML 파일이에요. WhatsAnalyze는 그중 대화 하나를 읽고, 보관하고, 인쇄할 수 있는 PDF로 만들어요.

1. 메시지를 JSON으로 내보내세요. 종단간 암호화된 채팅은 따로 내려받게 되니, 그 파일로 PDF를 만드세요.
2. [채팅 PDF 도구](/ko/tools/whatsapp-to-pdf/)에서 파일을 열고 대화를 선택하세요.
3. 디자인을 고른 다음 PDF를 저장하거나 인쇄하세요.

처음 100개 메시지의 미리 보기는 무료이고, 전체 PDF는 한 번만 결제하면 돼요. 브라우저에서 만들어지기 때문에 메시지는 업로드되지 않아요. 변호사나 법원에 제출하려면 줄 번호, 정확한 타임스탬프, 내보내기 파일의 지문이 담긴 [법정 증거 PDF](/ko/tools/court-evidence/)를 사용하세요.

## Messenger 음성 포함 및 텍스트 변환

미디어 폴더가 들어 있는 원본 ZIP을 올리세요. 압축을 풀었던 내보내기를 다시 압축한다면 파일 이름과 폴더 경로를 그대로 두세요. JSON 파일만 있으면 첨부 파일 참조와 텍스트만 담겨 있어요. 오디오 플레이어에는 오디오 파일이 필요하고, Messenger는 이를 오디오 전용 `.mp4` 파일로 저장하기도 해요.

분석기에서 지원되는 녹음을 재생할 수 있어요. [채팅 PDF 도구](/ko/tools/whatsapp-to-pdf/)에서 Pro로 **음성 메시지를 텍스트로**를 고르세요. 처음 실행하면 약 77MB의 음성 인식 모델을 내려받고, 오디오는 브라우저에서 처리돼요. 완성된 텍스트는 HTML 미리 보기와 내려받은 PDF에서 음성 메시지 아래에 나타나요. 대화를 [Wrapped](/ko/wrapped/?messenger=facebook-messenger)에서 열어 볼 수도 있어요.

[음성 변환 가이드](/ko/tools/voice-message-transcription/)
