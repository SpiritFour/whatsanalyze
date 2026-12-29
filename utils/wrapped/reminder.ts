import { nextFreeUploadAt } from "~/stores/wrapped/uploadAccessStore";

/**
 * Queues one email for when the free daily analysis is back. The
 * sendWrappedReminders function mails it and deletes the document, so the
 * address is not kept past that one email.
 */
export async function requestFreeUploadReminder(
  email: string,
  locale: string,
): Promise<void> {
  await useNuxtApp().$firebase.addDoc("wrappedReminders", {
    email,
    locale,
    notifyAt: nextFreeUploadAt(),
  });
}
