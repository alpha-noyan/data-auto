
"use client";

import { useState } from "react";

import DocumentUploader from "@/components/upload/DocumentUploader";
import ContentForm from "@/components/sections/ContentForm";
import PublishingPreview from "@/components/sections/PublishingPreview";

import { useDataStore } from "@/store/data-store";

export default function Home() {
  const { fileName, resetData, extractedData } = useDataStore();

  const [activeView, setActiveView] = useState<"edit" | "preview">("edit");

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 md:px-8">
      <div className="mx-auto max-w-4xl space-y-8">

        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              dataAuto
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Document extraction and content management
            </p>
          </div>

          <button
            onClick={() => {
              resetData();
              setActiveView("edit");
            }}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm hover:bg-gray-100"
          >
            Reset
          </button>
        </header>

        <DocumentUploader />

        {fileName && (
          <p className="text-sm text-gray-500">
            Current document: {fileName}
          </p>
        )}

        <section className="rounded-xl border border-gray-200 bg-white p-6 md:p-8">

          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">
                {activeView === "edit" ? "Content Fields" : "Publishing Preview"}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {activeView === "edit"
                  ? "Edit your extracted content before publishing."
                  : "Review how your content is organized before publishing."}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setActiveView("edit")}
                className={`rounded-lg px-4 py-2 text-sm font-medium ${
                  activeView === "edit"
                    ? "bg-blue-600 text-white"
                    : "border border-gray-300 bg-white text-gray-700"
                }`}
              >
                Edit Content
              </button>

              <button
                onClick={() => setActiveView("preview")}
                className={`rounded-lg px-4 py-2 text-sm font-medium ${
                  activeView === "preview"
                    ? "bg-blue-600 text-white"
                    : "border border-gray-300 bg-white text-gray-700"
                }`}
              >
                Preview
              </button>
            </div>
          </div>

          {activeView === "edit" ? (
            <ContentForm />
          ) : (
            <PublishingPreview />
          )}

        </section>

        {/* ZUSTAND DEBUG PREVIEW */}
        <section className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-semibold">
            Zustand State Preview
          </h2>

          <pre className="mt-4 max-h-96 overflow-auto rounded-lg bg-gray-950 p-4 text-xs text-green-400">
            {JSON.stringify(
              {
                ...extractedData,
                hero: {
                  ...extractedData.hero,
                  image: extractedData.hero.image?.name || null,
                },
              },
              null,
              2
            )}
          </pre>
        </section>

      </div>
    </main>
  );
}
