
import type { ExtractedDocument } from "@/types/document";

export function validateContent(data: ExtractedDocument) {
  const errors: string[] = [];

  const requiredFields = [
    { label: "Page Title", value: data.pageTitle },
    { label: "URL Slug", value: data.slug },
    { label: "Primary Keyword", value: data.primaryKeyword },
    { label: "Meta Title", value: data.metaTitle },
    { label: "Meta Description", value: data.metaDescription },
    { label: "Hero Heading", value: data.hero.heading },
    { label: "Hero Description", value: data.hero.description },
  ];

  requiredFields.forEach((field) => {
    if (!field.value?.trim()) {
      errors.push(`${field.label} is required.`);
    }
  });

  if (!data.hero.image) {
    errors.push("Hero Image is required.");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}
