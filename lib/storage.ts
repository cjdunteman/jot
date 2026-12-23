export const CONTENT_STORAGE_KEY = "content";

export type StoredDocument = {
  type: "doc";
  content?: unknown;
  [key: string]: unknown;
};

export function parseStoredDocument(raw: string | null): StoredDocument | null {
  if (!raw) {
    return null;
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }

    const document = parsed as StoredDocument;
    if (document.type !== "doc") {
      return null;
    }

    return document;
  } catch {
    return null;
  }
}

export function loadStoredDocument(
  storage: Pick<Storage, "getItem"> | null | undefined = typeof window === "undefined"
    ? null
    : window.localStorage,
): StoredDocument | null {
  if (!storage) {
    return null;
  }

  try {
    return parseStoredDocument(storage.getItem(CONTENT_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function saveStoredDocument(
  document: unknown,
  storage: Pick<Storage, "setItem"> | null | undefined = typeof window === "undefined"
    ? null
    : window.localStorage,
): boolean {
  if (!storage) {
    return false;
  }

  try {
    storage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(document));
    return true;
  } catch {
    return false;
  }
}
