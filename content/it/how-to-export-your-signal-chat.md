---
title: "Come esportare una chat di Signal"
description: "Salva le conversazioni di Signal da iPhone, Android o computer e apri il file per analizzare una chat."
---

Signal esporta insieme tutte le conversazioni disponibili sul dispositivo. Il file viene salvato senza crittografia. Tieni privato l’originale anche se lo comprimi o escludi i file multimediali: `main.jsonl` può contenere più conversazioni.

## [Su iPhone]{#iphone}

1. In Signal, tocca la foto del profilo e apri **Impostazioni → Chat → Esporta chat**.
2. Conferma con Face ID, Touch ID o il codice del dispositivo.
3. Scegli se includere i file multimediali e seleziona una cartella nell’app **File**, per esempio **Su iPhone**.
4. Al termine, apri la cartella `signal-export-` nell’app **File**.

## [Su Android]{#android}

1. In Signal, tocca la foto del profilo e apri **Impostazioni → Chat → Esporta cronologia chat**.
2. Sblocca il dispositivo e scegli se includere i file multimediali.
3. Scegli una cartella, per esempio **Download**, e consenti a Signal di usarla.
4. Al termine, cerca la cartella `signal-export-` nel gestore dei file.

## [Su computer]{#computer}

In Signal Desktop, apri **Impostazioni → Chat → Esporta cronologia chat**. Scegli se includere i file multimediali e salva l’esportazione in una cartella locale. La cartella contiene le conversazioni disponibili su quel computer.

## [Apri qui l’esportazione]{#open}

- **Solo testo**. Apri `main.jsonl`.
- **Con foto e audio**. Comprimi tutta la cartella `signal-export-`, mantenendo la sottocartella `files/`, e apri lo ZIP.

Scegli una conversazione dall’elenco. La scelta vale soltanto per l’analisi: l’originale contiene ancora le altre chat. Il browser legge il file sul dispositivo. Se scegli l’IA nel cloud, viene inviato un estratto anonimizzato della chat selezionata.

## [Salvare una chat di Signal in PDF]{#pdf}

L’esportazione di Signal è un file di dati con tutte le tue chat. Il PDF contiene solo la conversazione che scegli, quindi è anche il modo migliore per condividere una sola chat.

1. Esporta da Signal, con i file multimediali se il PDF deve mostrare le foto. Poi comprimi tutta la cartella, oppure usa solo `main.jsonl` per il testo.
2. Apri il file nello [strumento PDF](/it/tools/whatsapp-to-pdf/) e scegli la conversazione.
3. Scegli uno stile, poi salva il PDF o stampalo.

L’anteprima con i primi 100 messaggi è gratuita e il PDF completo è un acquisto una tantum. Viene creato nel tuo browser, quindi i tuoi messaggi non vengono caricati. Per un avvocato o un tribunale usa il [PDF come prova in tribunale](/it/tools/court-evidence/): righe numerate, orari esatti e un’impronta della tua esportazione.

## [Cosa puoi fare con la chat]{#next}

Consulta le statistiche, fai una domanda all’IA o crea un [PDF della chat](/it/tools/whatsapp-to-pdf/) per conservare la conversazione separatamente. Con Pro puoi [trascrivere i messaggi vocali](/it/tools/voice-message-transcription/) se hai incluso l’audio. Il modello si scarica al primo utilizzo e la trascrizione avviene nel browser.

## [Se qualcosa non funziona]{#troubleshooting}

- **L’opzione di esportazione non compare**. Aggiorna Signal e controlla di nuovo il menu **Chat**.
- **Il file non si apre**. Seleziona `main.jsonl` o lo ZIP completo. `metadata.json` descrive soltanto l’esportazione.
- **Mancano foto o messaggi**. Signal include i file già scaricati sul dispositivo ed esclude i messaggi scaduti. Apri la chat e attendi il caricamento dei file prima di esportare di nuovo.

Per trasferire le chat su un altro telefono, usa la funzione di trasferimento o di backup di Signal. L’esportazione JSON non si può ripristinare in Signal.
