"use client";

import { useState } from "react";
import { useDataStore } from "@/store/data-store";

export default function ContentForm() {
  const { extractedData, updateField, updateHero, updateCTA } = useDataStore();

  const [imagePreview, setImagePreview] = useState<string | null>(null);

  function handleImageUpload(file: File | null) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    const previewUrl = URL.createObjectURL(file);

    setImagePreview(previewUrl);
    updateHero("image", file);
  }

  function removeImage() {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setImagePreview(null);
    updateHero("image", null);
  }

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const labelClass = "mb-2 block text-sm font-medium text-gray-700";

  return (
    <div className="space-y-6">
      {/* WORDPRESS PAGE DETAILS */}
      <div className="space-y-4 rounded-xl border border-gray-200 p-5">
        <h2 className="text-lg font-semibold text-gray-900">
          WordPress Page Details
        </h2>

        <div>
          <label className={labelClass}>Page Title</label>
          <input
            className={inputClass}
            placeholder="Enter WordPress page title"
            value={extractedData.pageTitle}
            onChange={(e) => updateField("pageTitle", e.target.value)}
          />
        </div>

        <div>
          <label className={labelClass}>URL Slug</label>
          <input
            className={inputClass}
            placeholder="e.g. addiction-treatment-norway"
            value={extractedData.slug}
            onChange={(e) => updateField("slug", e.target.value)}
          />
          <p className="mt-1 text-xs text-gray-500">
            This will be used as the WordPress page URL slug.
          </p>
        </div>
      </div>

      {/* SEO INFORMATION */}
      <div className="space-y-4 rounded-xl border border-gray-200 p-5">
        <h2 className="text-lg font-semibold text-gray-900">SEO Information</h2>

        <div>
          <label className={labelClass}>Primary Keyword</label>
          <input
            className={inputClass}
            placeholder="Enter primary keyword"
            value={extractedData.primaryKeyword}
            onChange={(e) => updateField("primaryKeyword", e.target.value)}
          />
        </div>

        <div>
          <label className={labelClass}>Secondary Keywords</label>
          <textarea
            className={inputClass}
            rows={4}
            placeholder="Enter secondary keywords, one per line"
            value={extractedData.secondaryKeywords.join("\n")}
            onChange={(e) =>
              updateField(
                "secondaryKeywords",
                e.target.value.split("\n").filter(Boolean),
              )
            }
          />
        </div>

        <div>
          <label className={labelClass}>Meta Title</label>
          <input
            className={inputClass}
            placeholder="Enter meta title"
            value={extractedData.metaTitle}
            onChange={(e) => updateField("metaTitle", e.target.value)}
          />
        </div>

        <div>
          <label className={labelClass}>Meta Description</label>
          <textarea
            className={inputClass}
            rows={3}
            placeholder="Enter meta description"
            value={extractedData.metaDescription}
            onChange={(e) => updateField("metaDescription", e.target.value)}
          />
        </div>
      </div>

      {/* HERO SECTION */}
      <div className="space-y-4 rounded-xl border border-gray-200 p-5">
        <h2 className="text-lg font-semibold text-gray-900">Hero Section</h2>

        <div>
          <label className={labelClass}>Heading</label>
          <input
            className={inputClass}
            placeholder="Enter hero heading"
            value={extractedData.hero.heading}
            onChange={(e) => updateHero("heading", e.target.value)}
          />
        </div>

        <div>
          <label className={labelClass}>Description</label>
          <textarea
            className={inputClass}
            rows={4}
            placeholder="Enter hero description"
            value={extractedData.hero.description}
            onChange={(e) => updateHero("description", e.target.value)}
          />
        </div>

        {/* MANUAL HERO IMAGE UPLOAD */}
        <div>
          <label className={labelClass}>Hero Image</label>

          <div className="rounded-lg border-2 border-dashed border-gray-300 p-4">
            {imagePreview ? (
              <div className="space-y-3">
                <img
                  src={imagePreview}
                  alt="Hero preview"
                  className="h-56 w-full rounded-lg object-cover"
                />

                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">
                    {extractedData.hero.image?.name}
                  </p>

                  <button
                    type="button"
                    onClick={removeImage}
                    className="text-sm text-red-600 hover:text-red-700"
                  >
                    Remove image
                  </button>
                </div>
              </div>
            ) : (
              <label className="flex cursor-pointer flex-col items-center justify-center py-8">
                <span className="text-3xl">📷</span>

                <span className="mt-2 text-sm font-medium text-gray-700">
                  Upload hero image
                </span>

                <span className="mt-1 text-xs text-gray-400">
                  PNG, JPG, WEBP
                </span>

                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                  onChange={(e) =>
                    handleImageUpload(e.target.files?.[0] || null)
                  }
                />
              </label>
            )}
          </div>
        </div>
      </div>

      {/* CTA SECTION */}
      <div className="space-y-4 rounded-xl border border-gray-200 p-5">
        <h2 className="text-lg font-semibold text-gray-900">CTA Section</h2>

        <div>
          <label className={labelClass}>CTA Heading</label>
          <input
            className={inputClass}
            placeholder="Enter CTA heading"
            value={extractedData.cta.heading}
            onChange={(e) => updateCTA("heading", e.target.value)}
          />
        </div>

        <div>
          <label className={labelClass}>CTA Description</label>
          <textarea
            className={inputClass}
            rows={4}
            placeholder="Enter CTA description"
            value={extractedData.cta.description}
            onChange={(e) => updateCTA("description", e.target.value)}
          />
        </div>

        <div>
          <label className={labelClass}>Button Text</label>
          <input
            className={inputClass}
            placeholder="e.g. Contact Us"
            value={extractedData.cta.buttonText}
            onChange={(e) => updateCTA("buttonText", e.target.value)}
          />
        </div>

        <div>
          <label className={labelClass}>Button URL</label>
          <input
            type="url"
            className={inputClass}
            placeholder="https://example.com/contact"
            value={extractedData.cta.buttonUrl}
            onChange={(e) => updateCTA("buttonUrl", e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
