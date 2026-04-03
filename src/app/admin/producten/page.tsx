import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Navbar from "@/components/Navbar";
import AdminProductTable from "@/components/AdminProductTable";
import AddProductForm from "@/components/AddProductForm";

export default async function AdminProductenPage() {
  const session = await auth();
  if (!session || session.user.role !== "ADMIN") redirect("/");

  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      include: { category: true, prices: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-serif text-golf-dark">Producten beheren</h1>
            <p className="text-gray-500 mt-1">{products.length} producten in catalogus</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="badge-price-group bg-golf-green text-white px-3 py-1 text-xs">
              Admin
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Add product form */}
          <div className="xl:col-span-1">
            <div className="bg-white rounded-sm border border-gray-100 shadow-sm p-6 sticky top-24">
              <h2 className="font-semibold text-golf-dark text-lg mb-6 flex items-center gap-2">
                <div className="w-6 h-6 bg-golf-green rounded-full flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                Nieuw product
              </h2>
              <AddProductForm categories={categories} />
            </div>
          </div>

          {/* Products table */}
          <div className="xl:col-span-2">
            <div className="bg-white rounded-sm border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="font-semibold text-golf-dark">Productoverzicht</h2>
              </div>
              <AdminProductTable products={products} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
