// The raw message stays out of analytics: JSZip puts the file's name, which is
// the contact's, in some errors, and JSON.parse quotes the text it choked on.
const CODES = [
  [/^(telegram|meta)_json_required$/, "json_required"],
  [/^signal_chat_not_selected$/, "signal_chat_not_selected"],
  [/unsupported[ _]file[ _]type/i, "unsupported_file_type"],
  [/no chat export found|no_chat_file|empty_zip/i, "no_chat_in_zip"],
  [/^no_messages$/, "no_messages"],
  [/json|unexpected token/i, "invalid_json"],
  [/memory|allocation|string length|call stack/i, "out_of_memory"],
  [/zip|central directory/i, "unreadable_zip"],
  [/could not be read|i\/o|permission/i, "unreadable_file"],
];

/** Why a Wrapped upload failed, as one of a fixed set of codes for analytics. */
export const uploadErrorCode = (error) => {
  const message = String(error?.message ?? "");
  return CODES.find(([pattern]) => pattern.test(message))?.[1] ?? "other";
};
