
export interface FAQ {
  question: string;
  answer: string;
}

export interface ExtractedDocument {
  primaryKeyword: string;
  secondaryKeywords: string[];
  metaTitle: string;
  metaDescription: string;
  hero: {
    heading: string;
    paragraph: string;
    image: File | null;
  };
  faqs: FAQ[];
}

export const initialDocumentData: ExtractedDocument = {
  primaryKeyword: "",
  secondaryKeywords: [],
  metaTitle: "",
  metaDescription: "",
  hero: {
    heading: "",
    paragraph: "",
    image: null,
  },
  faqs: [],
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
