
export interface ExtractedDocument {
  pageTitle: string;
  slug: string;

  // Yoast SEO fields
  primaryKeyword: string;
  secondaryKeywords: string[];
  metaTitle: string;
  metaDescription: string;

  // ACF Hero Section
  hero: {
    heading: string;
    description: string;
    image: File | null;
  };

  // ACF CTA Section
  cta: {
    heading: string;
    description: string;
    buttonText: string;
    buttonUrl: string;
  };
}

export const initialDocumentData: ExtractedDocument = {
  pageTitle: "",
  slug: "",

  primaryKeyword: "",
  secondaryKeywords: [],
  metaTitle: "",
  metaDescription: "",

  hero: {
    heading: "",
    description: "",
    image: null,
  },

  cta: {
    heading: "",
    description: "",
    buttonText: "",
    buttonUrl: "",
  },
};

export interface ParsedSection {
  heading: string;
  level: number;
  content: string[];
  children: ParsedSection[];
}

export interface ParsedDocument {
  fileName: string;
  sections: ParsedSection[];
  unassignedContent: string[];
}
