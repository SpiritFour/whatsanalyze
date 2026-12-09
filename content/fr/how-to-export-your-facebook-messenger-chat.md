---
title: "Comment exporter des discussions Facebook Messenger"
description: "Télécharge tes messages Facebook Messenger au format JSON, puis ouvre ton export pour consulter les statistiques ou créer un PDF."
analyzerTitle: "Analyseur de conversations Facebook Messenger"
analyzerDescription: "Analyse une conversation Facebook Messenger au format JSON ou ZIP. Consulte l’activité, écoute les messages vocaux et enregistre les transcriptions en PDF."
---

Ce guide concerne les discussions Facebook Messenger. L’export habituel se demande dans l’Espace Comptes de Facebook. Si des messages chiffrés manquent, Messenger propose un téléchargement séparé depuis le stockage sécurisé.

## Exporter les discussions Facebook Messenger en JSON

1. Dans Facebook, ouvre l’[Espace Comptes](https://accountscenter.facebook.com/info_and_permissions/) → **Vos informations et autorisations → Exporter vos informations**.
2. Choisis ton **profil Facebook** et l’export sur ton appareil. Sélectionne **Messages**, la période et le format **JSON**.
3. Télécharge le ZIP lorsqu’il est prêt.

## [Ouvre ton export]{#open}

Ouvre le ZIP dans [l’analyseur Facebook Messenger](#dropzone-slot) et choisis une discussion. Pour analyser le texte seul, ouvre ensemble tous les fichiers JSON numérotés de la discussion, comme `message_1.json` et `message_2.json`.

Vérifie que le ZIP contient des fichiers JSON. Si tu vois des fichiers comme `message_1.html`, demande un nouvel export au format JSON.

[Aide Facebook pour exporter tes informations](https://www.facebook.com/help/212802592074644)

## Télécharger les discussions Messenger chiffrées de bout en bout

Si des messages ou des discussions manquent, ouvre [Messenger sur Facebook depuis un ordinateur](https://www.facebook.com/messages/). Dans **Paramètres → Confidentialité et sécurité → Discussions chiffrées de bout en bout → Stockage des messages**, cherche l’option de téléchargement du stockage sécurisé. Si un code est demandé, saisis-le dans Messenger.

Ouvre chaque téléchargement séparément dans WhatsAnalyze. Si Messenger propose un choix de format, sélectionne **JSON**.

[Aide Messenger pour télécharger tes discussions chiffrées](https://www.facebook.com/help/messenger-app/677912386869109)

## Écouter et transcrire les messages vocaux

Ouvre le ZIP avec les dossiers de médias d’origine. Le fichier JSON contient le texte et les références aux fichiers audio. L’analyseur lit les fichiers compatibles, y compris les messages vocaux enregistrés en `.mp4`.

Dans [l’outil PDF](/fr/tools/whatsapp-to-pdf/), ouvre **Messages vocaux en texte**. La transcription requiert Pro et se fait dans ton navigateur. Le premier lancement télécharge environ 77 Mo. Le texte apparaît dans l’aperçu HTML et dans le PDF.
