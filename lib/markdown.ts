type Mark = {
  type: string;
  attrs?: Record<string, unknown>;
};

type Node = {
  type?: string;
  text?: string;
  attrs?: Record<string, unknown>;
  marks?: Mark[];
  content?: Node[];
};

function escapeMarkdown(text: string): string {
  return text.replace(/([\\`*_[\]])/g, "\\$1");
}

function wrapMarks(text: string, marks: Mark[] | undefined): string {
  if (!marks?.length) {
    return escapeMarkdown(text);
  }

  let result = text;
  const types = new Set(marks.map((mark) => mark.type));

  if (types.has("code")) {
    result = `\`${result.replace(/`/g, "\\`")}\``;
  } else {
    result = escapeMarkdown(result);
  }

  if (types.has("bold")) {
    result = `**${result}**`;
  }
  if (types.has("italic")) {
    result = `*${result}*`;
  }
  if (types.has("strike")) {
    result = `~~${result}~~`;
  }
  if (types.has("highlight")) {
    result = `==${result}==`;
  }

  return result;
}

function serializeInline(nodes: Node[] | undefined): string {
  if (!nodes?.length) {
    return "";
  }

  return nodes
    .map((node) => {
      if (node.type === "hardBreak") {
        return "  \n";
      }
      if (node.type === "text") {
        return wrapMarks(node.text ?? "", node.marks);
      }
      return serializeInline(node.content);
    })
    .join("");
}

function serializeList(node: Node, ordered: boolean, indent = 0): string {
  const items = node.content ?? [];
  return items
    .map((item, index) => {
      const prefix = ordered ? `${index + 1}. ` : "- ";
      const padding = " ".repeat(indent);
      const body = (item.content ?? [])
        .map((child) => serializeBlock(child, indent + prefix.length))
        .join("\n")
        .trimEnd();
      const [firstLine = "", ...rest] = body.split("\n");
      const continuation = rest
        .map((line) => `${padding}${" ".repeat(prefix.length)}${line}`)
        .join("\n");
      return continuation
        ? `${padding}${prefix}${firstLine}\n${continuation}`
        : `${padding}${prefix}${firstLine}`;
    })
    .join("\n");
}

function serializeBlock(node: Node, indent = 0): string {
  switch (node.type) {
    case "heading": {
      const level = Math.min(Math.max(Number(node.attrs?.level) || 1, 1), 6);
      return `${"#".repeat(level)} ${serializeInline(node.content)}`;
    }
    case "paragraph":
      return serializeInline(node.content);
    case "blockquote":
      return (node.content ?? [])
        .map((child) => serializeBlock(child, indent))
        .join("\n")
        .split("\n")
        .map((line) => `> ${line}`)
        .join("\n");
    case "bulletList":
      return serializeList(node, false, indent);
    case "orderedList":
      return serializeList(node, true, indent);
    case "codeBlock": {
      const language = typeof node.attrs?.language === "string" ? node.attrs.language : "";
      const code = (node.content ?? []).map((child) => child.text ?? "").join("");
      return `\`\`\`${language}\n${code}\n\`\`\``;
    }
    case "horizontalRule":
      return "---";
    default:
      if (node.content) {
        return node.content.map((child) => serializeBlock(child, indent)).join("\n\n");
      }
      return serializeInline(node.content);
  }
}

export function documentToMarkdown(document: Node | null | undefined): string {
  if (!document) {
    return "";
  }

  const blocks = document.content ?? [];
  return `${blocks.map((block) => serializeBlock(block)).join("\n\n").trim()}\n`;
}
