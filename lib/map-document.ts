
import type {
  ParsedDocument,
  ParsedSection,
  ExtractedDocument,
} from "@/types/document";

function normalizeHeading(heading: string) {
  return heading.trim().toLowerCase();
}

function findSection(
  sections: ParsedSection[],
  ...headings: string[]
) {
  return sections.find((section) =>
    headings.some(
      (heading) =>
        normalizeHeading(section.heading) ===
        normalizeHeading(heading)
    )
  );
}

function getText(section?: ParsedSection) {
  return section?.content.join("\n").trim() ?? "";
}

function extractFAQs(section?: ParsedSection) {
  if (!section) return [];

  // Handle FAQs stored as child headings
  if (section.children.length > 0) {
    return section.children.map((faq) => ({
      question: faq.heading,
      answer: getText(faq),
    }));
  }

  // Handle FAQs stored as alternating question/answer content
  const items = section.content
    .map((item) => item.trim())
    .filter(Boolean);

  const faqs = [];

  for (let i = 0; i < items.length; i += 2) {
    faqs.push({
      question: items[i],
      answer: items[i + 1] ?? "",
    });
  }

  return faqs;
}

export function mapParsedDocument(
  parsed: ParsedDocument
): ExtractedDocument {
  const sections = parsed.sections;

  const primary = findSection(sections, "Primary Keyword");
  const secondary = findSection(sections, "Secondary Keywords");
  const metaTitle = findSection(sections, "Meta Title");
  const metaDescription = findSection(sections, "Meta Description");

  const hero = findSection(
    sections,
    "Hero",
    "Hero Section"
  );

  const heroHeading = findSection(
    hero?.children ?? [],
    "Heading"
  );

  const heroParagraph = findSection(
    hero?.children ?? [],
    "Paragraph"
  );

  const faqSection = findSection(sections, "FAQs");

  return {
    primaryKeyword: getText(primary),

    secondaryKeywords: (secondary?.content ?? [])
      .flatMap((item) => item.split("\n"))
      .map((item) => item.trim())
      .filter(Boolean),

    metaTitle: getText(metaTitle),
    metaDescription: getText(metaDescription),

    hero: {
      heading: getText(heroHeading),
      paragraph: getText(heroParagraph),
      image: null,
    },

    faqs: extractFAQs(faqSection),
  };
}
