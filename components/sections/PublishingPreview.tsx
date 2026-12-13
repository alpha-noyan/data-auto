"use client";

import { useEffect, useState } from "react";
import { useDataStore } from "@/store/data-store";
import { validateContent } from "@/lib/validate-content";

export default function PublishingPreview() {
  const { extractedData } = useDataStore();

  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    const image = extractedData.hero.image;

    if (!image) {
      setImagePreview(null);
      return;
    }

    const imageUrl = URL.createObjectURL(image);
    setImagePreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [extractedData.hero.image]);

  const { hero, cta } = extractedData;
  const validation = validateContent(extractedData);

  return (
    <div className="space-y-8">
      {/* PUBLISHING READINESS */}
      <section className="rounded-xl border border-gray-200 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Publishing Readiness
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {validation.isValid
                ? "All required fields are complete."
                : "Complete the following fields before publishing."}
            </p>
          </div>

          <span
            className={`rounded-full px-3 py-1 text-sm font-medium ${
              validation.isValid
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {validation.isValid ? "Ready to publish" : "Incomplete"}
          </span>
        </div>

        {validation.errors.length > 0 && (
          <ul className="mt-4 space-y-2">
            {validation.errors.map((error, index) => (
              <li
                key={index}
                className="flex items-center gap-2 text-sm text-red-600"
              >
                <span>•</span>
                {error}
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* WORDPRESS PAGE DETAILS */}
      <section className="rounded-xl border border-gray-200 p-5">
        <h2 className="mb-4 text-lg font-semibold">WordPress Page Details</h2>

        <p className="text-xs font-medium uppercase text-gray-500">
          Page Title
        </p>
        <p className="mt-1 text-gray-900">
          {extractedData.pageTitle || "No page title provided"}
        </p>

        <div className="mt-4">
          <p className="text-xs font-medium uppercase text-gray-500">
            URL Slug
          </p>
          <p className="mt-1 text-gray-900">
            {extractedData.slug || "No URL slug provided"}
          </p>
        </div>
      </section>

      {/* SEO INFORMATION */}
      <section className="rounded-xl border border-gray-200 p-5">
        <h2 className="mb-4 text-lg font-semibold">SEO Information</h2>

        <div className="space-y-4">
          <div>
            <p className="text-xs font-medium uppercase text-gray-500">
              Primary Keyword
            </p>
            <p className="mt-1">{extractedData.primaryKeyword || "—"}</p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase text-gray-500">
              Secondary Keywords
            </p>
            {extractedData.secondaryKeywords.length > 0 ? (
              <ul className="mt-2 list-inside list-disc space-y-1">
                {extractedData.secondaryKeywords.map((keyword, index) => (
                  <li key={index}>{keyword}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-1">—</p>
            )}
          </div>

          <div>
            <p className="text-xs font-medium uppercase text-gray-500">
              Meta Title
            </p>
            <p className="mt-1">{extractedData.metaTitle || "—"}</p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase text-gray-500">
              Meta Description
            </p>
            <p className="mt-1">{extractedData.metaDescription || "—"}</p>
          </div>
        </div>
      </section>

      {/* HERO PREVIEW */}
      <section className="overflow-hidden rounded-xl border border-gray-200">
        <div className="bg-gray-900 px-6 py-12 text-center text-white">
          <h2 className="text-3xl font-bold">
            {hero.heading || "Hero heading will appear here"}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-300">
            {hero.description || "Hero description will appear here"}
          </p>
        </div>

        {imagePreview ? (
          <img
            src={imagePreview}
            alt={hero.heading || "Hero image"}
            className="max-h-96 w-full object-cover"
          />
        ) : (
          <div className="flex h-48 items-center justify-center bg-gray-100 text-sm text-gray-500">
            No hero image uploaded
          </div>
        )}

        <div className="p-5">
          <h3 className="font-semibold">Hero Section</h3>
          <p className="mt-1 text-sm text-gray-500">
            This is a preview of your Hero content.
          </p>
        </div>
      </section>

      {/* CTA PREVIEW */}
      <section className="rounded-xl bg-gray-900 px-6 py-12 text-center text-white">
        <h2 className="text-2xl font-bold">
          {cta.heading || "CTA heading will appear here"}
        </h2>

        <p className="mx-auto mt-3 max-w-2xl text-gray-300">
          {cta.description || "CTA description will appear here"}
        </p>

        {cta.buttonText && (
          <div className="mt-6">
            {cta.buttonUrl ? (
              <a
                href={cta.buttonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-lg bg-white px-6 py-3 font-medium text-gray-900 hover:bg-gray-200"
              >
                {cta.buttonText}
              </a>
            ) : (
              <span className="inline-block rounded-lg bg-white px-6 py-3 font-medium text-gray-900">
                {cta.buttonText}
              </span>
            )}
          </div>
        )}
      </section>
      <div className="flex justify-end border-t border-gray-200 pt-6">
        <button
          type="button"
          disabled={!validation.isValid}
          onClick={() => {
            alert(
              "Content is validated! WordPress integration is coming next.",
            );
          }}
          className={`rounded-lg px-6 py-3 text-sm font-medium ${
            validation.isValid
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "cursor-not-allowed bg-gray-200 text-gray-400"
          }`}
        >
          Publish to WordPress
        </button>
      </div>
    </div>
  );
}
