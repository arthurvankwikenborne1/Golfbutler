import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import Link from "next/link";

const PRICE_GROUP_LABELS: Record<string, { label: string; color: string; description: string }> = {
  STANDARD: { label: "Standard", color: "bg-gray-200 text-gray-800", description: "Standaard klantprijzen" },
  SILVER: { label: "Silver", color: "bg-gray-300 text-gray-900", description: "Voordelige handelaarsprijzen" },
  GOLD: { label: "Gold", color: "bg-yellow-100 text-yellow-900", description: "Premium partnerprijzen" },
  PLATINUM: { label: "Platinum", color: "bg-blue-100 text-blue-900", description: "Exclusieve topklantprijzen" },
};

export default async function DashboardPage() {
  const session = await auth();
  if (!session) redirect("/login");

  const pg = PRICE_GROUP_LABELS[session.user.priceGroup] ?? PRICE_GROUP_LABELS.STANDARD;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="mb-8">
          <h1 className="text-3xl font-serif text-golf-dark">Mijn account</h1>
          <p className="text-gray-500 mt-1">Welkom terug, {session.user.name ?? session.user.email}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Account info */}
          <div className="bg-white rounded-sm border border-gray-100 p-6 shadow-sm">
            <h2 className="font-semibold text-golf-dark mb-4 flex items-center gap-2">
              <svg className="w-4 h-4 text-golf-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Accountgegevens
            </h2>
            <dl className="space-y-3">
              {session.user.name && (
                <div>
                  <dt className="text-xs text-gray-400 uppercase tracking-wider">Naam</dt>
                  <dd className="text-gray-800 font-medium mt-0.5">{session.user.name}</dd>
                </div>
              )}
              <div>
                <dt className="text-xs text-gray-400 uppercase tracking-wider">E-mail</dt>
                <dd className="text-gray-800 font-medium mt-0.5">{session.user.email}</dd>
              </div>
              {session.user.company && (
                <div>
                  <dt className="text-xs text-gray-400 uppercase tracking-wider">Bedrijf</dt>
                  <dd className="text-gray-800 font-medium mt-0.5">{session.user.company}</dd>
                </div>
              )}
            </dl>
          </div>

          {/* Price group */}
          <div className="bg-white rounded-sm border border-gray-100 p-6 shadow-sm">
            <h2 className="font-semibold text-golf-dark mb-4 flex items-center gap-2">
              <svg className="w-4 h-4 text-golf-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Uw prijsgroep
            </h2>
            <div className="flex items-start gap-4">
              <span className={`badge-price-group ${pg.color} text-sm px-3 py-1`}>{pg.label}</span>
              <p className="text-gray-500 text-sm">{pg.description}</p>
            </div>
            <p className="text-xs text-gray-400 mt-4">
              Uw prijsgroep bepaalt uw inkoopprijzen. Neem contact op om te upgraden.
            </p>
          </div>
        </div>

        {/* Quick actions */}
        <div className="mt-8">
          <h2 className="font-semibold text-golf-dark mb-4">Snelle acties</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/producten" className="btn-primary">
              Bekijk catalogus
            </Link>
            {session.user.role === "ADMIN" && (
              <Link href="/admin/producten" className="btn-gold">
                Producten beheren
              </Link>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
