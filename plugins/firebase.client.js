import { initializeApp } from "firebase/app";
import { ignoreChunkError } from "./chunk-error-reload.client";

// Functions and Firestore load the first time something uses them, so a page
// that never calls a function or writes a document never downloads them.
// If a deploy took that script away, only the call fails (its caller shows
// the error) and the next call tries again: reloading would drop the open
// chat and analysis.
const keepPage = (error) => {
  ignoreChunkError(error);
  throw error;
};

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig();
  const app = initializeApp(config.public.firebase);

  let functionsSdk;
  const loadFunctions = () =>
    (functionsSdk ??= import("firebase/functions").then((sdk) => {
      const functions = sdk.getFunctions(app);
      if (config.public.firebase.functionsEmulatorPort) {
        sdk.connectFunctionsEmulator(
          functions,
          "127.0.0.1",
          config.public.firebase.functionsEmulatorPort,
        );
      }
      return { httpsCallable: sdk.httpsCallable, functions };
    })).catch((error) => {
      functionsSdk = null;
      keepPage(error);
    });

  return {
    provide: {
      firebase: {
        /** Calls a callable function; `options` as httpsCallable's (timeout). */
        async callFunction(name, data, options) {
          const { httpsCallable, functions } = await loadFunctions();
          return httpsCallable(functions, name, options)(data);
        },
        // Team review only. The callable receives the Firebase ID token
        // through the existing SDK. Reviewer sessions never persist on disk.
        async signInReviewer() {
          const {
            getAuth,
            setPersistence,
            inMemoryPersistence,
            GoogleAuthProvider,
            signInWithPopup,
          } = await import("firebase/auth").catch(keepPage);
          const auth = getAuth(app);
          await setPersistence(auth, inMemoryPersistence);
          await signInWithPopup(auth, new GoogleAuthProvider());
          return () => auth.signOut();
        },
        /** Adds a document to a collection; a Date is stored as a Timestamp. */
        async addDoc(path, data) {
          const { addDoc, collection, getFirestore } =
            await import("firebase/firestore/lite").catch(keepPage);
          return addDoc(collection(getFirestore(app), path), data);
        },
      },
      /** The Functions instance, for httpsCallable's extras (streaming). */
      functions: () => loadFunctions().then((sdk) => sdk.functions),
    },
  };
});
