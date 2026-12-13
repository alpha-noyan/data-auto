
import { create } from "zustand";

import {
  ExtractedDocument,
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
    value: ExtractedDocument["hero"][keyof ExtractedDocument["hero"]]
  ) => void;

  updateCTA: (
    field: keyof ExtractedDocument["cta"],
    value: string
  ) => void;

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

  updateCTA: (field, value) =>
    set((state) => ({
      extractedData: {
        ...state.extractedData,
        cta: {
          ...state.extractedData.cta,
          [field]: value,
        },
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
        cta: { ...initialDocumentData.cta },
      },
      parsedDocument: null,
      fileName: null,
      isProcessing: false,
    }),
}));
