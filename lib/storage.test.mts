import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { parseStoredDocument } from "./storage.ts";

describe("parseStoredDocument", () => {
  it("returns a TipTap document when the stored JSON is valid", () => {
    const raw = JSON.stringify({
      type: "doc",
      content: [{ type: "paragraph", content: [{ type: "text", text: "Hello" }] }],
    });

    assert.deepEqual(parseStoredDocument(raw), {
      type: "doc",
      content: [{ type: "paragraph", content: [{ type: "text", text: "Hello" }] }],
    });
  });

  it("rejects malformed JSON instead of throwing", () => {
    assert.equal(parseStoredDocument("{not-json"), null);
  });

  it("rejects JSON that is not a document", () => {
    assert.equal(parseStoredDocument(JSON.stringify({ type: "paragraph" })), null);
    assert.equal(parseStoredDocument(JSON.stringify(["doc"])), null);
    assert.equal(parseStoredDocument(null), null);
  });
});
