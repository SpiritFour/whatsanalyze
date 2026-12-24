import type {
  ActiveDates,
  EmojiAnalysis,
  EmojiOverTimeAnalysis,
  FirstMessageAnalytics,
  Highlights,
  Message,
  MessagesPerMonth,
  TimeData,
  WordUsageAnalysis,
} from "./types";
import { getMostUsedEmojis } from "~/utils/wrapped/parsing/analyzer/emojiAnalyzer";
import { getWordUsage } from "~/utils/wrapped/parsing/analyzer/wordUsageAnalyzer";
import { getTimeData } from "~/utils/wrapped/parsing/analyzer/timeDeltaAnalyzer";
import { getActiveDates } from "~/utils/wrapped/parsing/analyzer/activeDatesAnalyzer";
import { getNumberOfMessagesPerMonth } from "~/utils/wrapped/parsing/analyzer/messagesPerMonthAnalyzer";
import JSZip from "jszip";
import * as whatsapp from "whatsapp-chat-parser";
import { z } from "zod";
import { getFirstMessages } from "~/utils/wrapped/parsing/analyzer/firstMessagesAnalyzer";
import { getEmojiOverTime } from "~/utils/wrapped/parsing/analyzer/emojiOverTimeAnalyzer";
import { getTargetYear } from "~/utils/wrapped/dateUtils";
import { isSystemMessage } from "~/utils/systemMessages";
import { getHighlights } from "~/utils/wrapped/highlights";
import { readZipChatText } from "~/utils/zipChatText";
import { isSignalExport } from "~/utils/messengers/signal";
import { pickChatFile } from "~/utils/messengers";
import { isLineExport, parseLineExport } from "~/utils/messengers/line";
import {
  isKakaoTalkExport,
  parseKakaoTalkExport,
} from "~/utils/messengers/kakaotalk";
import type { WrappedAiSlides } from "~/functions/src/ai/wrappedSlidesPrompt";
import { SYSTEM_AUTHOR } from "~/utils/systemMessages";

export interface ParserResult {
  getMostUsedEmojis: EmojiAnalysis;
  getNumberOfMessagesPerMonth: MessagesPerMonth;
  getWordUsage: WordUsageAnalysis;
  getTimeData: TimeData;
  getActiveDates: ActiveDates;
  getFirstMessages: FirstMessageAnalytics;
  getEmojiOverTime: EmojiOverTimeAnalysis;
  /**
   * The 2026 story's numbers. Missing from a story shared before they
   * existed, which then plays the slides that do without them.
   */
  getHighlights?: Highlights | null;
  /** The AI's cards, only in a story shared by someone who has them. */
  aiSlides?: WrappedAiSlides | null;
}

class Parser {
  private readonly schema: z.ZodType<ParserResult>;

  constructor() {
    this.schema = z.object({
      getMostUsedEmojis: z.custom<EmojiAnalysis>(),
      getNumberOfMessagesPerMonth: z.custom<MessagesPerMonth>(),
      getWordUsage: z.custom<WordUsageAnalysis>(),
      getTimeData: z.custom<TimeData>(),
      getActiveDates: z.custom<ActiveDates>(),
      getFirstMessages: z.custom<FirstMessageAnalytics>(),
      getEmojiOverTime: z.custom<EmojiOverTimeAnalysis>(),
      getHighlights: z.custom<Highlights | null>().optional(),
      aiSlides: z.custom<WrappedAiSlides | null>().optional(),
    }) as z.ZodType<ParserResult>;
  }

  async run(file: File): Promise<ParserResult> {
    const textData = await this.readFile(file);
    // Wrapped selects Signal chats on the page and sends messages instead.
    if (isSignalExport(textData)) throw new Error("signal_chat_not_selected");
    // LINE and KakaoTalk export one chat as text, read by their own parsers.
    const textExport = isLineExport(textData)
      ? parseLineExport
      : isKakaoTalkExport(textData)
        ? parseKakaoTalkExport
        : null;
    if (textExport) {
      const [chat] = textExport(textData);
      if (!chat) throw new Error("no_messages");
      // Wrapped reads notices authorless, as whatsapp-chat-parser gives them.
      return this.analyze(
        chat.messages.map((message: Message) =>
          message.author === SYSTEM_AUTHOR
            ? { ...message, author: null }
            : message,
        ),
      );
    }
    const messages = await whatsapp.parseString(textData, {
      parseAttachments: true,
    });
    return this.analyze(messages);
  }

  /**
   * The story for messages parsed already: a saved chat reopened from this
   * device (composables/useLibrary.ts), with no file to read.
   */
  analyze(messages: Message[]): ParserResult {
    const validMessages = this.filterValidMessages(messages);
    return {
      getMostUsedEmojis: getMostUsedEmojis(validMessages),
      getNumberOfMessagesPerMonth: getNumberOfMessagesPerMonth(validMessages),
      getWordUsage: getWordUsage(validMessages),
      getTimeData: getTimeData(validMessages),
      getActiveDates: getActiveDates(validMessages),
      getFirstMessages: getFirstMessages(validMessages),
      getEmojiOverTime: getEmojiOverTime(validMessages),
      getHighlights: getHighlights(validMessages) as Highlights | null,
    };
  }

  serialize(data: ParserResult): string {
    return JSON.stringify(data);
  }

  deserialize(serializedData: string): ParserResult {
    const parsedData: unknown = JSON.parse(serializedData);
    return this.schema.parse(parsedData);
  }

  private async readFile(file: File): Promise<string> {
    if (file.name.toLowerCase().endsWith(".zip")) {
      // Only the chat's own entry: an export with media is gigabytes, too
      // big to load whole on a phone.
      const text = await readZipChatText(file);
      if (text !== null) return text;
      const arrayBuffer = await file.arrayBuffer();
      const zip = await JSZip.loadAsync(arrayBuffer);
      // Picked as everywhere else: an attachment can be a .txt too, even
      // another chat's export sent in this one.
      const chat = pickChatFile(Object.keys(zip.files));
      if (chat) return await zip.file(chat)!.async("text");
    }
    // Some phones hand over a .txt with no type at all.
    if (file.type === "text/plain" || /\.(?:txt|jsonl|csv)$/i.test(file.name)) {
      return await file.text();
    }
    throw new Error("Unsupported file type");
  }

  private filterValidMessages(messages: Message[]): Message[] {
    const ignoredMessagePatterns = [/is a contact\.$/i];

    const nonIgnored = messages.filter((msg) => {
      if (msg.author === null) return false;
      if (isSystemMessage(msg.message)) return false;
      const normalizedMessage = msg.message.replace(/\u200e/g, "").trim();
      return !ignoredMessagePatterns.some((pattern) =>
        pattern.test(normalizedMessage),
      );
    });

    const targetYear = getTargetYear();
    const inTargetYear = nonIgnored.filter(
      (msg) => msg.date.getFullYear() === targetYear,
    );

    if (inTargetYear.length > 0) {
      return inTargetYear;
    }

    // If no messages match target year (e.g. test chats or older exports),
    // use messages from the latest year present in the chat so slides render
    const years = nonIgnored.map((msg) => msg.date.getFullYear());
    if (years.length > 0) {
      // Not Math.max(...years): spread, a long chat overflows the stack.
      const latestYear = years.reduce((a, b) => (b > a ? b : a));
      return nonIgnored.filter((msg) => msg.date.getFullYear() === latestYear);
    }

    return nonIgnored;
  }
}

export const parser = new Parser();
