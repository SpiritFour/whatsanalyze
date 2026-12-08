/**
 * "Ask your chat"'s search, off the main thread: the index is built once
 * per chat ("load"), then each question is classified and its excerpts
 * picked ("ask"). Everything it gets is already anonymized (buildDigest's
 * `messages`) and nothing leaves the device from here. See search.js.
 */
import { askChat, prepareChat } from "./search.js";

let chat = null;

self.onmessage = ({ data }) => {
  const { id, type } = data;
  try {
    if (type === "load") {
      chat = prepareChat(data.messages, data.sample);
      self.postMessage({ id, ok: true });
    } else if (type === "ask") {
      if (!chat) throw new Error("not_loaded");
      self.postMessage({
        id,
        ok: true,
        result: askChat(chat, data.question, data.maxChars),
      });
    }
  } catch (error) {
    self.postMessage({ id, ok: false, error: String(error?.message ?? error) });
  }
};
