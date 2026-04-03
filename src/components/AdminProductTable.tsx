"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface Price {
  priceGroup: string;
  price: number;
}

interface Product {
  id: string;
  name: string;
  brand: string | null;
  sku: string | null;
  stock: number;
  active: boolean;
  category: { name: string } | null;
  prices: Price[];
}

export default function AdminProductTable({ products }: { products: Product[] }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState<string | null>(null);
  const [toggling, setToggling] = useState<string | null>(null);

  async function handleDelete(id: string, name: string) {
    if (!confirm(`"${name}" verwijderen? Dit kan niet ongedaan worden gemaakt.`)) return;
    setDeleting(id);
    await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    setDeleting(null);
    router.refresh();
  }

  async function handleToggleActive(id: string, active: boolean) {
    setToggling(id);
    await fetch(`/api/admin/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active: !active }),
    });
    setToggling(null);
    router.refresh();
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <svg className="w-10 h-10 mx-auto mb-3 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
        <p className="text-sm">Nog geen producten toegevoegd</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-100">
            <th className="text-left px-4 py-3 font-medium text-gray-500 text-xs uppercase tracking-wider">Product</th>
            <th className="text-left px-4 py-3 font-medium text-gray-500 text-xs uppercase tracking-wider hidden md:table-cell">Categorie</th>
            <th className="text-right px-4 py-3 font-medium text-gray-500 text-xs uppercase tracking-wider">Std. prijs</th>
            <th className="text-center px-4 py-3 font-medium text-gray-500 text-xs uppercase tracking-wider">Voorraad</th>
            <th className="text-center px-4 py-3 font-medium text-gray-500 text-xs uppercase tracking-wider">Status</th>
            <th className="px-4 py-3" />
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {products.map((product) => {
            const stdPrice = product.prices.find((p) => p.priceGroup === "STANDARD");
            return (
              <tr key={product.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-4 py-3">
                  <div>
                    <p className="font-medium text-golf-dark leading-snug">{product.name}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      {product.brand && (
                        <span className="text-xs text-golf-gold font-medium">{product.brand}</span>
                      )}
                      {product.sku && (
                        <span className="text-xs text-gray-400 font-mono">{product.sku}</span>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 hidden md:table-cell">
                  <span className="text-gray-500 text-xs">
                    {product.category?.name ?? "—"}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <span className="font-medium text-golf-green">
                    {stdPrice ? `€${stdPrice.price.toFixed(2)}` : "—"}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={`text-xs font-medium ${
                    product.stock === 0 ? "text-red-500" :
                    product.stock <= 5 ? "text-orange-500" :
                    "text-green-600"
                  }`}>
                    {product.stock}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <button
                    onClick={() => handleToggleActive(product.id, product.active)}
                    disabled={toggling === product.id}
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium transition-colors ${
                      product.active
                        ? "bg-green-100 text-green-700 hover:bg-green-200"
                        : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                    } disabled:opacity-50`}
                  >
                    <div className={`w-1.5 h-1.5 rounded-full ${product.active ? "bg-green-500" : "bg-gray-400"}`} />
                    {product.active ? "Actief" : "Verborgen"}
                  </button>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => handleDelete(product.id, product.name)}
                    disabled={deleting === product.id}
                    className="text-gray-300 hover:text-red-500 transition-colors disabled:opacity-50"
                    title="Verwijderen"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
