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
