import { estimatePages, measureChat } from "~/utils/courtPages";

const chat = Array.from({ length: 1000 }, (_, index) => ({
  author: "Alex",
  message: index % 2 ? "ok" : "a message of a few more words than that",
  date: new Date(2025, 0, 1, 0, index),
}));

describe("the page estimate", () => {
  it("covers the cover, the messages, the months and the declaration", () => {
    const measured = measureChat(chat);
    // 1000 one-line rows, about 41 a page
    expect(
      estimatePages(measured, chat, { first: 0, last: 999 }),
    ).toBeGreaterThan(25);
    expect(estimatePages(measured, chat, { first: 5, last: 5 })).toBe(4);
  });

  it("is left out where photos decide the length", () => {
    const withPhoto = [
      ...chat,
      {
        author: "Alex",
        message: "a.jpg (file attached)",
        date: new Date(2025, 0, 2),
        attachment: { fileName: "a.jpg" },
      },
    ];
    const measured = measureChat(withPhoto, "a4", [{ name: "media/a.jpg" }]);
    expect(estimatePages(measured, withPhoto, { first: 0, last: 1000 })).toBe(
      null,
    );
    expect(
      estimatePages(measured, withPhoto, { first: 0, last: 999 }),
    ).not.toBe(null);
  });
});
