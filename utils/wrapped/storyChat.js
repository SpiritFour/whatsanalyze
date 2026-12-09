import { participantMessages } from "~/utils/utils";

/**
 * Whether saved messages are the chat a Wrapped story was made from: the
 * same people, each writing in the story's year. After a reload the picture
 * reads the chat saved on this device (the tab's active one in the library),
 * and another tool may have opened a different chat in this tab since:
 * that one must not draw this story's picture.
 *
 * @param {{ author?: string | null, date: Date | string | number }[]} messages
 * @param {{ year: number, peopleCount: number, people: { name: string }[] }} story
 * @returns {boolean}
 */
export function isStoryChat(messages, story) {
  if (!messages?.length || !story?.people?.length) return false;
  const authors = new Set(
    participantMessages(messages)
      .filter((m) => new Date(m.date).getFullYear() === story.year)
      .map((m) => m.author.trim()),
  );
  return (
    authors.size === story.peopleCount &&
    story.people.every((person) => authors.has(person.name.trim()))
  );
}
