"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface Category {
  id: string;
  name: string;
}

export default function AddProductForm({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    name: "",
    description: "",
    brand: "",
    sku: "",
    imageUrl: "",
    stock: 0,
    categoryId: "",
    prices: {
      STANDARD: 0,
      SILVER: 0,
      GOLD: 0,
      PLATINUM: 0,
    },
  });

  function updateField(field: string, value: string | number) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function updatePrice(group: string, value: number) {
    setForm((prev) => ({
      ...prev,
      prices: { ...prev.prices, [group]: value },
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setLoading(true);

    const payload = {
      ...form,
      stock: Number(form.stock),
      categoryId: form.categoryId || undefined,
      imageUrl: form.imageUrl || undefined,
      sku: form.sku || undefined,
      brand: form.brand || undefined,
      description: form.description || undefined,
    };

    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setLoading(false);

    if (!res.ok) {
      const data = await res.json();
      setError(data.error?.formErrors?.[0] ?? "Er is een fout opgetreden.");
      return;
    }

    setSuccess(true);
    setForm({
      name: "",
      description: "",
      brand: "",
      sku: "",
      imageUrl: "",
      stock: 0,
      categoryId: "",
      prices: { STANDARD: 0, SILVER: 0, GOLD: 0, PLATINUM: 0 },
    });
    router.refresh();

    setTimeout(() => setSuccess(false), 3000);
  }

  const PRICE_GROUPS = [
    { key: "STANDARD", label: "Standard", color: "text-gray-600" },
    { key: "SILVER", label: "Silver", color: "text-gray-700" },
    { key: "GOLD", label: "Gold", color: "text-yellow-700" },
    { key: "PLATINUM", label: "Platinum", color: "text-blue-700" },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Product name */}
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">
          Productnaam <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => updateField("name", e.target.value)}
          className="input-field text-sm py-2"
          placeholder="bijv. TaylorMade Driver M4"
          required
        />
      </div>

      {/* Brand & SKU */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Merk</label>
          <input
            type="text"
            value={form.brand}
            onChange={(e) => updateField("brand", e.target.value)}
            className="input-field text-sm py-2"
            placeholder="TaylorMade"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">SKU</label>
          <input
            type="text"
            value={form.sku}
            onChange={(e) => updateField("sku", e.target.value)}
            className="input-field text-sm py-2"
            placeholder="TM-2024-001"
          />
        </div>
      </div>

      {/* Category & Stock */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Categorie</label>
          <select
            value={form.categoryId}
            onChange={(e) => updateField("categoryId", e.target.value)}
            className="input-field text-sm py-2"
          >
            <option value="">— geen —</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Voorraad</label>
          <input
            type="number"
            value={form.stock}
            onChange={(e) => updateField("stock", Number(e.target.value))}
            min={0}
            className="input-field text-sm py-2"
          />
        </div>
      </div>

      {/* Image URL */}
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Afbeelding URL</label>
        <input
          type="url"
          value={form.imageUrl}
          onChange={(e) => updateField("imageUrl", e.target.value)}
          className="input-field text-sm py-2"
          placeholder="https://..."
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Beschrijving</label>
        <textarea
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
          rows={2}
          className="input-field text-sm py-2 resize-none"
          placeholder="Productomschrijving..."
        />
      </div>

      {/* Prices */}
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-2">
          Prijzen per groep <span className="text-red-500">*</span>
        </label>
        <div className="space-y-2 bg-gray-50 rounded-sm p-3 border border-gray-200">
          {PRICE_GROUPS.map((pg) => (
            <div key={pg.key} className="flex items-center gap-3">
              <span className={`text-xs font-semibold w-16 ${pg.color}`}>{pg.label}</span>
              <div className="flex-1 flex items-center">
                <span className="bg-gray-200 px-2 py-1.5 text-xs text-gray-500 rounded-l-sm border border-r-0 border-gray-300">€</span>
                <input
                  type="number"
                  value={form.prices[pg.key as keyof typeof form.prices]}
                  onChange={(e) => updatePrice(pg.key, Number(e.target.value))}
                  min={0}
                  step={0.01}
                  className="flex-1 border border-gray-300 px-2 py-1.5 text-sm rounded-r-sm focus:outline-none focus:ring-1 focus:ring-golf-green"
                  required
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {error && (
        <div className="text-red-600 text-xs bg-red-50 border border-red-200 rounded-sm px-3 py-2">
          {error}
        </div>
      )}
      {success && (
        <div className="text-green-700 text-xs bg-green-50 border border-green-200 rounded-sm px-3 py-2">
          Product succesvol toegevoegd!
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full text-sm py-2.5 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Opslaan...
          </>
        ) : (
          "Product toevoegen"
        )}
      </button>
    </form>
  );
}
