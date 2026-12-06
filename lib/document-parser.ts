
import mammoth from "mammoth";
import type { ParsedDocument, ParsedSection } from "@/types/document";

function extractBlockText(element: Element): string[] {
  const tag = element.tagName.toLowerCase();

  // Extract ordered and unordered lists
  if (tag === "ul" || tag === "ol") {
    const results: string[] = [];
    const items = Array.from(element.children).filter(
      (child) => child.tagName.toLowerCase() === "li"
    );

    items.forEach((item, index) => {
      const clone = item.cloneNode(true) as Element;

      // Remove nested lists to avoid duplicate text
      const nestedLists = Array.from(
        clone.querySelectorAll("ul, ol")
      );

      nestedLists.forEach((list) => list.remove());

      const text = clone.textContent?.trim();

      if (text) {
        const prefix = tag === "ol" ? `${index + 1}.` : "•";
        results.push(`${prefix} ${text}`);
      }

      // Process nested lists separately
      Array.from(item.children)
        .filter((child) =>
          ["ul", "ol"].includes(child.tagName.toLowerCase())
        )
        .forEach((list) => {
          results.push(...extractBlockText(list).map(
            (line) => `  ${line}`
          ));
        });
    });

    return results;
  }

  // Extract table rows
  if (tag === "table") {
    return Array.from(element.querySelectorAll("tr"))
      .map((row) =>
        Array.from(row.querySelectorAll("th, td"))
          .map((cell) => cell.textContent?.trim() || "")
          .join(" | ")
      )
      .filter(Boolean);
  }

  const text = element.textContent?.trim();

  return text ? [text] : [];
}

export async function parseDocx(
  file: File
): Promise<ParsedDocument> {
  if (!file.name.toLowerCase().endsWith(".docx")) {
    throw new Error("Please upload a DOCX document.");
  }

  if (typeof window === "undefined") {
    throw new Error("Document parsing requires a browser.");
  }

  const arrayBuffer = await file.arrayBuffer();

  const result = await mammoth.convertToHtml({
    arrayBuffer,
  });

  const parser = new DOMParser();

  const document = parser.parseFromString(
    result.value,
    "text/html"
  );

  const sections: ParsedSection[] = [];
  const unassignedContent: string[] = [];

  const stack: {
    level: number;
    section: ParsedSection;
  }[] = [];

  const elements = Array.from(document.body.children);

  for (const element of elements) {
    const headingMatch = element.tagName.match(/^H([1-6])$/i);

    if (headingMatch) {
      const level = Number(headingMatch[1]);

      const section: ParsedSection = {
        heading: element.textContent?.trim() || "",
        level,
        content: [],
        children: [],
      };

      // Remove sections at the same or deeper level
      while (
        stack.length > 0 &&
        stack[stack.length - 1].level >= level
      ) {
        stack.pop();
      }

      // Attach to parent or root
      const parent = stack[stack.length - 1];

      if (parent) {
        parent.section.children.push(section);
      } else {
        sections.push(section);
      }

      stack.push({ level, section });

      continue;
    }

    const content = extractBlockText(element);

    if (content.length === 0) continue;

    const currentSection = stack[stack.length - 1];

    if (currentSection) {
      currentSection.section.content.push(...content);
    } else {
      unassignedContent.push(...content);
    }
  }

  return {
    fileName: file.name,
    sections,
    unassignedContent,
  };
}
