---
title: "Como exportar uma conversa do Telegram"
description: "Descarrega as tuas mensagens do Telegram em JSON e abre o ficheiro para ver as estatísticas ou criar um PDF."
analyzerTitle: "Analisador de conversas do Telegram"
analyzerDescription: "Analisa uma conversa do Telegram Desktop a partir de um ficheiro JSON. Consulta mensagens, atividade, palavras e emojis ou guarda um PDF."
---

O analisador mostra quem escreve mais, quando a conversa está ativa e quais são as palavras e os emojis mais usados. O ficheiro é lido no teu dispositivo.

## Exportar uma conversa do Telegram em JSON

1. Abre a conversa no **Telegram Desktop** e escolhe **⋮ → Exportar histórico da conversa**.
2. Seleciona **JSON legível por máquina** e inclui fotografias e mensagens de voz se as quiseres usar.

## [Abre a exportação]{#open}

Abre **`result.json`** no [analisador](#dropzone-slot). Para incluir ficheiros multimédia, comprime toda a pasta de exportação com as subpastas e abre o ZIP.

Para exportar várias conversas, usa **Definições → Avançadas → Exportar dados do Telegram**. Podes escolher uma conversa. Mantém o ficheiro original privado.

[Instruções do Telegram para exportar conversas](https://telegram.org/blog/export-and-more)

## Ouvir e transcrever mensagens de voz do Telegram

Seleciona **Mensagens de voz** na exportação. Comprime toda a pasta com `result.json` e as subpastas dos ficheiros, como `voice_messages/`. O JSON contém as referências. Para ouvir as mensagens no analisador, o ZIP deve incluir os ficheiros de áudio, geralmente em formato `.ogg`.

Na [ferramenta PDF](/pt/tools/whatsapp-to-pdf/), abre **Mensagens de voz como texto**. A transcrição requer Pro e corre no navegador. Na primeira utilização é descarregado um modelo de cerca de 77 MB. O texto aparece por baixo das mensagens de voz na pré-visualização e no PDF descarregado. Continua disponível se recarregares o mesmo separador. Consulta o [guia de transcrição](/pt/tools/voice-message-transcription/).

## [Guardar uma conversa do Telegram em PDF]{#pdf}

O Telegram Desktop exporta uma conversa em HTML ou JSON, não em PDF. O WhatsAnalyze cria o PDF a partir do JSON, com remetente, data e hora em cada mensagem.

1. Exporta a conversa em JSON, com as fotografias se o PDF as deve mostrar, e comprime a pasta inteira.
2. Abre o ficheiro na [ferramenta de PDF](/pt/tools/whatsapp-to-pdf/) e escolhe a conversa.
3. Escolhe um estilo e guarda ou imprime o PDF.

A pré-visualização com as primeiras 100 mensagens é grátis e o PDF completo é uma compra única. É criado no teu navegador, por isso as tuas mensagens não são enviadas para nenhum servidor. Para um advogado ou tribunal, usa o [PDF de prova judicial](/pt/tools/court-evidence/): linhas numeradas, horas exatas e uma impressão digital da tua exportação.

Se exportaste `messages.html`, repete a exportação em JSON. Em grupos e canais públicos, a exportação pode incluir apenas as tuas mensagens.
