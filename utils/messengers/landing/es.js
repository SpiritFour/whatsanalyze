export default {
  aiTitle: "Analizador de chats de {messenger} con IA",
  upload: "Arrastra aquí tu exportación de {messenger}",
  pdfTitle: "Guarda tu chat de {messenger} en PDF",
  faqTitle: "Preguntas frecuentes sobre los chats de {messenger}",
  guideLink: "Guía detallada para exportar {messenger}",
  wrappedAbout: "¿Qué es {messenger} Wrapped?",
  mediaQuestion: "¿Cómo incluyo fotos y notas de voz?",
  mediaAnswer:
    "Incluye los archivos multimedia al exportar. Abre el ZIP con sus carpetas originales para que el analizador encuentre los archivos.",
  encryptedNote:
    "Si faltan chats cifrados recientes de Messenger, usa la descarga independiente del almacenamiento seguro. La guía indica dónde encontrarla.",
  stepTitles: [
    "Abre los ajustes de exportación",
    "Elige qué incluir",
    "Abre la exportación",
  ],
  steps: {
    signal: [
      "En Signal, abre Ajustes → Chats → Exportar historial de chats. En iPhone, busca Exportar chats.",
      "Desbloquea la exportación y elige si quieres incluir archivos multimedia. Signal exporta todas las conversaciones disponibles a la vez.",
      "Abre main.jsonl para el texto o comprime la carpeta completa para incluir fotos y audio. Después, elige una conversación.",
    ],
    telegram: [
      "Abre la conversación en Telegram Desktop. Elige ⋮ → Exportar historial del chat.",
      "Selecciona JSON legible por máquina. Activa las notas de voz y las fotos si quieres incluirlas.",
      "Abre result.json para el texto o comprime en ZIP toda la carpeta de exportación con sus archivos multimedia.",
    ],
    meta: [
      "Abre el Centro de cuentas en {messenger} y elige Tu información y permisos → Exportar tu información.",
      "Selecciona tu perfil de {messenger}, exporta al dispositivo e incluye Mensajes. Elige el periodo y el formato JSON, no HTML.",
      "Abre el ZIP descargado y elige una conversación. Conserva el ZIP con sus carpetas para incluir fotos y audio.",
    ],
    line: [
      "Abre el chat en LINE, toca ≡ arriba y luego Ajustes.",
      "Elige Exportar historial de chat. LINE guarda la conversación como archivo de texto. Las fotos y los stickers aparecen mencionados, pero no se incluyen.",
      "Guarda el archivo .txt o envíatelo y ábrelo aquí.",
    ],
    kakaotalk: [
      "Abre la sala de chat en KakaoTalk, toca ≡ y luego el icono ⚙.",
      "Elige Exportar mensajes. Solo texto genera un archivo .txt; guardar todo añade fotos y vídeos en un ZIP.",
      "Abre el .txt o el ZIP aquí. KakaoTalk para Mac guarda un archivo .csv, que también funciona.",
    ],
  },
};
