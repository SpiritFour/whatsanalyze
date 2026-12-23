import { HttpsError, onCall } from "firebase-functions/https";
import { getStripe, stripeSecretKey, validateOrigin } from "./common";
import { digest } from "../fraud/outcomes";
import * as logger from "firebase-functions/logger";

// we use this in the FE to automatically login the user when they get redirected back from strip to us
// strip redirects them with a sessionid; with this endpoint here we can retrieve the customer info and use it to login
export const getCheckoutSession = onCall(
  { secrets: [stripeSecretKey] },
  async (request) => {
    const stripe = getStripe();

    validateOrigin(request.rawRequest.get("origin"));

    const { sessionId } = request.data;

    if (!sessionId || typeof sessionId !== "string") {
      throw new HttpsError("invalid-argument", "sessionId is required");
    }

    try {
      const session = await stripe.checkout.sessions.retrieve(sessionId, {
        expand: ["payment_intent.latest_charge.refunds"],
      });
      // Only a completed full warning refund blocks a fresh PDF unlock.
      // Checkout itself can still say "paid" after a refund.
      const intent = session.payment_intent;
      const charge = typeof intent === "object" ? intent?.latest_charge : null;
      const refunded =
        session.mode === "payment" &&
        intent &&
        typeof intent === "object" &&
        typeof charge === "object" &&
        charge?.refunded &&
        charge.refunds?.data.some(
          (r) =>
            r.status === "succeeded" &&
            r.amount === charge.amount &&
            r.metadata?.wa_refund === digest(intent.id),
        );

      // Only what the frontend needs to log the customer in and confirm the
      // payment. The session itself carries the billing address, phone number
      // and payment details, and anyone holding a session id can call this.
      return {
        mode: session.mode,
        // What a one-time payment bought; none on the full PDF's.
        product: session.metadata?.product,
        payment_status: refunded ? "refunded" : session.payment_status,
        subscription:
          typeof session.subscription === "string"
            ? session.subscription
            : session.subscription?.id,
        customer_details: {
          email: session.customer_details?.email,
          name: session.customer_details?.name,
        },
      };
    } catch {
      logger.error("Error retrieving checkout session");
      throw new HttpsError("internal", "Checkout unavailable");
    }
  },
);
