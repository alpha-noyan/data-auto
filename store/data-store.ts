
import { create } from "zustand";
import {
  ExtractedDocument,
  FAQ,
  initialDocumentData,
  ParsedDocument,
} from "@/types/document";

interface DataStore {
  extractedData: ExtractedDocument;
  parsedDocument: ParsedDocument | null;
  fileName: string | null;
  isProcessing: boolean;

  setExtractedData: (data: ExtractedDocument) => void;
  updateField: <K extends keyof ExtractedDocument>(
    field: K,
    value: ExtractedDocument[K]
  ) => void;

  updateHero: (
    field: keyof ExtractedDocument["hero"],
    value: string
  ) => void;

  updateFAQ: (
    index: number,
    field: keyof FAQ,
    value: string
  ) => void;

  addFAQ: () => void;
  removeFAQ: (index: number) => void;

  setParsedDocument: (data: ParsedDocument | null) => void;
  setFileName: (name: string | null) => void;
  setIsProcessing: (status: boolean) => void;
  resetData: () => void;
}

export const useDataStore = create<DataStore>((set) => ({
  extractedData: initialDocumentData,
  parsedDocument: null,
  fileName: null,
  isProcessing: false,

  setExtractedData: (data) =>
    set({ extractedData: data }),

  updateField: (field, value) =>
    set((state) => ({
      extractedData: {
        ...state.extractedData,
        [field]: value,
      },
    })),

  updateHero: (field, value) =>
    set((state) => ({
      extractedData: {
        ...state.extractedData,
        hero: {
          ...state.extractedData.hero,
          [field]: value,
        },
      },
    })),

  updateFAQ: (index, field, value) =>
    set((state) => ({
      extractedData: {
        ...state.extractedData,
        faqs: state.extractedData.faqs.map((faq, i) =>
          i === index ? { ...faq, [field]: value } : faq
        ),
      },
    })),

  addFAQ: () =>
    set((state) => ({
      extractedData: {
        ...state.extractedData,
        faqs: [
          ...state.extractedData.faqs,
          { question: "", answer: "" },
        ],
      },
    })),

  removeFAQ: (index) =>
    set((state) => ({
      extractedData: {
        ...state.extractedData,
        faqs: state.extractedData.faqs.filter(
          (_, i) => i !== index
        ),
      },
    })),

  setParsedDocument: (data) =>
    set({ parsedDocument: data }),

  setFileName: (name) =>
    set({ fileName: name }),

  setIsProcessing: (status) =>
    set({ isProcessing: status }),

  resetData: () =>
    set({
      extractedData: {
        ...initialDocumentData,
        secondaryKeywords: [],
        hero: { ...initialDocumentData.hero },
        faqs: [],
      },
      parsedDocument: null,
      fileName: null,
      isProcessing: false,
    }),
}));
