import registerPromiseWorker from "promise-worker/register";
import { parser } from "~/utils/wrapped/parsing";
import type { Message } from "~/utils/wrapped/parsing/types";

registerPromiseWorker(async (input: File | { messages: Message[] }) => {
  if (input instanceof File) return parser.run(input);
  // A saved chat, parsed by the site's own parser.
  return parser.analyze(input.messages);
});
