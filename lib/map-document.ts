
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

function getChildText(
  parent: ParsedSection | undefined,
  ...headings: string[]
) {
  if (!parent) return "";

  const child = findSection(parent.children, ...headings);

  return getText(child);
}

export function mapParsedDocument(
  parsed: ParsedDocument
): ExtractedDocument {
  const sections = parsed.sections;

  const pageTitle = findSection(sections, "Page Title");
const slug = findSection(sections, "URL Slug", "Slug");

  // SEO Sections
  const primary = findSection(sections, "Primary Keyword");
  const secondary = findSection(sections, "Secondary Keywords");
  const metaTitle = findSection(sections, "Meta Title");
  const metaDescription = findSection(sections, "Meta Description");

  // Hero Section
  const hero = findSection(
    sections,
    "Hero",
    "Hero Section"
  );

  // CTA Section
  const cta = findSection(
    sections,
    "CTA",
    "CTA Section",
    "Call To Action"
  );

  return {
    pageTitle: getText(pageTitle),
  slug: getText(slug),

    // Yoast SEO
    primaryKeyword: getText(primary),

    secondaryKeywords: (secondary?.content ?? [])
      .flatMap((item) => item.split("\n"))
      .map((item) => item.replace(/^[•\-\d.]+\s*/, "").trim())
      .filter(Boolean),

    metaTitle: getText(metaTitle),
    metaDescription: getText(metaDescription),

    // ACF Hero
    hero: {
      heading: getChildText(hero, "Heading", "Hero Heading"),
      description: getChildText(
        hero,
        "Paragraph",
        "Description",
        "Hero Paragraph"
      ),
      image: null,
    },

    // ACF CTA
    cta: {
      heading: getChildText(cta, "Heading", "CTA Heading"),
      description: getChildText(
        cta,
        "Description",
        "CTA Description"
      ),
      buttonText: getChildText(
        cta,
        "Button Text",
        "CTA Button Text"
      ),
      buttonUrl: getChildText(
        cta,
        "Button URL",
        "Button Link",
        "CTA Button URL"
      ),
    },
  };
}
