---
title: "Telegram 채팅을 내보내는 방법"
description: "Telegram 채팅을 내보내고 브라우저에서 열어 통계를 확인하거나 PDF를 만드는 방법을 알아보세요."
analyzerTitle: "Telegram 채팅 분석기"
analyzerDescription: "브라우저에서 Telegram Desktop JSON 내보내기를 분석하세요. 메시지 수, 활동, 단어와 이모지를 확인하거나 사진이 포함된 채팅을 PDF로 저장할 수 있어요."
---

Telegram 채팅 분석기는 Telegram Desktop에서 내보낸 채팅을 읽어요. 누가 가장 많이 쓰는지, 대화가 언제 가장 활발한지, 사람마다 어떤 단어와 이모지를 쓰는지 보여 줘요. 분석기는 내보내기 파일을 여러분의 기기에서 읽어요.

## Telegram 채팅을 JSON으로 내보내는 방법

1. 컴퓨터에서 **Telegram Desktop**을 열고 대화를 여세요. **⋮ → 채팅 내보내기**를 고르세요.
2. **형식**에서 **기계가 읽을 수 있는 JSON**을 고르세요. **미디어**에서는 **음성 메시지**를 선택하세요. 채팅이나 PDF에 사진도 넣고 싶다면 **사진**도 선택하세요. 그다음 채팅을 내보내세요.

## [내보낸 파일 열기]{#open}

**`result.json`**과 **`voice_messages/`** 같은 원래 미디어 하위 폴더를 포함해 내보내기 폴더 전체를 압축하세요. ZIP을 [채팅 분석기](#dropzone-slot)에서 여세요. 텍스트 통계만 필요하다면 `result.json`만 열어도 돼요.

계정 내보내기라면 **설정 → 고급 → Telegram 데이터 내보내기**로 가서, 포함할 채팅을 고르고 같은 JSON 형식을 사용하세요. 내보내기에 대화가 여러 개 있으면 WhatsAnalyze가 열 대화를 물어봐요. 원본 파일에는 다른 대화도 들어 있으니 비공개로 보관하세요.

[채팅 내보내기에 관한 Telegram 안내](https://telegram.org/blog/export-and-more)

## [Telegram 채팅을 PDF로 저장하기]{#pdf}

Telegram Desktop은 채팅을 PDF가 아니라 HTML이나 JSON으로 내보내요. WhatsAnalyze는 JSON 파일로 모든 메시지에 보낸 사람, 날짜, 시간이 표시된 PDF를 만들어요.

1. 채팅을 JSON으로 내보내고 폴더 전체를 압축하세요. PDF에 사진을 넣으려면 사진도 선택하세요.
2. [채팅 PDF 도구](/ko/tools/whatsapp-to-pdf/)에서 파일을 열고 대화를 선택하세요.
3. 디자인을 고른 다음 PDF를 저장하거나 인쇄하세요.

처음 100개 메시지의 미리 보기는 무료이고, 전체 PDF는 한 번만 결제하면 돼요. 브라우저에서 만들어지기 때문에 메시지는 업로드되지 않아요. 변호사나 법원에 제출하려면 줄 번호, 정확한 타임스탬프, 내보내기 파일의 지문이 담긴 [법정 증거 PDF](/ko/tools/court-evidence/)를 사용하세요.

## Telegram 음성 메시지 재생 및 텍스트 변환

포함된 음성 메시지는 분석기의 채팅 창에서 재생할 수 있어요. Telegram Desktop은 보통 `.ogg` 파일로 내보내요. JSON에는 그 파일이 어디에 속하는지 기록되어 있으므로, ZIP에는 오디오 파일 자체가 들어 있어야 해요.

음성 메시지를 텍스트로 바꾸려면 [채팅 PDF 도구](/ko/tools/whatsapp-to-pdf/)를 열고 **음성 메시지를 텍스트로**를 고르세요. 변환은 Pro에서 가능하며 브라우저에서 실행돼요. 처음 실행하면 약 77MB의 음성 인식 모델을 내려받아요. 완성된 텍스트는 HTML 채팅 미리 보기와 내려받은 PDF에서 각 음성 메시지 아래에 나타나요. 새로고침 후에도 같은 탭에서 텍스트를 다시 쓸 수 있어요. 자세한 내용은 [음성 변환 가이드](/ko/tools/voice-message-transcription/)를 참고하세요.

## 내보내기 파일로 할 수 있는 것

- 분석기에서 메시지 수, 시간에 따른 활동, 단어, 이모지를 비교하세요.
- [채팅 PDF 도구](/ko/tools/whatsapp-to-pdf/)를 열어 선택한 대화를 미리 보고 저장하세요.
- [Wrapped](/ko/wrapped/?messenger=telegram)에서 한 해 동안의 대화를 돌아보세요.

기능은 Telegram Desktop에 있어요. `messages.html` 같은 HTML 내보내기는 JSON으로 다시 내보내야 해요. Telegram은 공개 그룹과 채널의 내보내기를 여러분이 보낸 메시지로 제한할 수 있으며, 그 경우 통계도 그 메시지만 집계돼요.
