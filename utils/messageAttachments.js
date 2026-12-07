/** A chat message may carry an album. WhatsApp and older saved chats use
 * just the original, singular attachment field. */
export function messageAttachments(message) {
  const files = message.attachment?.fileName ? [message.attachment] : [];
  if (message.additionalAttachments) {
    files.push(
      ...message.additionalAttachments.filter((file) => file?.fileName),
    );
  }
  return files;
}

/** Remove the generated attachment line while keeping any caption. */
export function withoutAttachmentMarker(message, fileName) {
  if (!fileName || !message.startsWith("<attached: ")) return message;
  const newline = message.indexOf("\n");
  const marker = newline === -1 ? message : message.slice(0, newline);
  if (!marker.endsWith(` ${fileName}>`)) return message;
  return newline === -1 ? "" : message.slice(newline + 1);
}
