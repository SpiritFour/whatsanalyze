/**
 * The phone's share sheet over a story. iOS passes the tap that dismisses it
 * on to the page, where it stepped the story back a slide. The tap can come
 * just before the browser says the sheet is closed, or just after.
 */
const GRACE_MS = 700;

let open = false;
let until = 0;

const closed = () => {
  open = false;
  until = performance.now() + GRACE_MS;
};

/** `navigator.share`, inside the tap: nothing is awaited before it. */
export async function openShareSheet(
  data: Parameters<Navigator["share"]>[0],
): Promise<void> {
  open = true;
  try {
    await navigator.share(data);
  } finally {
    closed();
  }
}

/**
 * Whether a tap on the story belongs to the sheet. Only the first one while
 * the sheet counts as open: a browser that never reports it closed must not
 * hold the story.
 */
export function isShareSheetTap(): boolean {
  if (open) {
    closed();
    return true;
  }
  return performance.now() < until;
}
