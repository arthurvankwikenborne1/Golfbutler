"use client";

import Image from "next/image";
import Link from "next/link";
import { useSession } from "next-auth/react";

interface Price {
  priceGroup: string;
  price: number;
}

interface ProductCardProps {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string | null;
  brand?: string | null;
  stock: number;
  prices: Price[];
  category?: { name: string } | null;
}

export default function ProductCard({
  name,
  slug,
  imageUrl,
  brand,
  stock,
  prices,
  category,
}: ProductCardProps) {
  const { data: session } = useSession();
  const priceGroup = session?.user?.priceGroup ?? "STANDARD";
  const priceObj = prices.find((p) => p.priceGroup === priceGroup);
  const price = priceObj?.price;

  return (
    <Link href={`/producten/${slug}`} className="card group block">
      <div className="relative aspect-square bg-gray-50 overflow-hidden">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <svg
              viewBox="0 0 24 24"
              className="w-16 h-16 text-gray-200 fill-current"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-4H7l5-8v4h4l-5 8z" />
            </svg>
          </div>
        )}
        {stock === 0 && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-sm font-medium">
            Uitverkocht
          </div>
        )}
        {stock > 0 && stock <= 5 && (
          <div className="absolute top-2 right-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-sm font-medium">
            Nog {stock} stuks
          </div>
        )}
      </div>
      <div className="p-4">
        {(brand || category) && (
          <div className="flex items-center gap-2 mb-1">
            {brand && (
              <span className="text-xs font-medium text-golf-gold uppercase tracking-wider">
                {brand}
              </span>
            )}
            {category && (
              <span className="text-xs text-gray-400">{category.name}</span>
            )}
          </div>
        )}
        <h3 className="font-medium text-golf-dark text-sm leading-snug group-hover:text-golf-green transition-colors line-clamp-2">
          {name}
        </h3>
        <div className="mt-3 flex items-center justify-between">
          {session ? (
            price !== undefined ? (
              <span className="text-golf-green font-semibold text-lg">
                €{price.toFixed(2)}
              </span>
            ) : (
              <span className="text-gray-400 text-sm">Prijs op aanvraag</span>
            )
          ) : (
            <span className="text-gray-400 text-sm italic">Log in voor prijs</span>
          )}
          <div className="w-8 h-8 rounded-full bg-golf-green/10 flex items-center justify-center group-hover:bg-golf-green group-hover:text-white transition-colors">
            <svg className="w-4 h-4 text-golf-green group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}
