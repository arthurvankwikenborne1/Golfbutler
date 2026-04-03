import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const session = await auth();
  const priceGroup = session?.user?.priceGroup ?? "STANDARD";

  const product = await prisma.product.findUnique({
    where: { slug: params.slug, active: true },
    include: {
      category: true,
      prices: true,
    },
  });

  if (!product) notFound();

  const priceObj = product.prices.find((p) => p.priceGroup === priceGroup);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <Link href="/" className="hover:text-golf-green transition-colors">Home</Link>
          <span>/</span>
          <Link href="/producten" className="hover:text-golf-green transition-colors">Producten</Link>
          <span>/</span>
          <span className="text-golf-dark">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="relative aspect-square bg-gray-50 rounded-sm overflow-hidden">
            {product.imageUrl ? (
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-24 h-24 text-gray-200 fill-current">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-4H7l5-8v4h4l-5 8z" />
                </svg>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col">
            {product.brand && (
              <span className="text-golf-gold text-sm font-semibold uppercase tracking-widest mb-2">
                {product.brand}
              </span>
            )}
            <h1 className="text-3xl font-serif text-golf-dark mb-3">{product.name}</h1>

            {product.category && (
              <span className="inline-flex items-center self-start px-3 py-1 bg-golf-green/10 text-golf-green text-xs font-medium rounded-full mb-4">
                {product.category.name}
              </span>
            )}

            {product.description && (
              <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>
            )}

            {/* Price */}
            <div className="bg-golf-cream rounded-sm p-5 border border-golf-gold/20 mb-6">
              {session ? (
                <>
                  <p className="text-xs text-gray-500 mb-1 uppercase tracking-wider">
                    Uw prijs ({session.user.priceGroup})
                  </p>
                  {priceObj ? (
                    <span className="text-3xl font-semibold text-golf-green">
                      €{priceObj.price.toFixed(2)}
                    </span>
                  ) : (
                    <span className="text-gray-400">Prijs op aanvraag</span>
                  )}
                </>
              ) : (
                <div className="text-center">
                  <p className="text-gray-500 text-sm mb-3">Log in om de prijs te zien</p>
                  <Link href="/login" className="btn-primary text-sm py-2 px-4 inline-block">
                    Inloggen
                  </Link>
                </div>
              )}
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2 mb-6">
              <div className={`w-2 h-2 rounded-full ${product.stock > 5 ? "bg-green-500" : product.stock > 0 ? "bg-orange-500" : "bg-red-500"}`} />
              <span className="text-sm text-gray-600">
                {product.stock === 0
                  ? "Niet op voorraad"
                  : product.stock <= 5
                  ? `Nog ${product.stock} stuks op voorraad`
                  : "Op voorraad"}
              </span>
            </div>

            {/* Details */}
            {product.sku && (
              <div className="text-xs text-gray-400 mt-auto pt-4 border-t border-gray-100">
                Artikelnummer: <span className="font-mono">{product.sku}</span>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
