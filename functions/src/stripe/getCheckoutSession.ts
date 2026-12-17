import { HttpsError, onCall } from "firebase-functions/https";
import { getStripe, stripeSecretKey, validateOrigin } from "./common";
import * as logger from "firebase-functions/logger";
import { appEntitlementSecret } from "../ai/credentials";
import { checkoutLink } from "../refunds/receipts";
import { watchWarningRefunds } from "../refunds/warningPolicy";

// we use this in the FE to automatically login the user when they get redirected back from strip to us
// strip redirects them with a sessionid; with this endpoint here we can retrieve the customer info and use it to login
export const getCheckoutSession = onCall(
  { secrets: [stripeSecretKey, appEntitlementSecret] },
  async (request) => {
    const stripe = getStripe();

    validateOrigin(request.rawRequest.get("origin"));

    const { sessionId } = request.data;

    if (!sessionId || typeof sessionId !== "string") {
      throw new HttpsError("invalid-argument", "sessionId is required");
    }

    try {
      const session = await stripe.checkout.sessions.retrieve(sessionId, {
        expand: ["line_items", "payment_intent.latest_charge.refunds"],
      });
      const intent = session.payment_intent;
      const charge = typeof intent === "object" ? intent?.latest_charge : null;
      const refunded =
        session.mode === "payment" &&
        typeof charge === "object" &&
        charge?.refunded &&
        charge.refunds?.data.some(
          (refund) =>
            refund.status === "succeeded" && refund.amount === charge.amount,
        );
      const receipt = refunded
        ? undefined
        : await checkoutLink(session, stripe);

      const checkRefund =
        !receipt &&
        !refunded &&
        session.mode === "payment" &&
        (await watchWarningRefunds(session.livemode));

      // Only what the frontend needs to log the customer in and confirm the
      // payment. The session itself carries the billing address, phone number
      // and payment details, and anyone holding a session id can call this.
      return {
        mode: session.mode,
        payment_status: refunded ? "refunded" : session.payment_status,
        ...(receipt ? { refundToken: receipt.token } : {}),
        ...(checkRefund ? { checkRefund: true } : {}),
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
