import type Stripe from "stripe";

/**
 * A yearly plan is one year, then the monthly plan: German law doesn't allow
 * renewing a consumer for a second fixed year (§ 309 Nr. 9 BGB). Checkout
 * can't sell that, so the paid subscription gets a schedule that swaps the
 * price when the year ends; the month is then billed as an ordinary cycle.
 * Safe to run again when Stripe redelivers the invoice.
 */
export async function continueMonthly(
  stripe: Stripe,
  subscriptionId: string,
  monthlyPrice: string,
) {
  const subscription = await stripe.subscriptions.retrieve(subscriptionId);
  // Cancelled before this ran: nothing to continue.
  if (
    subscription.status !== "active" ||
    subscription.cancel_at_period_end ||
    subscription.cancel_at
  )
    return;
  const attached = subscription.schedule;
  const schedule = attached
    ? await stripe.subscriptionSchedules.retrieve(
        typeof attached === "string" ? attached : attached.id,
      )
    : await stripe.subscriptionSchedules.create({
        from_subscription: subscriptionId,
      });
  if (schedule.phases.length > 1) return;

  const [year] = schedule.phases;
  const { price } = year.items[0];
  await stripe.subscriptionSchedules.update(schedule.id, {
    end_behavior: "release",
    phases: [
      {
        items: [
          { price: typeof price === "string" ? price : price.id, quantity: 1 },
        ],
        start_date: year.start_date,
        end_date: year.end_date,
      },
      {
        items: [{ price: monthlyPrice, quantity: 1 }],
        duration: { interval: "month", interval_count: 1 },
        proration_behavior: "none",
      },
    ],
  });
}

/** Ends a subscription with its paid period, scheduled or not. */
export async function endWithPeriod(
  stripe: Stripe,
  subscription: Stripe.Subscription,
) {
  // Stripe refuses to cancel while a schedule decides what comes next.
  const { schedule } = subscription;
  if (schedule)
    await stripe.subscriptionSchedules.release(
      typeof schedule === "string" ? schedule : schedule.id,
    );
  return stripe.subscriptions.update(subscription.id, {
    cancel_at_period_end: true,
  });
}
