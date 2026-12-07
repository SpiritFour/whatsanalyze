import { chatMessenger } from "./supported";

describe("chatMessenger", () => {
  it("names the importer's app", () => {
    expect(chatMessenger({ messenger: "signal" })).toBe("signal");
    expect(chatMessenger({ messenger: "facebook-messenger" })).toBe(
      "facebook-messenger",
    );
  });

  it("counts an export without a messenger as WhatsApp", () => {
    expect(chatMessenger({ messages: [] })).toBe("whatsapp");
    expect(chatMessenger(null)).toBe("whatsapp");
    expect(chatMessenger(undefined)).toBe("whatsapp");
  });
});
