---
title: "Como exportar conversas do Facebook Messenger"
description: "Descarrega as tuas mensagens do Facebook Messenger em JSON e abre o ficheiro para ver as estatísticas ou criar um PDF."
analyzerTitle: "Analisador de conversas do Facebook Messenger"
analyzerDescription: "Analisa uma conversa do Facebook Messenger em JSON ou ZIP. Consulta a atividade, ouve mensagens de voz e guarda as transcrições em PDF."
---

Este guia explica como exportar conversas do Facebook Messenger. A exportação habitual começa no Centro de Contas do Facebook. Se faltarem mensagens encriptadas, o Messenger permite descarregá-las separadamente a partir do armazenamento seguro.

## Exportar conversas do Facebook Messenger em JSON

1. No Facebook, abre o [Centro de Contas](https://accountscenter.facebook.com/info_and_permissions/) → **As tuas informações e permissões → Exportar as tuas informações**.
2. Escolhe o teu **perfil do Facebook** e a opção de exportar para o dispositivo. Seleciona **Mensagens**, o intervalo de datas e o formato **JSON**.
3. Descarrega o ZIP quando estiver pronto.

## [Abre a exportação]{#open}

Abre o ZIP no [analisador do Facebook Messenger](#dropzone-slot) e escolhe uma conversa. Para analisar só o texto, podes abrir em conjunto os ficheiros JSON numerados da conversa, como `message_1.json` e `message_2.json`.

Verifica se o ZIP contém ficheiros JSON. Se encontrares ficheiros como `message_1.html`, pede novamente a exportação em JSON.

[Ajuda do Facebook para exportar as tuas informações](https://www.facebook.com/help/212802592074644)

## Descarregar conversas do Messenger encriptadas ponto a ponto

Se faltarem mensagens ou conversas, abre o [Messenger no Facebook num computador](https://www.facebook.com/messages/). Em **Definições → Privacidade e segurança → Conversas encriptadas ponto a ponto → Armazenamento de mensagens**, procura a opção de descarregar os dados do armazenamento seguro. Se te pedirem o PIN, introdu-lo no Messenger.

Abre cada descarga separadamente no WhatsAnalyze. Se o Messenger te der a opção de escolher o formato, seleciona **JSON**.

[Ajuda do Messenger para descarregar conversas encriptadas](https://www.facebook.com/help/messenger-app/677912386869109)

## Ouvir e transcrever mensagens de voz

Abre o ZIP com as pastas originais de multimédia. O JSON contém o texto e as referências ao áudio. O analisador reproduz os ficheiros compatíveis, mesmo quando o Messenger guarda uma mensagem de voz num ficheiro `.mp4`.

Na [ferramenta PDF](/pt/tools/whatsapp-to-pdf/), abre **Mensagens de voz como texto**. A transcrição requer Pro e corre no navegador. O primeiro uso descarrega cerca de 77 MB. O texto aparece na pré-visualização HTML e no PDF.
