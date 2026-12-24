---
title: "Cómo exportar un chat de Telegram"
description: "Descarga tus mensajes de Telegram en JSON y abre la exportación para ver las estadísticas o crear un PDF."
analyzerTitle: "Analizador de chats de Telegram"
analyzerDescription: "Analiza un chat de Telegram Desktop desde su archivo JSON. Consulta mensajes, actividad, palabras y emojis o guarda el chat en PDF."
---

El analizador muestra quién escribe más, cuándo hay más actividad y qué palabras y emojis aparecen con frecuencia. El archivo se lee en tu dispositivo.

## Cómo exportar un chat de Telegram en JSON

1. Abre el chat en **Telegram Desktop** y elige **⋮ → Exportar historial del chat**.
2. Selecciona **JSON legible por máquina**. Incluye fotos y notas de voz si quieres usarlas en WhatsAnalyze.

## [Abre tu exportación]{#open}

Abre **`result.json`** en el [analizador](#dropzone-slot). Para conservar los archivos multimedia, comprime la carpeta completa con sus subcarpetas y abre el ZIP.

Para exportar varios chats, usa **Ajustes → Avanzados → Exportar datos de Telegram**. Podrás elegir una conversación. Mantén privado el archivo original.

[Instrucciones de Telegram para exportar chats](https://telegram.org/blog/export-and-more)

## Reproducir y transcribir notas de voz de Telegram

Selecciona **Notas de voz** al exportar. Comprime toda la carpeta con `result.json` y las subcarpetas de archivos, como `voice_messages/`. El JSON contiene las referencias. El ZIP debe incluir los archivos de audio, habitualmente `.ogg`, para reproducirlos en el analizador.

En la [herramienta PDF](/es/tools/whatsapp-to-pdf/), abre **Notas de voz como texto**. La transcripción requiere Pro y se ejecuta en el navegador. El primer uso descarga un modelo de unos 77 MB. El texto aparece debajo de cada nota en la vista previa y en el PDF descargado. Sigue disponible si recargas la misma pestaña. Consulta la [guía de transcripción](/es/tools/voice-message-transcription/).

## [Guardar un chat de Telegram en PDF]{#pdf}

Telegram Desktop exporta un chat en HTML o JSON, no en PDF. WhatsAnalyze crea el PDF a partir del JSON, con remitente, fecha y hora en cada mensaje.

1. Exporta el chat en JSON, con las fotos si quieres verlas en el PDF, y comprime toda la carpeta.
2. Abre el archivo en la [herramienta de PDF](/es/tools/whatsapp-to-pdf/) y elige la conversación.
3. Elige un diseño y guarda el PDF o imprímelo.

La vista previa con los primeros 100 mensajes es gratis y el PDF completo es una compra única. Se crea en tu navegador, así que tus mensajes no se suben. Para un abogado o un juzgado, usa el [PDF de prueba judicial](/es/tools/court-evidence/): líneas numeradas, marcas de tiempo exactas y una huella de tu exportación.

Si exportaste `messages.html`, repite la exportación con JSON. En grupos y canales públicos, Telegram puede exportar solo tus propios mensajes.
