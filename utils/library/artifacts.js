import { STORES, request, transact } from "./database";
import { newId } from "./chats";

/**
 * What a saved chat gathers over time, one record each: AI readings and coach
 * conversations now, notes, pinned messages and purchases later
 * (docs/saved-chats.md). An artifact belongs to one chat and is forgotten
 * with it.
 *
 * `data` is plain JSON: it goes into backups as JSON, so a Date or a Vue
 * proxy has no business in it.
 */

/** A chat's artifacts, newest first, optionally of one kind only. */
export async function listArtifacts(chatId, kind) {
  const all = await transact([STORES.artifacts], "readonly", (tx) =>
    request(tx.objectStore(STORES.artifacts).index("chatId").getAll(chatId)),
  );
  return (Array.isArray(all) ? all : [])
    .filter((artifact) => artifact && (!kind || artifact.kind === kind))
    .sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
}

/**
 * Add an artifact to a saved chat. Resolves with it, or with null when the
 * chat is no longer saved: a reading that finishes after "Don't keep" must not
 * be left behind with nothing to belong to.
 */
export async function addArtifact(chatId, kind, data, options = {}) {
  const { now = Date.now(), ref = null } = options;
  const artifact = {
    id: newId(),
    chatId,
    kind,
    ref,
    createdAt: now,
    updatedAt: now,
    data,
  };
  return transact([STORES.chats, STORES.artifacts], "readwrite", async (tx) => {
    const chat = await request(tx.objectStore(STORES.chats).get(chatId));
    if (!chat) return null;
    tx.objectStore(STORES.artifacts).put(artifact);
    return artifact;
  });
}

/**
 * Add or replace the one artifact of this kind and `ref` on a chat, such as
 * the coach conversation that goes with one reading. Null when the chat is
 * gone.
 */
export async function keepArtifact(chatId, kind, ref, data, options = {}) {
  const { now = Date.now() } = options;
  return transact([STORES.chats, STORES.artifacts], "readwrite", async (tx) => {
    const chat = await request(tx.objectStore(STORES.chats).get(chatId));
    if (!chat) return null;
    const store = tx.objectStore(STORES.artifacts);
    const all = await request(store.index("chatId").getAll(chatId));
    const known = (Array.isArray(all) ? all : []).find(
      (a) => a && a.kind === kind && a.ref === ref,
    );
    const artifact = known
      ? { ...known, data, updatedAt: now }
      : {
          id: newId(),
          chatId,
          kind,
          ref,
          createdAt: now,
          updatedAt: now,
          data,
        };
    store.put(artifact);
    return artifact;
  });
}

/**
 * Note that a tool made something from a saved chat: which tool and a few
 * plain facts about the result (a PDF's version and days, a Wrapped year).
 * Never the export, its media or the result itself. Making the same thing
 * again moves its one record to now instead of adding a second.
 */
export const recordActivity = (chatId, tool, detail = {}, options) =>
  keepArtifact(
    chatId,
    "activity",
    `${tool}:${JSON.stringify(detail)}`,
    { tool, ...detail },
    options,
  );

/**
 * Merge fields into one artifact's data, such as the vote on a reading.
 * Null when it is gone.
 */
export async function updateArtifactData(id, fields, options = {}) {
  const { now = Date.now() } = options;
  return transact([STORES.artifacts], "readwrite", async (tx) => {
    const store = tx.objectStore(STORES.artifacts);
    const known = await request(store.get(id));
    if (!known) return null;
    const artifact = {
      ...known,
      data: { ...known.data, ...fields },
      updatedAt: now,
    };
    store.put(artifact);
    return artifact;
  });
}

/** Put artifacts back as they were, e.g. from a backup. */
export async function putArtifacts(artifacts) {
  if (!artifacts.length) return;
  await transact([STORES.artifacts], "readwrite", (tx) => {
    const store = tx.objectStore(STORES.artifacts);
    for (const artifact of artifacts) store.put(artifact);
  });
}
