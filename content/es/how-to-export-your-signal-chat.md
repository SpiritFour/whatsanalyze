---
title: "Cómo exportar un chat de Signal"
description: "Guarda tus conversaciones de Signal en iPhone, Android u ordenador y abre el archivo para analizar un chat."
---

Signal exporta todas las conversaciones disponibles del dispositivo a la vez. El archivo queda sin cifrar. Guarda el original en privado aunque lo comprimas o lo exportes sin archivos multimedia: `main.jsonl` puede contener varias conversaciones.

## [En iPhone]{#iphone}

1. En Signal, toca tu foto de perfil y abre **Ajustes → Chats → Exportar chats**.
2. Confirma con Face ID, Touch ID o el código del dispositivo.
3. Elige si quieres incluir archivos multimedia y selecciona una carpeta en **Archivos**, por ejemplo **En mi iPhone**.
4. Cuando termine la exportación, abre la carpeta `signal-export-` en **Archivos**.

## [En Android]{#android}

1. En Signal, toca tu foto de perfil y abre **Ajustes → Chats → Exportar historial de chats**.
2. Desbloquea el dispositivo y elige si quieres incluir archivos multimedia.
3. Elige una carpeta, por ejemplo **Descargas**, y concede permiso a Signal.
4. Al terminar, busca la carpeta `signal-export-` en el gestor de archivos.

## [En un ordenador]{#computer}

En Signal Desktop, abre **Ajustes → Chats → Exportar historial de chats**. Elige si quieres incluir archivos multimedia y guarda la exportación en una carpeta local. La carpeta contiene las conversaciones disponibles en ese ordenador.

## [Abre la exportación aquí]{#open}

- **Solo texto**. Abre `main.jsonl`.
- **Con fotos y audio**. Comprime toda la carpeta `signal-export-`, conservando la subcarpeta `files/`, y abre el ZIP.

Elige una conversación en el selector. La elección solo afecta al análisis: el archivo original conserva los demás chats. El navegador lee la exportación en tu dispositivo. Si eliges la IA en la nube, se envía un extracto anonimizado de la conversación seleccionada.

## [Guardar un chat de Signal en PDF]{#pdf}

La exportación de Signal es un archivo de datos con todos tus chats. El PDF contiene solo la conversación que elijas, así que también es la mejor forma de compartir un único chat.

1. Exporta desde Signal, con archivos multimedia si el PDF debe mostrar las fotos. Después comprime toda la carpeta o usa solo `main.jsonl` para el texto.
2. Abre el archivo en la [herramienta de PDF](/es/tools/whatsapp-to-pdf/) y elige la conversación.
3. Elige un diseño y guarda el PDF o imprímelo.

La vista previa con los primeros 100 mensajes es gratis y el PDF completo es una compra única. Se crea en tu navegador, así que tus mensajes no se suben. Para un abogado o un juzgado, usa el [PDF de prueba judicial](/es/tools/court-evidence/): líneas numeradas, marcas de tiempo exactas y una huella de tu exportación.

## [Qué puedes hacer con el chat]{#next}

Consulta sus estadísticas, haz una pregunta a la IA o exporta un [PDF del chat](/es/tools/whatsapp-to-pdf/) para guardar esa conversación por separado. Con Pro puedes [transcribir las notas de voz](/es/tools/voice-message-transcription/) si incluiste el audio. El modelo se descarga la primera vez y la transcripción se hace en el navegador.

## [Si algo falla]{#troubleshooting}

- **La opción de exportar no aparece**. Actualiza Signal y vuelve a comprobar el menú **Chats**.
- **El archivo no se abre**. Selecciona `main.jsonl` o el ZIP completo. `metadata.json` solo describe la exportación.
- **Faltan fotos o mensajes**. Signal incluye los archivos que descargó el dispositivo y omite mensajes caducados. Abre el chat y deja que se carguen los archivos antes de volver a exportar.

Para trasladar conversaciones a otro teléfono, usa la función de transferencia o copia de seguridad de Signal. La exportación JSON no se puede restaurar en Signal.
