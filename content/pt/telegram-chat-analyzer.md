---
title: "Analisador de conversas do Telegram"
description: "Analisa uma conversa do Telegram Desktop a partir de um ficheiro JSON. Consulta mensagens, atividade, palavras e emojis ou guarda um PDF."
---

O analisador mostra quem escreve mais, quando a conversa está ativa e quais são as palavras e os emojis mais usados. O ficheiro é lido no teu dispositivo.

## Exportar uma conversa do Telegram em JSON

1. Abre a conversa no **Telegram Desktop** e escolhe **⋮ → Exportar histórico da conversa**.
2. Seleciona **JSON legível por máquina** e inclui fotografias e mensagens de voz se as quiseres usar.
3. Abre **`result.json`** no [analisador](/pt/#dropzone-slot). Para incluir ficheiros multimédia, comprime toda a pasta de exportação com as subpastas e abre o ZIP.

Para exportar várias conversas, usa **Definições → Avançadas → Exportar dados do Telegram**. Podes escolher uma conversa. Mantém o ficheiro original privado.

## Guardar uma conversa do Telegram em PDF

A [ferramenta de PDF](/pt/tools/whatsapp-to-pdf/) inclui as imagens disponíveis e permite [transcrever mensagens de voz](/pt/tools/voice-message-transcription/) quando o áudio está incluído. Se exportaste `messages.html`, repete a exportação em JSON. Em grupos e canais públicos, a exportação pode incluir apenas as tuas mensagens.
