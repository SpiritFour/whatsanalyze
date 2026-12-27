export default {
  aiTitle: "AI {messenger} Chat Analyzer",
  upload: "Drop your {messenger} chat export here",
  pdfTitle: "Save your {messenger} chat as a PDF",
  faqTitle: "FAQs about {messenger} chats",
  guideLink: "Detailed {messenger} export guide",
  wrappedAbout: "What is {messenger} Wrapped?",
  mediaQuestion: "How do I include photos and voice messages?",
  mediaAnswer:
    "Include media when you export. Open the ZIP with the original media folders so the analyzer can find the files.",
  encryptedNote:
    "If recent encrypted Messenger chats are missing, use Messenger’s separate secure-storage download. The guide explains where to find it.",
  stepTitles: [
    "Open the export settings",
    "Choose what to include",
    "Open your export",
  ],
  steps: {
    signal: [
      "In Signal, open Settings → Chats → Export chat history. On iPhone, look for Export Chats.",
      "Unlock the export and choose whether to include media. Signal exports all eligible conversations at once.",
      "Open main.jsonl for text, or zip the full folder to include audio and photos. Choose your conversation after importing.",
    ],
    telegram: [
      "Open the conversation in Telegram Desktop. Choose ⋮ → Export chat history.",
      "Select Machine-readable JSON. Include voice messages and photos in the media settings if you want them with the chat.",
      "Open result.json for text, or zip the full export folder with its media and open the ZIP.",
    ],
    meta: [
      "Open Accounts Center in {messenger}, then choose Your information and permissions → Export your information.",
      "Select your {messenger} profile, export to your device, and choose Messages. Set the date range and choose JSON, not HTML.",
      "Open the downloaded ZIP and choose a conversation. Keep the ZIP and its folders to include photos and audio.",
    ],
    line: [
      "Open the chat in LINE and tap ≡ in the top corner, then Settings.",
      "Choose Export chat history. LINE saves the conversation as a text file. Photos and stickers are named in it but not included.",
      "Save the .txt file or send it to yourself, then open it here.",
    ],
    kakaotalk: [
      "Open the chat room in KakaoTalk, tap ≡ and then the ⚙ settings icon.",
      "Choose Export Messages. Text only gives a .txt file; saving all messages adds photos and videos in a ZIP.",
      "Open the .txt or ZIP here. KakaoTalk for Mac saves a .csv file, which opens too.",
    ],
  },
};
