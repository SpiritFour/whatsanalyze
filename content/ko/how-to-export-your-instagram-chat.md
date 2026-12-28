---
title: "Instagram DM을 내보내는 방법"
description: "Instagram 채팅을 내보내고 브라우저에서 열어 통계를 확인하거나 PDF를 만드는 방법을 알아보세요."
analyzerTitle: "Instagram DM 분석기"
analyzerDescription: "Accounts Center JSON 또는 ZIP 내보내기에서 Instagram 다이렉트 메시지를 분석하세요. 채팅 활동을 보고, 음성 메시지를 재생하고, 텍스트 변환을 채팅 PDF로 저장할 수 있어요."
---

누가 가장 많이 메시지를 보내는지, Instagram DM이 언제 가장 활발한지, 어떤 단어와 이모지를 가장 많이 쓰는지 확인해 보세요. WhatsAnalyze는 내보내기 파일을 브라우저에서 읽어요.

## Instagram DM을 JSON으로 내보내기

1. Instagram에서 프로필을 열고 **☰**를 탭한 뒤 **계정 센터**를 여세요. [브라우저에서 Instagram 계정 센터 열기](https://accountscenter.instagram.com/info_and_permissions/)도 가능해요.
2. **회원님의 정보 및 권한 → 정보 내보내기**로 가세요. 그다음 **Instagram 프로필**을 고르고 **기기로 내보내기**를 선택하세요. 일부 계정에는 **정보 다운로드**로 표시돼요.
3. **메시지**를 고르고, 날짜 범위를 정한 뒤 형식을 **JSON**으로 설정하세요. Instagram이 내보내기를 준비하면 ZIP을 내려받으세요.

## [내보낸 파일 열기]{#open}

ZIP을 [Instagram 분석기](#dropzone-slot)에서 열고 대화를 고르세요. 텍스트만 분석하려면 그 채팅의 번호가 붙은 JSON 파일(예: `message_1.json`, `message_2.json`)을 한꺼번에 선택하세요.

## [Instagram DM을 PDF로 저장하기]{#pdf}

Instagram에는 PDF 내보내기가 없어요. 내려받는 것은 모든 대화가 담긴 JSON 또는 HTML 파일이에요. WhatsAnalyze는 그중 대화 하나를 읽고, 보관하고, 인쇄할 수 있는 PDF로 만들어요.

1. 위의 설명대로 메시지를 JSON으로 내보내세요. PDF에 사진을 넣으려면 원본 ZIP을 보관하세요.
2. [채팅 PDF 도구](/ko/tools/whatsapp-to-pdf/)에서 파일을 열고 대화를 선택하세요.
3. 디자인을 고른 다음 PDF를 저장하거나 인쇄하세요.

처음 100개 메시지의 미리 보기는 무료이고, 전체 PDF는 한 번만 결제하면 돼요. 브라우저에서 만들어지기 때문에 메시지는 업로드되지 않아요. 변호사나 법원에 제출하려면 줄 번호, 정확한 타임스탬프, 내보내기 파일의 지문이 담긴 [법정 증거 PDF](/ko/tools/court-evidence/)를 사용하세요.

## Instagram 음성 메시지 포함 및 텍스트 변환

분석기가 사진, 동영상, 오디오 파일을 찾을 수 있도록 원본 ZIP을 보관하세요. 압축을 풀었던 내보내기를 다시 압축한다면 원래 경로와 파일 이름을 그대로 두세요. JSON 파일만 있으면 메시지 텍스트와 첨부 파일 참조만 담겨 있어요. 음성 플레이어에는 오디오 파일이 필요해요.

텍스트 변환을 하려면 [채팅 PDF 도구](/ko/tools/whatsapp-to-pdf/)를 열고 Pro로 **음성 메시지를 텍스트로**를 고르세요. 처음 실행하면 약 77MB의 음성 인식 모델을 내려받아요. 브라우저가 오디오를 처리하고, 텍스트는 HTML 미리 보기와 내려받은 PDF에서 각 음성 메시지 아래에 나타나요.

내보내기에 `message_1.html` 같은 파일이 있다면 JSON으로 다시 요청하세요. 분석기는 내려받은 파일에 포함된 메시지와 미디어만 보여 줄 수 있어요.

[음성 변환 가이드](/ko/tools/voice-message-transcription/)
