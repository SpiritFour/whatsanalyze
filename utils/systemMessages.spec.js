import { isSystemMessage, markSystemMessages } from "./systemMessages";

describe("isSystemMessage", () => {
  it.each([
    [
      "en",
      "Messages and calls are end-to-end encrypted. No one outside of this chat, not even WhatsApp, can read or listen to them.",
    ],
    [
      "de",
      "‎Nachrichten und Anrufe sind Ende-zu-Ende-verschlüsselt. Niemand außerhalb dieses Chats kann sie lesen oder anhören, nicht einmal WhatsApp.",
    ],
    ["es", "Los mensajes y las llamadas están cifrados de extremo a extremo."],
    ["fr", "Les messages et les appels sont chiffrés de bout en bout."],
    ["pt-BR", "As mensagens e chamadas são criptografadas de ponta a ponta."],
    ["pt-PT", "As mensagens e as chamadas são encriptadas ponta a ponta."],
    ["it", "I messaggi e le chiamate sono crittografati end-to-end."],
  ])("detects the %s encryption notice", (_locale, message) => {
    expect(isSystemMessage(message)).toBe(true);
  });

  it("leaves normal messages alone", () => {
    expect(isSystemMessage("Hallo, wie geht es dir?")).toBe(false);
    expect(isSystemMessage("")).toBe(false);
    expect(isSystemMessage(undefined)).toBe(false);
  });
});

describe("markSystemMessages", () => {
  it("relabels the notice iOS attributes to the chat partner", () => {
    const messages = [
      {
        author: "Sebastian Fellner",
        message:
          "‎Nachrichten und Anrufe sind Ende-zu-Ende-verschlüsselt. Niemand außerhalb dieses Chats kann sie lesen oder anhören, nicht einmal WhatsApp.",
      },
      { author: "Sebastian Fellner", message: "Hallo" },
    ];

    markSystemMessages(messages);

    expect(messages.map((m) => m.author)).toEqual([
      "System",
      "Sebastian Fellner",
    ]);
  });

  it("relabels every message the parser leaves without an author", () => {
    const messages = [
      { author: null, message: 'John Doe changed the group name to "Test"' },
      { author: "John Doe", message: "Hi" },
    ];

    markSystemMessages(messages);

    expect(messages.map((m) => m.author)).toEqual(["System", "John Doe"]);
  });

  it("relabels a group's own events, which iOS writes under the group's name", () => {
    const messages = [
      {
        author: "Hiking crew",
        message:
          "\u200eMessages and calls are end-to-end encrypted. Only people in this chat can read them.",
      },
      {
        author: "Hiking crew",
        message: '\u200eMia Roth created group "Hiking crew"',
      },
      { author: "Hiking crew", message: "\u200eMia Roth added Noah Weber" },
      { author: "Mia Roth", message: "Who is in for Saturday?" },
      { author: "Noah Weber", message: "\u200eimage omitted" },
      { author: "Hiking crew", message: "\u200eNoah Weber left" },
    ];

    markSystemMessages(messages);

    expect(messages.map((m) => m.author)).toEqual([
      "System",
      "System",
      "System",
      "Mia Roth",
      "Noah Weber",
      "System",
    ]);
  });

  it("keeps the chat partner who got the notice in a chat between two", () => {
    const messages = [
      {
        author: "Mia Roth",
        message: "\u200eMessages and calls are end-to-end encrypted.",
      },
      { author: "Mia Roth", message: "\u200eimage omitted" },
      { author: "Mia Roth", message: "Look at this!" },
    ];

    markSystemMessages(messages);

    expect(messages.map((m) => m.author)).toEqual([
      "System",
      "Mia Roth",
      "Mia Roth",
    ]);
  });

  it("doesn't count WhatsApp's Meta AI as a participant", () => {
    const messages = [
      { author: "Noah Weber", message: "@Meta AI sum this chat up" },
      { author: "Meta AI", message: "Here is a summary of the chat…" },
    ];

    markSystemMessages(messages);

    expect(messages.map((m) => m.author)).toEqual(["Noah Weber", "System"]);
  });
});
