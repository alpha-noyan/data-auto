"use client";

import { useDataStore } from "@/store/data-store";
import { useState } from "react";

export default function ContentForm() {
  const {
    extractedData,
    updateField,
    updateHero,
    updateFAQ,
    addFAQ,
    removeFAQ,
  } = useDataStore();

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
      {/* Primary Keyword */}
      <div>
        <label className={labelClass}>Primary Keyword</label>

        <input
          className={inputClass}
          placeholder="Enter primary keyword"
          value={extractedData.primaryKeyword}
          onChange={(e) => updateField("primaryKeyword", e.target.value)}
        />
      </div>

      {/* Secondary Keywords */}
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

      {/* Meta Title */}
      <div>
        <label className={labelClass}>Meta Title</label>

        <input
          className={inputClass}
          placeholder="Enter meta title"
          value={extractedData.metaTitle}
          onChange={(e) => updateField("metaTitle", e.target.value)}
        />
      </div>

      {/* Meta Description */}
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

      {/* Hero Section */}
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
          <label className={labelClass}>Paragraph</label>

          <textarea
            className={inputClass}
            rows={4}
            placeholder="Enter hero paragraph"
            value={extractedData.hero.paragraph}
            onChange={(e) => updateHero("paragraph", e.target.value)}
          />
        </div>

        {/* Hero Image */}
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

      {/* FAQs */}
      <div className="space-y-4 rounded-xl border border-gray-200 p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">FAQs</h2>

          <button
            type="button"
            onClick={addFAQ}
            className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            + Add FAQ
          </button>
        </div>

        {extractedData.faqs.length === 0 && (
          <p className="text-sm text-gray-500">No FAQs added yet.</p>
        )}

        {extractedData.faqs.map((faq, index) => (
          <div key={index} className="space-y-3 rounded-lg bg-gray-50 p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">FAQ {index + 1}</h3>

              <button
                type="button"
                onClick={() => removeFAQ(index)}
                className="text-sm text-red-600 hover:text-red-700"
              >
                Remove
              </button>
            </div>

            <input
              className={inputClass}
              placeholder="Question"
              value={faq.question}
              onChange={(e) => updateFAQ(index, "question", e.target.value)}
            />

            <textarea
              className={inputClass}
              rows={3}
              placeholder="Answer"
              value={faq.answer}
              onChange={(e) => updateFAQ(index, "answer", e.target.value)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
