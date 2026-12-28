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

## [Guardar uma conversa do Messenger em PDF]{#pdf}

A transferência do Facebook contém ficheiros JSON ou HTML, não um PDF. O WhatsAnalyze transforma uma conversa num PDF para ler, guardar e imprimir.

1. Exporta as mensagens em JSON. As conversas encriptadas ponto a ponto vêm numa transferência separada, por isso cria o PDF delas a partir desse ficheiro.
2. Abre o ficheiro na [ferramenta de PDF](/pt/tools/whatsapp-to-pdf/) e escolhe a conversa.
3. Escolhe um estilo e guarda ou imprime o PDF.

A pré-visualização com as primeiras 100 mensagens é grátis e o PDF completo é uma compra única. É criado no teu navegador, por isso as tuas mensagens não são enviadas para nenhum servidor. Para um advogado ou tribunal, usa o [PDF de prova judicial](/pt/tools/court-evidence/): linhas numeradas, horas exatas e uma impressão digital da tua exportação.

## Ouvir e transcrever mensagens de voz

Abre o ZIP com as pastas originais de multimédia. O JSON contém o texto e as referências ao áudio. O analisador reproduz os ficheiros compatíveis, mesmo quando o Messenger guarda uma mensagem de voz num ficheiro `.mp4`.

Na [ferramenta PDF](/pt/tools/whatsapp-to-pdf/), abre **Mensagens de voz como texto**. A transcrição requer Pro e corre no navegador. O primeiro uso descarrega cerca de 77 MB. O texto aparece na pré-visualização HTML e no PDF.
