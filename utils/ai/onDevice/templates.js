/**
 * The sentences the on-device reading is assembled from, in the site's six
 * languages. Plain data with {placeholders}: everything stated with a
 * number comes from here, filled from facts.js, so a model never states a
 * count, a date or a share. The model's own words fill only the slots
 * compose.js gives it, and each slot has a fallback here.
 *
 * {p} and {q} are placeholders ("Person A"); the page puts names back.
 */

/** The tones a slice can be classified as: the model picks one, by key. */
export const TONES = [
  "warm",
  "playful",
  "practical",
  "supportive",
  "tense",
  "sad",
];

export const T = {
  en: {
    tone: {
      warm: "warm and affectionate",
      playful: "playful",
      practical: "practical",
      supportive: "supportive",
      tense: "tense",
      sad: "heavy",
    },
    vibe: {
      warm: ["Sweet and steady", "Hearts all over"],
      playful: ["Running jokes HQ", "Banter central"],
      practical: ["Logistics and love", "Plans in progress"],
      supportive: ["Always got your back", "Team effort"],
      tense: ["Ups and downs", "Rollercoaster mode"],
      sad: ["Through thick and thin", "Heavy hearts"],
    },
    role: {
      starter: "the one who reaches out",
      fast: "the quick responder",
      storyteller: "the storyteller",
      curious: "the curious one",
      emoji: "the emoji enthusiast",
      laugher: "the one who laughs most",
      night: "the night owl",
      burst: "the rapid-fire texter",
      warm: "the affectionate one",
      planner: "the planner",
      quiet: "the quiet one",
      steady: "the steady one",
    },
    style: {
      short: "Writes short messages (about {words} words)",
      medium: "Writes medium-length messages (about {words} words)",
      long: "Writes long messages (about {words} words)",
      emojiOften: "often with {emoji}",
      emojiRare: "almost without emoji",
      questions: "asks a lot of questions",
      bursts: "sends several messages in a row",
      night: "often writes late at night",
      evStarter: "starts {pct}% of the conversations",
      evFast: "typically answers within {t}",
      evCurious: "asks a question in {pct}% of their messages",
      evEmoji: "uses emoji in {pct}% of their messages, most often {emoji}",
      evLaugher: "laughs in {pct}% of their messages",
      evNight: "sends {pct}% of their messages between 11 pm and 4 am",
      evWarm: "hearts or sweet words in {pct}% of their messages",
      evPlanner: "makes plans in {pct}% of their messages",
      share: "{pct}% of all messages overall",
    },
    dyn: {
      startsTitle: "Who reaches out first",
      starts2: "{p} starts {pct}% of the conversations, {q} {rest}%.",
      startsEven:
        "Starting conversations is shared almost evenly: {p} {pct}%, {q} {rest}%.",
      startsGroup: "{p} starts the most conversations ({pct}%).",
      replyTitle: "Reply speed",
      reply2: "{p} typically answers within {t1}, {q} within {t2}.",
      replyEven: "Both typically answer within {t1}.",
      replyNote:
        "That's the typical reply; the average is longer, since some replies come hours later.",
      shiftTitle: "Then and now",
      shiftSlower:
        "{p} answers slower than at the start: typically within {t2} now, {t1} early on.",
      shiftFaster:
        "{p} answers faster than at the start: typically within {t2} now, {t1} early on.",
      balanceTitle: "Who writes more",
      balance: "{p} sends {pct}% of the messages.",
      balanceLength: "{p}'s messages are about {ratio} times as long as {q}'s.",
      trendTitle: "Lately",
      quieter:
        "The chat is quieter than it used to be: about {recent} messages a week in the last three months, {avg} on average.",
      busier:
        "The chat is busier than ever: about {recent} messages a week in the last three months, {avg} on average.",
      silenceTitle: "The longest silence",
      silence:
        "{days} days without a message (from {date}), until {p} wrote again.",
      nightTitle: "Night owls",
      night: "{pct}% of the messages are sent between 11 pm and 4 am.",
      heatedTitle: "When it gets heated",
      heated: "The most heated exchange was on {date}: {n} messages in {dur}.",
      laughTitle: "Laughing together",
      laugh: "{pct}% of the messages laugh (haha, 😂), most of them from {p}.",
      warmTitle: "Affection",
      warm: "{p} shows the most affection: hearts or sweet words in {pct}% of their messages.",
    },
    summary2:
      "{p} and {q} talk most about {topics}. The tone is mostly {tone}.",
    summaryGroup:
      "This group of {n} talks most about {topics}. The tone is mostly {tone}.",
    // No topic passed: the tone alone, rather than no summary.
    summaryTone2: "The tone between {p} and {q} is mostly {tone}.",
    summaryToneGroup: "The tone in this group of {n} is mostly {tone}.",
    topicFallback: "{n} messages about it on {date}.",
    highlight: "{date}, {p}: “{quote}”",
    unit: { min: ["a minute", "{n} minutes"], h: ["an hour", "{n} hours"] },
    answer: {
      intro: {
        into: "Going by how you two text, here is what stands out:",
        arguments: "Who argues better can't be counted, but how you argue can:",
        worried: "Here is what the chat itself shows:",
        gift: "The chat gives a few hints:",
        effort: "By the numbers:",
        better: "What the chat shows about how you talk:",
        customNote: "Here is what the chat shows:",
        custom:
          "The on-device AI couldn't answer this reliably, so here is what the numbers say:",
      },
      giftHint:
        "They talk most about {topics}; a gift around that is a safe start.",
      outro:
        "This comes from counting the whole chat and reading a few excerpts on your device; the cloud reading looks at far more of it.",
    },
  },
  de: {
    tone: {
      warm: "herzlich und liebevoll",
      playful: "verspielt",
      practical: "praktisch",
      supportive: "unterstützend",
      tense: "angespannt",
      sad: "schwer",
    },
    vibe: {
      warm: ["Zuckersüß und beständig", "Herzchen überall"],
      playful: ["Running-Gag-Zentrale", "Neckerei-Hauptquartier"],
      practical: ["Planung mit Herz", "Pläne in Arbeit"],
      supportive: ["Immer füreinander da", "Teamwork"],
      tense: ["Hoch und Tief", "Achterbahnfahrt"],
      sad: ["Durch dick und dünn", "Schwere Zeiten"],
    },
    role: {
      starter: "meldet sich zuerst",
      fast: "antwortet blitzschnell",
      storyteller: "der Erzähltyp",
      curious: "die neugierige Seite",
      emoji: "Emoji-Fan",
      laugher: "lacht am meisten",
      night: "die Nachteule",
      burst: "schreibt Salven",
      warm: "die liebevolle Seite",
      planner: "plant und organisiert",
      quiet: "eher still",
      steady: "der ruhige Pol",
    },
    style: {
      short: "Schreibt kurze Nachrichten (etwa {words} Wörter)",
      medium: "Schreibt mittellange Nachrichten (etwa {words} Wörter)",
      long: "Schreibt lange Nachrichten (etwa {words} Wörter)",
      emojiOften: "oft mit {emoji}",
      emojiRare: "fast ohne Emojis",
      questions: "stellt viele Fragen",
      bursts: "schickt mehrere Nachrichten hintereinander",
      night: "schreibt oft spät nachts",
      evStarter: "beginnt {pct} % der Gespräche",
      evFast: "antwortet meist innerhalb von {t}",
      evCurious: "stellt in {pct} % der Nachrichten eine Frage",
      evEmoji: "nutzt Emojis in {pct} % der Nachrichten, am häufigsten {emoji}",
      evLaugher: "lacht in {pct} % der Nachrichten",
      evNight: "schickt {pct} % der Nachrichten zwischen 23 und 4 Uhr",
      evWarm: "Herzen oder liebe Worte in {pct} % der Nachrichten",
      evPlanner: "macht in {pct} % der Nachrichten Pläne",
      share: "insgesamt {pct} % aller Nachrichten",
    },
    dyn: {
      startsTitle: "Wer sich zuerst meldet",
      starts2: "{p} beginnt {pct} % der Gespräche, {q} {rest} %.",
      startsEven:
        "Das Anfangen teilen sie sich fast gleich: {p} {pct} %, {q} {rest} %.",
      startsGroup: "{p} beginnt die meisten Gespräche ({pct} %).",
      replyTitle: "Antworttempo",
      reply2: "{p} antwortet meist innerhalb von {t1}, {q} innerhalb von {t2}.",
      replyEven: "Beide antworten meist innerhalb von {t1}.",
      replyNote:
        "Das ist die typische Antwortzeit; der Durchschnitt ist länger, weil manche Antworten erst Stunden später kommen.",
      shiftTitle: "Damals und heute",
      shiftSlower:
        "{p} antwortet langsamer als am Anfang: heute meist innerhalb von {t2}, anfangs von {t1}.",
      shiftFaster:
        "{p} antwortet schneller als am Anfang: heute meist innerhalb von {t2}, anfangs von {t1}.",
      balanceTitle: "Wer mehr schreibt",
      balance: "{p} schickt {pct} % der Nachrichten.",
      balanceLength:
        "Die Nachrichten von {p} sind etwa {ratio}-mal so lang wie die von {q}.",
      trendTitle: "In letzter Zeit",
      quieter:
        "Im Chat ist es ruhiger geworden: etwa {recent} Nachrichten pro Woche in den letzten drei Monaten, sonst {avg}.",
      busier:
        "Im Chat ist so viel los wie nie: etwa {recent} Nachrichten pro Woche in den letzten drei Monaten, sonst {avg}.",
      silenceTitle: "Die längste Funkstille",
      silence:
        "{days} Tage ohne Nachricht (ab {date}), bis {p} wieder geschrieben hat.",
      nightTitle: "Nachteulen",
      night: "{pct} % der Nachrichten werden zwischen 23 und 4 Uhr geschickt.",
      heatedTitle: "Wenn es hitzig wird",
      heated:
        "Der hitzigste Austausch war am {date}: {n} Nachrichten in {dur}.",
      laughTitle: "Gemeinsam lachen",
      laugh:
        "{pct} % der Nachrichten lachen (haha, 😂), die meisten davon von {p}.",
      warmTitle: "Zuneigung",
      warm: "{p} zeigt die meiste Zuneigung: Herzen oder liebe Worte in {pct} % der Nachrichten.",
    },
    summary2:
      "{p} und {q} reden am meisten über {topics}. Der Ton ist meist {tone}.",
    summaryGroup:
      "Diese Gruppe aus {n} Leuten redet am meisten über {topics}. Der Ton ist meist {tone}.",
    summaryTone2: "Der Ton zwischen {p} und {q} ist meist {tone}.",
    summaryToneGroup:
      "Der Ton in dieser Gruppe aus {n} Leuten ist meist {tone}.",
    topicFallback: "{n} Nachrichten dazu am {date}.",
    highlight: "{date}, {p}: „{quote}“",
    unit: {
      min: ["einer Minute", "{n} Minuten"],
      h: ["einer Stunde", "{n} Stunden"],
    },
    answer: {
      intro: {
        into: "So wie ihr schreibt, fällt Folgendes auf:",
        arguments:
          "Wer besser argumentiert, lässt sich nicht zählen, wie ihr streitet, schon:",
        worried: "Das zeigt der Chat selbst:",
        gift: "Der Chat gibt ein paar Hinweise:",
        effort: "In Zahlen:",
        better: "Das zeigt der Chat darüber, wie ihr miteinander redet:",
        customNote: "Das zeigt der Chat:",
        custom:
          "Die KI auf deinem Gerät konnte das nicht verlässlich beantworten. Das sagen die Zahlen:",
      },
      giftHint:
        "Ihr redet am meisten über {topics}; ein Geschenk in diese Richtung ist ein sicherer Anfang.",
      outro:
        "Das beruht auf Zählungen über den ganzen Chat und ein paar Ausschnitten, die dein Gerät gelesen hat; die Cloud-Analyse liest viel mehr davon.",
    },
  },
  es: {
    tone: {
      warm: "cálido y cariñoso",
      playful: "juguetón",
      practical: "práctico",
      supportive: "de apoyo",
      tense: "tenso",
      sad: "pesado",
    },
    vibe: {
      warm: ["Dulce y constante", "Corazones por todas partes"],
      playful: ["Central de bromas", "Puro cachondeo"],
      practical: ["Logística con cariño", "Planes en marcha"],
      supportive: ["Siempre ahí", "Trabajo en equipo"],
      tense: ["Altibajos", "Montaña rusa"],
      sad: ["En las buenas y en las malas", "Corazones pesados"],
    },
    role: {
      starter: "quien escribe primero",
      fast: "responde al instante",
      storyteller: "el que cuenta historias",
      curious: "la parte curiosa",
      emoji: "fan de los emojis",
      laugher: "quien más se ríe",
      night: "el búho nocturno",
      burst: "escribe en ráfagas",
      warm: "la parte cariñosa",
      planner: "quien organiza",
      quiet: "la parte callada",
      steady: "la parte tranquila",
    },
    style: {
      short: "Escribe mensajes cortos (unas {words} palabras)",
      medium: "Escribe mensajes de longitud media (unas {words} palabras)",
      long: "Escribe mensajes largos (unas {words} palabras)",
      emojiOften: "a menudo con {emoji}",
      emojiRare: "casi sin emojis",
      questions: "hace muchas preguntas",
      bursts: "manda varios mensajes seguidos",
      night: "suele escribir de madrugada",
      evStarter: "empieza el {pct} % de las conversaciones",
      evFast: "suele responder en {t}",
      evCurious: "pregunta algo en el {pct} % de sus mensajes",
      evEmoji: "usa emojis en el {pct} % de sus mensajes, sobre todo {emoji}",
      evLaugher: "se ríe en el {pct} % de sus mensajes",
      evNight: "envía el {pct} % de sus mensajes entre las 23 y las 4 h",
      evWarm: "corazones o palabras dulces en el {pct} % de sus mensajes",
      evPlanner: "hace planes en el {pct} % de sus mensajes",
      share: "en total, el {pct} % de los mensajes",
    },
    dyn: {
      startsTitle: "Quién escribe primero",
      starts2: "{p} empieza el {pct} % de las conversaciones, {q} el {rest} %.",
      startsEven:
        "Empezar las conversaciones está casi repartido: {p} {pct} %, {q} {rest} %.",
      startsGroup: "{p} empieza más conversaciones que nadie ({pct} %).",
      replyTitle: "Velocidad de respuesta",
      reply2: "{p} suele responder en {t1}, {q} en {t2}.",
      replyEven: "Los dos suelen responder en {t1}.",
      replyNote:
        "Es la respuesta típica; la media es más larga porque algunas respuestas llegan horas después.",
      shiftTitle: "Antes y ahora",
      shiftSlower:
        "{p} responde más despacio que al principio: ahora suele tardar {t2}, al principio {t1}.",
      shiftFaster:
        "{p} responde más rápido que al principio: ahora suele tardar {t2}, al principio {t1}.",
      balanceTitle: "Quién escribe más",
      balance: "{p} envía el {pct} % de los mensajes.",
      balanceLength:
        "Los mensajes de {p} son unas {ratio} veces más largos que los de {q}.",
      trendTitle: "Últimamente",
      quieter:
        "El chat está más tranquilo que antes: unos {recent} mensajes por semana en los últimos tres meses, {avg} de media.",
      busier:
        "El chat está más activo que nunca: unos {recent} mensajes por semana en los últimos tres meses, {avg} de media.",
      silenceTitle: "El silencio más largo",
      silence:
        "{days} días sin mensajes (desde el {date}), hasta que {p} volvió a escribir.",
      nightTitle: "Búhos nocturnos",
      night: "El {pct} % de los mensajes se envía entre las 23 y las 4 h.",
      heatedTitle: "Cuando se calienta",
      heated:
        "El intercambio más intenso fue el {date}: {n} mensajes en {dur}.",
      laughTitle: "Reír juntos",
      laugh: "El {pct} % de los mensajes ríe (jaja, 😂), la mayoría de {p}.",
      warmTitle: "Cariño",
      warm: "{p} muestra más cariño: corazones o palabras dulces en el {pct} % de sus mensajes.",
    },
    summary2:
      "{p} y {q} hablan sobre todo de {topics}. El tono es mayormente {tone}.",
    summaryGroup:
      "Este grupo de {n} habla sobre todo de {topics}. El tono es mayormente {tone}.",
    summaryTone2: "El tono entre {p} y {q} es mayormente {tone}.",
    summaryToneGroup: "El tono en este grupo de {n} es mayormente {tone}.",
    topicFallback: "{n} mensajes sobre esto el {date}.",
    highlight: "{date}, {p}: «{quote}»",
    unit: { min: ["un minuto", "{n} minutos"], h: ["una hora", "{n} horas"] },
    answer: {
      intro: {
        into: "Por cómo os escribís, esto es lo que destaca:",
        arguments:
          "Quién argumenta mejor no se puede contar, cómo discutís sí:",
        worried: "Esto es lo que muestra el propio chat:",
        gift: "El chat da algunas pistas:",
        effort: "En números:",
        better: "Esto muestra el chat sobre cómo habláis:",
        customNote: "Esto es lo que muestra el chat:",
        custom:
          "La IA de tu dispositivo no pudo responder a esto con fiabilidad; esto dicen los números:",
      },
      giftHint:
        "Habláis sobre todo de {topics}; un regalo en esa línea es un buen comienzo.",
      outro:
        "Esto sale de contar todo el chat y leer algunos fragmentos en tu dispositivo; el análisis en la nube lee mucho más.",
    },
  },
  fr: {
    tone: {
      warm: "chaleureux et affectueux",
      playful: "joueur",
      practical: "pratique",
      supportive: "bienveillant",
      tense: "tendu",
      sad: "lourd",
    },
    vibe: {
      warm: ["Doux et constant", "Des cœurs partout"],
      playful: ["QG des blagues", "Taquineries en série"],
      practical: ["Logistique et tendresse", "Plans en cours"],
      supportive: ["Toujours là", "Esprit d'équipe"],
      tense: ["Des hauts et des bas", "Montagnes russes"],
      sad: ["Pour le meilleur et le pire", "Cœurs lourds"],
    },
    role: {
      starter: "celui qui écrit en premier",
      fast: "répond du tac au tac",
      storyteller: "le conteur",
      curious: "le côté curieux",
      emoji: "fan d'emojis",
      laugher: "celui qui rit le plus",
      night: "l'oiseau de nuit",
      burst: "écrit en rafale",
      warm: "le côté tendre",
      planner: "l'organisateur",
      quiet: "le côté discret",
      steady: "le pilier calme",
    },
    style: {
      short: "Écrit des messages courts (environ {words} mots)",
      medium: "Écrit des messages de longueur moyenne (environ {words} mots)",
      long: "Écrit de longs messages (environ {words} mots)",
      emojiOften: "souvent avec {emoji}",
      emojiRare: "presque sans emoji",
      questions: "pose beaucoup de questions",
      bursts: "envoie plusieurs messages d'affilée",
      night: "écrit souvent tard le soir",
      evStarter: "lance {pct} % des conversations",
      evFast: "répond en général en {t}",
      evCurious: "pose une question dans {pct} % de ses messages",
      evEmoji:
        "utilise des emojis dans {pct} % de ses messages, surtout {emoji}",
      evLaugher: "rit dans {pct} % de ses messages",
      evNight: "envoie {pct} % de ses messages entre 23 h et 4 h",
      evWarm: "des cœurs ou des mots doux dans {pct} % de ses messages",
      evPlanner: "fait des projets dans {pct} % de ses messages",
      share: "au total {pct} % des messages",
    },
    dyn: {
      startsTitle: "Qui écrit en premier",
      starts2: "{p} lance {pct} % des conversations, {q} {rest} %.",
      startsEven:
        "Lancer les conversations est presque partagé : {p} {pct} %, {q} {rest} %.",
      startsGroup: "{p} lance le plus de conversations ({pct} %).",
      replyTitle: "Vitesse de réponse",
      reply2: "{p} répond en général en {t1}, {q} en {t2}.",
      replyEven: "Les deux répondent en général en {t1}.",
      replyNote:
        "C'est le délai typique ; la moyenne est plus longue, car certaines réponses arrivent des heures plus tard.",
      shiftTitle: "Avant et maintenant",
      shiftSlower:
        "{p} répond plus lentement qu'au début : en général en {t2} maintenant, en {t1} au début.",
      shiftFaster:
        "{p} répond plus vite qu'au début : en général en {t2} maintenant, en {t1} au début.",
      balanceTitle: "Qui écrit le plus",
      balance: "{p} envoie {pct} % des messages.",
      balanceLength:
        "Les messages de {p} sont environ {ratio} fois plus longs que ceux de {q}.",
      trendTitle: "Ces derniers temps",
      quieter:
        "La conversation est plus calme qu'avant : environ {recent} messages par semaine ces trois derniers mois, {avg} en moyenne.",
      busier:
        "La conversation n'a jamais été aussi active : environ {recent} messages par semaine ces trois derniers mois, {avg} en moyenne.",
      silenceTitle: "Le plus long silence",
      silence:
        "{days} jours sans message (à partir du {date}), jusqu'à ce que {p} réécrive.",
      nightTitle: "Oiseaux de nuit",
      night: "{pct} % des messages sont envoyés entre 23 h et 4 h.",
      heatedTitle: "Quand ça chauffe",
      heated:
        "L'échange le plus vif a eu lieu le {date} : {n} messages en {dur}.",
      laughTitle: "Rire ensemble",
      laugh: "{pct} % des messages rient (haha, 😂), surtout ceux de {p}.",
      warmTitle: "Tendresse",
      warm: "{p} montre le plus de tendresse : des cœurs ou des mots doux dans {pct} % de ses messages.",
    },
    summary2:
      "{p} et {q} parlent surtout de {topics}. Le ton est surtout {tone}.",
    summaryGroup:
      "Ce groupe de {n} parle surtout de {topics}. Le ton est surtout {tone}.",
    summaryTone2: "Le ton entre {p} et {q} est surtout {tone}.",
    summaryToneGroup: "Le ton dans ce groupe de {n} est surtout {tone}.",
    topicFallback: "{n} messages à ce sujet le {date}.",
    highlight: "{date}, {p} : « {quote} »",
    unit: {
      min: ["une minute", "{n} minutes"],
      h: ["une heure", "{n} heures"],
    },
    answer: {
      intro: {
        into: "Vu votre façon de vous écrire, voici ce qui ressort :",
        arguments:
          "Qui argumente le mieux ne se compte pas, mais votre façon de vous disputer, si :",
        worried: "Voici ce que montre la conversation elle-même :",
        gift: "La conversation donne quelques indices :",
        effort: "En chiffres :",
        better: "Ce que la conversation montre de votre façon de communiquer :",
        customNote: "Voici ce que montre la conversation :",
        custom:
          "L'IA de votre appareil n'a pas pu répondre de façon fiable ; voici ce que disent les chiffres :",
      },
      giftHint:
        "Vous parlez surtout de {topics} ; un cadeau dans ce sens est un bon début.",
      outro:
        "Cela vient du décompte de toute la conversation et de quelques extraits lus sur votre appareil ; l'analyse dans le cloud en lit beaucoup plus.",
    },
  },
  pt: {
    tone: {
      warm: "caloroso e carinhoso",
      playful: "brincalhão",
      practical: "prático",
      supportive: "de apoio",
      tense: "tenso",
      sad: "pesado",
    },
    vibe: {
      warm: ["Doce e constante", "Corações por todo o lado"],
      playful: ["Central de piadas", "Pura brincadeira"],
      practical: ["Logística com carinho", "Planos em curso"],
      supportive: ["Sempre presente", "Trabalho de equipa"],
      tense: ["Altos e baixos", "Montanha-russa"],
      sad: ["Nos bons e maus momentos", "Corações pesados"],
    },
    role: {
      starter: "quem escreve primeiro",
      fast: "responde num instante",
      storyteller: "o contador de histórias",
      curious: "o lado curioso",
      emoji: "fã de emojis",
      laugher: "quem mais ri",
      night: "a coruja da noite",
      burst: "escreve em rajadas",
      warm: "o lado carinhoso",
      planner: "quem organiza",
      quiet: "o lado calado",
      steady: "o lado calmo",
    },
    style: {
      short: "Escreve mensagens curtas (cerca de {words} palavras)",
      medium: "Escreve mensagens de tamanho médio (cerca de {words} palavras)",
      long: "Escreve mensagens longas (cerca de {words} palavras)",
      emojiOften: "muitas vezes com {emoji}",
      emojiRare: "quase sem emojis",
      questions: "faz muitas perguntas",
      bursts: "manda várias mensagens seguidas",
      night: "escreve muitas vezes de madrugada",
      evStarter: "começa {pct}% das conversas",
      evFast: "costuma responder em {t}",
      evCurious: "faz uma pergunta em {pct}% das mensagens",
      evEmoji: "usa emojis em {pct}% das mensagens, sobretudo {emoji}",
      evLaugher: "ri em {pct}% das mensagens",
      evNight: "envia {pct}% das mensagens entre as 23h e as 4h",
      evWarm: "corações ou palavras doces em {pct}% das mensagens",
      evPlanner: "faz planos em {pct}% das mensagens",
      share: "no total, {pct}% das mensagens",
    },
    dyn: {
      startsTitle: "Quem escreve primeiro",
      starts2: "{p} começa {pct}% das conversas, {q} {rest}%.",
      startsEven:
        "Começar as conversas é quase dividido: {p} {pct}%, {q} {rest}%.",
      startsGroup: "{p} começa mais conversas do que ninguém ({pct}%).",
      replyTitle: "Velocidade de resposta",
      reply2: "{p} costuma responder em {t1}, {q} em {t2}.",
      replyEven: "Os dois costumam responder em {t1}.",
      replyNote:
        "É o tempo típico; a média é maior porque algumas respostas chegam horas depois.",
      shiftTitle: "Antes e agora",
      shiftSlower:
        "{p} responde mais devagar do que no início: agora costuma levar {t2}, no início {t1}.",
      shiftFaster:
        "{p} responde mais depressa do que no início: agora costuma levar {t2}, no início {t1}.",
      balanceTitle: "Quem escreve mais",
      balance: "{p} envia {pct}% das mensagens.",
      balanceLength:
        "As mensagens de {p} são cerca de {ratio} vezes mais longas do que as de {q}.",
      trendTitle: "Ultimamente",
      quieter:
        "A conversa está mais calma do que antes: cerca de {recent} mensagens por semana nos últimos três meses, {avg} em média.",
      busier:
        "A conversa está mais ativa do que nunca: cerca de {recent} mensagens por semana nos últimos três meses, {avg} em média.",
      silenceTitle: "O silêncio mais longo",
      silence:
        "{days} dias sem mensagens (a partir de {date}), até {p} voltar a escrever.",
      nightTitle: "Corujas da noite",
      night: "{pct}% das mensagens são enviadas entre as 23h e as 4h.",
      heatedTitle: "Quando aquece",
      heated: "A troca mais acesa foi em {date}: {n} mensagens em {dur}.",
      laughTitle: "Rir juntos",
      laugh: "{pct}% das mensagens riem (haha, 😂), sobretudo as de {p}.",
      warmTitle: "Carinho",
      warm: "{p} mostra mais carinho: corações ou palavras doces em {pct}% das mensagens.",
    },
    summary2:
      "{p} e {q} falam sobretudo de {topics}. O tom é sobretudo {tone}.",
    summaryGroup:
      "Este grupo de {n} fala sobretudo de {topics}. O tom é sobretudo {tone}.",
    summaryTone2: "O tom entre {p} e {q} é sobretudo {tone}.",
    summaryToneGroup: "O tom neste grupo de {n} é sobretudo {tone}.",
    topicFallback: "{n} mensagens sobre isto em {date}.",
    highlight: "{date}, {p}: “{quote}”",
    unit: { min: ["um minuto", "{n} minutos"], h: ["uma hora", "{n} horas"] },
    answer: {
      intro: {
        into: "Pela forma como escrevem um ao outro, isto destaca-se:",
        arguments:
          "Quem argumenta melhor não se conta, mas a forma como discutem sim:",
        worried: "Isto é o que a própria conversa mostra:",
        gift: "A conversa dá algumas pistas:",
        effort: "Em números:",
        better: "O que a conversa mostra sobre a forma como falam:",
        customNote: "Isto é o que a conversa mostra:",
        custom:
          "A IA do teu dispositivo não conseguiu responder a isto com segurança; isto é o que dizem os números:",
      },
      giftHint:
        "Falam sobretudo de {topics}; um presente nessa linha é um bom começo.",
      outro:
        "Isto vem de contar toda a conversa e ler alguns excertos no teu dispositivo; a análise na nuvem lê muito mais.",
    },
  },
  it: {
    tone: {
      warm: "caloroso e affettuoso",
      playful: "giocoso",
      practical: "pratico",
      supportive: "di sostegno",
      tense: "teso",
      sad: "pesante",
    },
    vibe: {
      warm: ["Dolce e costante", "Cuori ovunque"],
      playful: ["Quartier generale delle battute", "Battibecchi scherzosi"],
      practical: ["Logistica con affetto", "Piani in corso"],
      supportive: ["Sempre presenti", "Lavoro di squadra"],
      tense: ["Alti e bassi", "Montagne russe"],
      sad: ["Nel bene e nel male", "Cuori pesanti"],
    },
    role: {
      starter: "chi scrive per primo",
      fast: "risponde all'istante",
      storyteller: "il cantastorie",
      curious: "la parte curiosa",
      emoji: "fan delle emoji",
      laugher: "chi ride di più",
      night: "il nottambulo",
      burst: "scrive a raffica",
      warm: "la parte affettuosa",
      planner: "chi organizza",
      quiet: "la parte silenziosa",
      steady: "la parte tranquilla",
    },
    style: {
      short: "Scrive messaggi brevi (circa {words} parole)",
      medium: "Scrive messaggi di media lunghezza (circa {words} parole)",
      long: "Scrive messaggi lunghi (circa {words} parole)",
      emojiOften: "spesso con {emoji}",
      emojiRare: "quasi senza emoji",
      questions: "fa molte domande",
      bursts: "manda più messaggi di fila",
      night: "scrive spesso a tarda notte",
      evStarter: "inizia il {pct}% delle conversazioni",
      evFast: "di solito risponde entro {t}",
      evCurious: "fa una domanda nel {pct}% dei suoi messaggi",
      evEmoji: "usa le emoji nel {pct}% dei suoi messaggi, soprattutto {emoji}",
      evLaugher: "ride nel {pct}% dei suoi messaggi",
      evNight: "manda il {pct}% dei suoi messaggi tra le 23 e le 4",
      evWarm: "cuori o parole dolci nel {pct}% dei suoi messaggi",
      evPlanner: "fa piani nel {pct}% dei suoi messaggi",
      share: "in tutto il {pct}% dei messaggi",
    },
    dyn: {
      startsTitle: "Chi scrive per primo",
      starts2: "{p} inizia il {pct}% delle conversazioni, {q} il {rest}%.",
      startsEven:
        "Iniziare le conversazioni è quasi diviso a metà: {p} {pct}%, {q} {rest}%.",
      startsGroup: "{p} inizia più conversazioni di tutti ({pct}%).",
      replyTitle: "Velocità di risposta",
      reply2: "{p} di solito risponde entro {t1}, {q} entro {t2}.",
      replyEven: "Entrambi di solito rispondono entro {t1}.",
      replyNote:
        "È il tempo tipico; la media è più lunga perché alcune risposte arrivano ore dopo.",
      shiftTitle: "Allora e adesso",
      shiftSlower:
        "{p} risponde più lentamente che all'inizio: di solito entro {t2} adesso, entro {t1} all'inizio.",
      shiftFaster:
        "{p} risponde più velocemente che all'inizio: di solito entro {t2} adesso, entro {t1} all'inizio.",
      balanceTitle: "Chi scrive di più",
      balance: "{p} manda il {pct}% dei messaggi.",
      balanceLength:
        "I messaggi di {p} sono circa {ratio} volte più lunghi di quelli di {q}.",
      trendTitle: "Ultimamente",
      quieter:
        "La chat è più tranquilla di prima: circa {recent} messaggi a settimana negli ultimi tre mesi, {avg} in media.",
      busier:
        "La chat è più attiva che mai: circa {recent} messaggi a settimana negli ultimi tre mesi, {avg} in media.",
      silenceTitle: "Il silenzio più lungo",
      silence:
        "{days} giorni senza messaggi (dal {date}), finché {p} non ha riscritto.",
      nightTitle: "Nottambuli",
      night: "Il {pct}% dei messaggi viene mandato tra le 23 e le 4.",
      heatedTitle: "Quando si scalda",
      heated: "Lo scambio più acceso è stato il {date}: {n} messaggi in {dur}.",
      laughTitle: "Ridere insieme",
      laugh:
        "Il {pct}% dei messaggi ride (haha, 😂), soprattutto quelli di {p}.",
      warmTitle: "Affetto",
      warm: "{p} mostra più affetto: cuori o parole dolci nel {pct}% dei suoi messaggi.",
    },
    summary2:
      "{p} e {q} parlano soprattutto di {topics}. Il tono è per lo più {tone}.",
    summaryGroup:
      "Questo gruppo di {n} parla soprattutto di {topics}. Il tono è per lo più {tone}.",
    summaryTone2: "Il tono tra {p} e {q} è per lo più {tone}.",
    summaryToneGroup: "Il tono in questo gruppo di {n} è per lo più {tone}.",
    topicFallback: "{n} messaggi su questo il {date}.",
    highlight: "{date}, {p}: «{quote}»",
    unit: { min: ["un minuto", "{n} minuti"], h: ["un'ora", "{n} ore"] },
    answer: {
      intro: {
        into: "Da come vi scrivete, ecco cosa salta all'occhio:",
        arguments: "Chi argomenta meglio non si può contare, come litigate sì:",
        worried: "Ecco cosa mostra la chat stessa:",
        gift: "La chat dà qualche indizio:",
        effort: "In numeri:",
        better: "Cosa mostra la chat su come comunicate:",
        customNote: "Ecco cosa mostra la chat:",
        custom:
          "L'IA del tuo dispositivo non ha potuto rispondere in modo affidabile; ecco cosa dicono i numeri:",
      },
      giftHint:
        "Parlate soprattutto di {topics}; un regalo in questa direzione è un buon inizio.",
      outro:
        "Questo viene dal conteggio dell'intera chat e da alcuni estratti letti sul tuo dispositivo; l'analisi nel cloud ne legge molto di più.",
    },
  },
};

/** Fill {placeholders}; a missing value leaves its placeholder for tests to catch. */
export const fill = (template, values) =>
  template.replace(/\{(\w+)\}/g, (match, key) =>
    values[key] === undefined || values[key] === null
      ? match
      : String(values[key]),
  );
