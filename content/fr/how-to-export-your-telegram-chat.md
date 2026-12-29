---
title: "Comment exporter une discussion Telegram"
description: "Télécharge tes messages Telegram au format JSON, puis ouvre ton export pour consulter les statistiques ou créer un PDF."
analyzerTitle: "Analyseur de conversations Telegram"
analyzerDescription: "Analyse une conversation Telegram Desktop depuis un export JSON. Consulte les messages, l’activité, les mots et les émojis, ou crée un PDF."
---

L’analyseur montre qui écrit le plus, quand la discussion est active et quels mots et émojis reviennent le plus souvent. Le fichier est lu sur ton appareil.

## Exporter une conversation Telegram en JSON

1. Ouvre la discussion dans **Telegram Desktop**, puis **⋮ → Exporter l’historique de la discussion**.
2. Choisis **JSON lisible par machine**. Ajoute les photos et messages vocaux si tu souhaites les utiliser dans WhatsAnalyze.

## [Ouvre ton export]{#open}

Ouvre **`result.json`** dans [l’analyseur](#dropzone-slot). Pour inclure les médias, compresse le dossier d’exportation complet avec ses sous-dossiers et ouvre le ZIP.

Tu peux exporter plusieurs discussions via **Paramètres → Avancé → Exporter les données Telegram**. Tu pourras choisir une conversation. Garde le fichier d’origine privé.

[Instructions de Telegram pour exporter les discussions](https://telegram.org/blog/export-and-more)

## Écouter et transcrire les messages vocaux Telegram

Sélectionne **Messages vocaux** lors de l’exportation. Compresse le dossier complet avec `result.json` et ses sous-dossiers, dont `voice_messages/`. Le JSON contient les références. Pour écouter les messages dans l’analyseur, le ZIP doit contenir les fichiers audio, généralement des `.ogg`.

Dans [l’outil PDF](/fr/tools/whatsapp-to-pdf/), ouvre **Messages vocaux en texte**. La transcription nécessite Pro et s’exécute dans ton navigateur. Au premier lancement, le navigateur télécharge un modèle d’environ 77 Mo. Le texte s’affiche sous chaque message vocal dans l’aperçu et dans le PDF téléchargé. Il reste disponible si tu recharges le même onglet. Consulte le [guide de transcription](/fr/tools/voice-message-transcription/).

## [Enregistrer un chat Telegram en PDF]{#pdf}

Telegram Desktop exporte une discussion en HTML ou en JSON, pas en PDF. WhatsAnalyze crée le PDF à partir du JSON, avec l’expéditeur, la date et l’heure de chaque message.

1. Exporte la discussion en JSON, avec les photos si le PDF doit les montrer, puis compresse tout le dossier.
2. Ouvre le fichier dans [l’outil PDF](/fr/tools/whatsapp-to-pdf/) et choisis la conversation.
3. Choisis un style, puis enregistre le PDF ou imprime-le.

L’aperçu avec les 100 premiers messages est gratuit et le PDF complet est un achat unique. Il est créé dans ton navigateur : tes messages ne sont pas envoyés sur un serveur. Pour un avocat ou un tribunal, utilise le [PDF de preuve judiciaire](/fr/tools/court-evidence/) : lignes numérotées, horodatages exacts et empreinte de ton export.

Si le fichier s’appelle `messages.html`, recommence en choisissant JSON. Dans certains groupes et canaux publics, Telegram peut exporter seulement tes messages.
