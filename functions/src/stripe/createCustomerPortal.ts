import { HttpsError, onCall } from "firebase-functions/https";
import {
  ensureSameOrigin,
  getStripe,
  stripeSecretKey,
  validateOrigin,
} from "./common";
import * as logger from "firebase-functions/logger";
import { findSubscription } from "./verifySubscription";

export const createCustomerPortal = onCall(
  { secrets: [stripeSecretKey] },
  async (request) => {
    const stripe = getStripe();

    const origin = validateOrigin(request.rawRequest.get("origin"));

    const { subscriptionId, email, returnUrl } = request.data;

    if (!subscriptionId || typeof subscriptionId !== "string") {
      throw new HttpsError("invalid-argument", "subscriptionId is required");
    }

    if (!email || typeof email !== "string") {
      throw new HttpsError("invalid-argument", "email is required");
    }

    try {
      const data = await findSubscription(email, subscriptionId);
      if (!data) {
        throw new HttpsError("not-found", "Subscription not found");
      }

      const customerId = data.customerId as string | undefined;

      if (!customerId) {
        throw new HttpsError("failed-precondition", "Customer ID missing");
      }

      const defaultReturnUrl = `${origin}/subscribe?token=${subscriptionId}&email=${encodeURIComponent(
        email,
      )}`;

      const portalSession = await stripe.billingPortal.sessions.create({
        customer: customerId,
        return_url:
          ensureSameOrigin(returnUrl, origin, "returnUrl") || defaultReturnUrl,
      });
      return { url: portalSession.url };
    } catch (error: any) {
      logger.error("Error creating customer portal session:", error);
      if (error instanceof HttpsError) {
        throw error;
      }
      throw new HttpsError("internal", error.message);
    }
  },
);
