import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";

export default async function ProductenPage() {
  const session = await auth();
  const priceGroup = session?.user?.priceGroup ?? "STANDARD";

  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      where: { active: true },
      include: {
        category: true,
        prices: { where: { priceGroup } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-serif text-golf-dark">Catalogus</h1>
              <p className="text-gray-500 mt-1">
                {products.length} producten beschikbaar
                {session && (
                  <span className="ml-2 text-golf-green text-sm font-medium">
                    — uw prijs ({session.user.priceGroup})
                  </span>
                )}
              </p>
            </div>
            {!session && (
              <div className="bg-golf-cream border border-golf-gold/30 rounded-sm px-4 py-3 text-sm text-gray-600">
                <span className="font-medium text-golf-green">Log in</span> om uw persoonlijke prijzen te zien
              </div>
            )}
          </div>

          {/* Category filter */}
          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-6">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-golf-green text-white">
                Alle categorieën
              </span>
              {categories.map((cat) => (
                <span
                  key={cat.id}
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600 cursor-pointer hover:bg-golf-green/10 hover:text-golf-green transition-colors"
                >
                  {cat.name}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Products grid */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {products.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h3 className="text-gray-500 font-medium">Geen producten beschikbaar</h3>
            <p className="text-gray-400 text-sm mt-1">Er zijn nog geen producten toegevoegd.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 lg:gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
