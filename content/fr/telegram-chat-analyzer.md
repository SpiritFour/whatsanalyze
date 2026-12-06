---
title: "Analyseur de conversations Telegram"
description: "Analyse une conversation Telegram Desktop depuis un export JSON. Consulte les messages, l’activité, les mots et les émojis, ou crée un PDF."
---

L’analyseur montre qui écrit le plus, quand la discussion est active et quels mots et émojis reviennent le plus souvent. Le fichier est lu sur ton appareil.

## Exporter une conversation Telegram en JSON

1. Ouvre la discussion dans **Telegram Desktop**, puis **⋮ → Exporter l’historique de la discussion**.
2. Choisis **JSON lisible par machine**. Ajoute les photos et messages vocaux si tu souhaites les utiliser dans WhatsAnalyze.
3. Ouvre **`result.json`** dans [l’analyseur](/fr/#dropzone-slot). Pour inclure les médias, compresse le dossier d’exportation complet avec ses sous-dossiers et ouvre le ZIP.

Tu peux exporter plusieurs discussions via **Paramètres → Avancé → Exporter les données Telegram**. Tu pourras choisir une conversation. Garde le fichier d’origine privé.

## Enregistrer un chat Telegram en PDF

[L’outil PDF](/fr/tools/whatsapp-to-pdf/) inclut les photos disponibles. Tu peux aussi [transcrire les messages vocaux](/fr/tools/voice-message-transcription/) si l’audio est dans le ZIP. Si le fichier s’appelle `messages.html`, recommence en choisissant JSON. Dans certains groupes et canaux publics, Telegram peut exporter seulement tes messages.
