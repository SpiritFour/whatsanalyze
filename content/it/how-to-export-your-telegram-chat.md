---
title: "Come esportare una chat di Telegram"
description: "Scarica i messaggi di Telegram in formato JSON e apri il file per vedere le statistiche o creare un PDF."
analyzerTitle: "Analizzatore delle chat di Telegram"
analyzerDescription: "Analizza una chat esportata da Telegram Desktop in formato JSON. Esplora messaggi, attività, parole ed emoji oppure salva la chat in PDF."
---

L’analizzatore mostra chi scrive di più, quando la chat è più attiva e quali parole ed emoji sono più frequenti. Il file viene letto sul tuo dispositivo.

## Come esportare una chat di Telegram in JSON

1. Apri la conversazione in **Telegram Desktop** e scegli **⋮ → Esporta cronologia chat**.
2. Scegli **JSON leggibile da computer** e includi foto e messaggi vocali se vuoi usarli.

## [Apri l’esportazione]{#open}

Apri **`result.json`** nell’[analizzatore](#dropzone-slot). Per includere i file multimediali, comprimi tutta la cartella di esportazione con le sottocartelle e apri lo ZIP.

Per esportare più chat, usa **Impostazioni → Avanzate → Esporta dati Telegram**. Potrai scegliere la conversazione. Tieni privato il file originale.

[Istruzioni di Telegram per esportare le chat](https://telegram.org/blog/export-and-more)

## Riprodurre e trascrivere i messaggi vocali di Telegram

Seleziona **Messaggi vocali** durante l’esportazione. Comprimi tutta la cartella con `result.json` e le sottocartelle dei media, come `voice_messages/`. Il JSON contiene i riferimenti. Per ascoltare i messaggi nell’analizzatore, lo ZIP deve contenere i file audio, di solito in formato `.ogg`.

Nello [strumento PDF](/it/tools/whatsapp-to-pdf/) apri **Messaggi vocali come testo**. La trascrizione richiede Pro e avviene nel browser. Al primo utilizzo viene scaricato un modello di circa 77 MB. Il testo appare sotto ogni messaggio vocale nell’anteprima e nel PDF scaricato. Rimane disponibile dopo aver ricaricato la stessa scheda. Consulta la [guida alla trascrizione](/it/tools/voice-message-transcription/).

## Salvare una chat di Telegram in PDF

Lo [strumento PDF](/it/tools/whatsapp-to-pdf/) include le foto disponibili. Se hai ottenuto `messages.html`, ripeti l’esportazione in JSON. Per gruppi e canali pubblici, l’esportazione può contenere solo i tuoi messaggi.
