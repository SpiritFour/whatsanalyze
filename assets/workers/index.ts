import PromiseWorker from "promise-worker";
import ParsingWorker from "./parsing.worker?worker";
import type { ParserResult } from "~/utils/wrapped/parsing";
import type { Message } from "~/utils/wrapped/parsing/types";

// Started on the first chat, not on import: prefetching the page that
// imports this must not download and start the parser.
let parsingWorker: PromiseWorker | undefined;
const worker = () => (parsingWorker ??= new PromiseWorker(new ParsingWorker()));

export const sendFile = (file: File) =>
  worker().postMessage<ParserResult, File>(file);

/** A saved chat's messages, analyzed off the main thread like an upload. */
export const sendMessages = (messages: Message[]) =>
  worker().postMessage<ParserResult, { messages: Message[] }>({
    messages,
  });
