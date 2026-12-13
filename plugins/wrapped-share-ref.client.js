import {
  rememberArrival,
  rememberPickedArm,
} from "~/utils/wrapped/pictureTest";

// Wrapped's picture test (utils/wrapped/pictureTest.js): the tag of the
// shared link a visit came in on, and a team member's pick of a group. Read
// here, as the app starts: a prerendered page first takes over at its own
// path without the query, and gets the query back only after hydration, too
// late for a page's onMounted.
export default defineNuxtPlugin(() => {
  rememberArrival(window.location.search);
  rememberPickedArm(window.location.search);
});
