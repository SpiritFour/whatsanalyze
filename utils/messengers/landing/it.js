export default {
  aiTitle: "Analisi delle chat di {messenger} con IA",
  upload: "Trascina qui l’esportazione della tua chat {messenger}",
  pdfTitle: "Salva la chat di {messenger} come PDF",
  faqTitle: "Domande frequenti sulle chat di {messenger}",
  guideLink: "Guida completa all’esportazione di {messenger}",
  wrappedAbout: "Che cos’è {messenger} Wrapped?",
  mediaQuestion: "Come includo foto e messaggi vocali?",
  mediaAnswer:
    "Includi i file multimediali durante l’esportazione. Apri lo ZIP con le cartelle originali per permettere all’analizzatore di trovare i file.",
  encryptedNote:
    "Se mancano chat recenti di Messenger con crittografia, scaricale separatamente dall’archiviazione sicura. La guida spiega dove trovare l’opzione.",
  stepTitles: [
    "Apri le impostazioni di esportazione",
    "Scegli cosa includere",
    "Apri l’esportazione",
  ],
  steps: {
    signal: [
      "In Signal, apri Impostazioni → Chat → Esporta cronologia delle chat. Su iPhone, cerca Esporta chat.",
      "Sblocca l’esportazione e scegli se includere i file multimediali. Signal esporta tutte le chat disponibili insieme.",
      "Apri main.jsonl per il testo oppure comprimi l’intera cartella per includere foto e audio. Poi scegli la conversazione.",
    ],
    telegram: [
      "Apri la conversazione in Telegram Desktop. Scegli ⋮ → Esporta cronologia chat.",
      "Scegli JSON leggibile da macchina. Seleziona foto e messaggi vocali se vuoi includerli.",
      "Apri result.json per il testo oppure comprimi in ZIP l’intera cartella di esportazione con i media.",
    ],
    meta: [
      "Apri il Centro gestione account in {messenger}, quindi Le tue informazioni e autorizzazioni → Esporta le tue informazioni.",
      "Seleziona il profilo {messenger}, scegli di esportare sul dispositivo e includi Messaggi. Imposta le date e scegli JSON, non HTML.",
      "Apri lo ZIP scaricato e scegli una conversazione. Conserva lo ZIP e le sue cartelle per includere foto e audio.",
    ],
    line: [
      "Apri la chat in LINE, tocca ≡ in alto e poi Impostazioni.",
      "Scegli Esporta cronologia chat. LINE salva la conversazione in un file di testo. Foto e sticker vengono citati, ma non inclusi.",
      "Salva il file .txt o invialo a te stesso, poi aprilo qui.",
    ],
    kakaotalk: [
      "Apri la chat in KakaoTalk, tocca ≡ e poi l’icona ⚙.",
      "Scegli Esporta messaggi. Solo testo crea un file .txt; salvare tutto aggiunge foto e video in uno ZIP.",
      "Apri il .txt o lo ZIP qui. KakaoTalk per Mac salva un file .csv, che funziona ugualmente.",
    ],
  },
};
