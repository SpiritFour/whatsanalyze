import { z } from "zod";

/**
 * What the share picture of an AI reading is drawn from, and the prompt for
 * it. Kept apart from the function (shareImage.ts) so the browser can import
 * the limits and the tests can check the prompt, without Node or Firebase.
 *
 * The browser sends only a few lines of the reading, still in placeholders
 * ("Person A"), never the real names: the picture is of the chat's cast as
 * roles ("the planner", "the joker"), not of anyone in it.
 */

export const MAX_IMAGE_PEOPLE = 8;
export const MAX_IMAGE_TOPICS = 5;

const PLACEHOLDER = /\bPerson ([A-Z]{1,2})\b/g;

export const imageCardSchema = z.object({
  vibe: z.string().min(1).max(60),
  people: z
    .array(
      z.object({
        alias: z.string().regex(/^Person [A-Z]{1,2}$/),
        role: z.string().min(1).max(60),
      }),
    )
    .min(1)
    .max(MAX_IMAGE_PEOPLE),
  topics: z.array(z.string().min(1).max(80)).max(MAX_IMAGE_TOPICS),
  /** One memorable moment, for the scene. Optional. */
  highlight: z.string().max(300).nullish(),
});

export type ImageCard = z.infer<typeof imageCardSchema>;

/** Drop anything that could be read as an instruction or break a line. */
const clean = (text: string) =>
  text
    .replace(/[\r\n\t]+/g, " ")
    .replace(/["“”]/g, "'")
    .trim();

/**
 * The image prompt. Placeholders become the person's role, so the model
 * never sees (or paints) "Person A", and a highlight reads as a scene.
 */
export function buildImagePrompt(card: ImageCard): string {
  const roles = new Map(card.people.map((p) => [p.alias, clean(p.role)]));
  const asRole = (text: string) =>
    clean(text).replace(PLACEHOLDER, (match) =>
      roles.has(match) ? `the ${roles.get(match)}` : "someone",
    );

  const cast = card.people
    .map((p, i) => `${i + 1}. ${clean(p.role)}`)
    .join("\n");
  const topics = card.topics.map(asRole).join("; ");
  const highlight = card.highlight ? asRole(card.highlight) : "";

  return [
    "A single illustration for a group chat's share card: a warm, playful, slightly exaggerated cartoon scene, like a modern editorial illustration or an animated film still. Rich colours, soft light, lots of small funny details.",
    `The cast is ${card.people.length} invented cartoon characters, each one a caricature of a role in the chat, shown through pose, outfit and props:\n${cast}`,
    `The chat's vibe, which sets the mood of the scene: ${clean(card.vibe)}.`,
    topics ? `Props and setting hint at what they talk about: ${topics}.` : "",
    highlight
      ? `If it fits, the scene can nod to this moment, playfully: ${highlight}`
      : "",
    [
      "Rules:",
      "- The characters are invented and stylised. Never photorealistic, never a real or famous person.",
      "- Everyone is clearly an adult. Nothing sexual, violent, cruel or humiliating: the joke is affectionate.",
      "- No text anywhere: no letters, words, numbers, captions, speech bubbles, logos, signs or watermarks.",
      "- Portrait format. Keep the top fifth calm and simple (sky, wall, soft background), a caption goes there.",
    ].join("\n"),
  ]
    .filter(Boolean)
    .join("\n\n");
}
