import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { documentToMarkdown } from "./markdown.ts";

describe("documentToMarkdown", () => {
  it("serializes headings, marks, lists, and code blocks", () => {
    const markdown = documentToMarkdown({
      type: "doc",
      content: [
        {
          type: "heading",
          attrs: { level: 1 },
          content: [{ type: "text", text: "Title" }],
        },
        {
          type: "paragraph",
          content: [
            { type: "text", text: "Hello ", marks: [{ type: "bold" }] },
            { type: "text", text: "world", marks: [{ type: "italic" }] },
          ],
        },
        {
          type: "bulletList",
          content: [
            {
              type: "listItem",
              content: [
                {
                  type: "paragraph",
                  content: [{ type: "text", text: "item" }],
                },
              ],
            },
          ],
        },
        {
          type: "codeBlock",
          attrs: { language: "js" },
          content: [{ type: "text", text: "const x = 1;" }],
        },
      ],
    });

    assert.equal(
      markdown,
      ["# Title", "", "**Hello ***world*", "", "- item", "", "```js", "const x = 1;", "```", ""].join(
        "\n",
      ),
    );
  });

  it("returns an empty document as a trailing newline", () => {
    assert.equal(documentToMarkdown({ type: "doc", content: [] }), "\n");
  });

  it("does not escape ordinary punctuation", () => {
    assert.equal(
      documentToMarkdown({
        type: "doc",
        content: [{ type: "paragraph", content: [{ type: "text", text: "Hello World!" }] }],
      }),
      "Hello World!\n",
    );
  });
});
