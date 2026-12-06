"use client";

import { useState } from "react";
import { parseDocx } from "@/lib/document-parser";
import { useDataStore } from "@/store/data-store";
import { mapParsedDocument } from "@/lib/map-document";

export default function DocumentUploader() {
  const [error, setError] = useState("");

  const {
    setParsedDocument,
    setFileName,
    setIsProcessing,
    isProcessing,
    setExtractedData
  } = useDataStore();

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    console.log("1. upload function triggered");
    const file = event.target.files?.[0];
    console.log("2. selected file", file);

    if (!file) return;

    setError("");
    setIsProcessing(true);
    setFileName(file.name);
    setParsedDocument(null);

    try {
      console.log("3. starting document parsing");
      const parsedData = await parseDocx(file);

      console.log("parsed Data:", parsedData)

// Save the complete parsed document
setParsedDocument(parsedData);

// Map extracted content into editable fields
const mappedData = mapParsedDocument(parsedData);

// Populate Zustand state
setExtractedData(mappedData);

console.log("Mapped editable data:", mappedData);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while parsing.",
      );
    } finally {
      setIsProcessing(false);
      event.target.value = "";
    }
  }

  return (
    <div className="rounded-xl border bg-white p-6">
      <h2 className="text-xl font-semibold">Upload Document</h2>

      <p className="mt-2 text-sm text-gray-500">
        Upload a structured Word document (.docx).
      </p>

      <div className="mt-5 rounded-lg border-2 border-dashed border-gray-300 p-8 text-center">
        <input
          type="file"
          accept=".docx"
          onChange={handleFileChange}
          disabled={isProcessing}
          className="block w-full text-sm text-gray-600
          file:mr-4 file:rounded-lg file:border-0
          file:bg-blue-50 file:px-4 file:py-2
          file:font-medium file:text-blue-700
          hover:file:bg-blue-100"
        />

        {isProcessing && (
          <p className="mt-4 text-sm text-blue-600">Processing document...</p>
        )}

        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
      </div>
    </div>
  );
}
