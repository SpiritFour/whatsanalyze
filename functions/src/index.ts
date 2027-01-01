/**
 * Every Cloud Function the site runs.
 *
 * Stripe sells and renews; PayPal is a single read-only endpoint left over
 * from what was sold before the move, kept only so those customers can still
 * log in. See src/paypal/verifyPaypalSubscription.ts.
 */

import { setGlobalOptions } from "firebase-functions";

// For cost control, cap how many containers may run at once. A spike is then
// served slowly rather than expensively. Per function, and overridable with
// `maxInstances` in a function's own options.
setGlobalOptions({ maxInstances: 1 });

export { stripeWebhook } from "./stripe/webhook";
export { getCheckoutSession } from "./stripe/getCheckoutSession";
export { createCheckoutSession } from "./stripe/createCheckoutSession";
export { createCustomerPortal } from "./stripe/createCustomerPortal";
export { verifySubscription } from "./stripe/verifySubscription";
export { resendSubscriptionId } from "./stripe/resendSubscriptionId";

export {
  submitWithdrawal,
  confirmWithdrawal,
} from "./withdrawal/submitWithdrawal";
export {
  submitCancellation,
  confirmCancellation,
} from "./cancellation/submitCancellation";
export { deleteExpiredWithdrawals } from "./withdrawal/retention";
export { testerFeedback } from "./tester/testerFeedback";

export { verifyPaypalSubscription } from "./paypal/verifyPaypalSubscription";

export { sendWrappedReminders } from "./wrappedReminders";
export { sendQueuedMail } from "./sendMail";

export { analyzeChatAi, coachChatAi, getAiAllowance } from "./ai/analyzeChatAi";
export { createShareImage } from "./ai/shareImage";
export { createWrappedSlides } from "./ai/wrappedSlides";
export {
  publishSharePicture,
  sharePicture,
  deleteExpiredSharePictures,
} from "./ai/sharePicture";

// The iOS app: Pro from the website, unlocked by email code (app/unlock.ts).
export {
  requestAppUnlockCode,
  verifyAppUnlockCode,
  refreshAppEntitlement,
} from "./app/unlock";
