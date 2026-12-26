// The file names and error messages the pages check before the importer is
// loaded: they ship with every page, the importer only once a chat is dropped.

/** Thrown when someone closes the "which chat?" dialog without picking. */
export const NO_CHAT_CHOSEN = "no_chat_chosen";

/** Signal's export names its chat file this, in a folder of its own. */
export const SIGNAL_FILE = /(?:^|\/)main\.jsonl$/i;
export const TELEGRAM_FILE = /(?:^|\/)result\.json$/i;
export const TELEGRAM_JSON_REQUIRED = "telegram_json_required";
export const TELEGRAM_HTML = /(?:^|\/)(?:messages\d*|export_results)\.html$/i;
export const META_HTML = /(?:^|\/)message_\d+\.html$/i;
export const META_JSON_REQUIRED = "meta_json_required";

/** Thrown for a picked file that is no text and no zip: a picture, a voice note, a PDF. */
export const UNSUPPORTED_FILE_TYPE = "unsupported_file_type";
