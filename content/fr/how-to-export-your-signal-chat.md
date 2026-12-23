---
title: "Comment exporter une conversation Signal"
description: "Enregistre tes conversations Signal sur iPhone, Android ou ordinateur, puis ouvre l’export pour analyser une discussion."
---

Signal exporte en une fois toutes les conversations disponibles sur l’appareil. Le fichier est enregistré en clair. Garde l’original privé, même si tu le compresses ou que tu choisis un export sans médias : `main.jsonl` peut contenir plusieurs conversations.

## [Sur iPhone]{#iphone}

1. Dans Signal, touche ta photo de profil et ouvre **Réglages → Discussions → Exporter les discussions**.
2. Confirme avec Face ID, Touch ID ou le code de l’appareil.
3. Choisis d’inclure ou non les médias, puis sélectionne un dossier dans **Fichiers**, par exemple **Sur mon iPhone**.
4. Une fois l’export terminé, ouvre le dossier `signal-export-` dans **Fichiers**.

## [Sur Android]{#android}

1. Dans Signal, touche ta photo de profil et ouvre **Paramètres → Discussions → Exporter l’historique des discussions**.
2. Déverrouille l’appareil et choisis d’inclure ou non les médias.
3. Choisis un dossier, par exemple **Téléchargements**, et accorde l’accès à Signal.
4. Une fois l’export terminé, retrouve le dossier `signal-export-` dans le gestionnaire de fichiers.

## [Sur ordinateur]{#computer}

Dans Signal Desktop, ouvre **Paramètres → Discussions → Exporter l’historique des discussions**. Choisis d’inclure ou non les médias et enregistre l’export dans un dossier local. Il contient les conversations disponibles sur cet ordinateur.

## [Ouvre l’export ici]{#open}

- **Texte seul**. Ouvre `main.jsonl`.
- **Avec les photos et l’audio**. Compresse tout le dossier `signal-export-`, en conservant le sous-dossier `files/`, puis ouvre le ZIP.

Choisis une conversation dans la liste. Ce choix limite l’analyse. Le fichier d’origine contient toujours les autres conversations. Le navigateur lit l’export sur ton appareil. Si tu choisis l’IA dans le cloud, seul un extrait anonymisé de la conversation sélectionnée est envoyé.

## [Enregistrer une conversation Signal en PDF]{#pdf}

L’export de Signal est un fichier de données qui contient toutes tes conversations. Le PDF ne contient que celle que tu choisis : c’est aussi la meilleure façon de transmettre une seule discussion.

1. Exporte depuis Signal, avec les médias si le PDF doit montrer les photos. Compresse ensuite tout le dossier, ou utilise seulement `main.jsonl` pour le texte.
2. Ouvre le fichier dans [l’outil PDF](/fr/tools/whatsapp-to-pdf/) et choisis la conversation.
3. Choisis un style, puis enregistre le PDF ou imprime-le.

L’aperçu avec les 100 premiers messages est gratuit et le PDF complet est un achat unique. Il est créé dans ton navigateur : tes messages ne sont pas envoyés sur un serveur. Pour un avocat ou un tribunal, utilise le [PDF de preuve judiciaire](/fr/tools/court-evidence/) : lignes numérotées, horodatages exacts et empreinte de ton export.

## [Que faire avec la conversation]{#next}

Consulte les statistiques, pose une question à l’IA ou crée un [PDF de la conversation](/fr/tools/whatsapp-to-pdf/) pour conserver cette discussion séparément. Avec Pro, tu peux [transcrire les messages vocaux](/fr/tools/voice-message-transcription/) à partir de l’audio inclus. Le modèle se télécharge à la première utilisation et la transcription se fait dans le navigateur.

## [En cas de problème]{#troubleshooting}

- **L’option d’export n’apparaît pas**. Mets Signal à jour et retourne dans le menu **Discussions**.
- **Le fichier ne s’ouvre pas**. Sélectionne `main.jsonl` ou le ZIP complet. `metadata.json` décrit uniquement l’export.
- **Des photos ou des messages manquent**. Signal inclut les médias téléchargés sur l’appareil et écarte les messages expirés. Ouvre la discussion et attends le chargement des médias avant de refaire l’export.

Pour transférer tes messages sur un autre téléphone, utilise la fonction de transfert ou de sauvegarde de Signal. Un export JSON ne peut pas être restauré dans Signal.
