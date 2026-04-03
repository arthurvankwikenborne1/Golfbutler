import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="relative bg-golf-green-dark overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A84C' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-36">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-golf-gold/20 border border-golf-gold/30 rounded-full px-4 py-1.5 mb-6">
              <div className="w-1.5 h-1.5 bg-golf-gold rounded-full" />
              <span className="text-golf-gold text-sm font-medium tracking-wide">
                Exclusief voor erkende handelaars
              </span>
            </div>
            <h1 className="text-white text-4xl lg:text-6xl font-serif font-semibold leading-tight mb-6">
              Premium Golf
              <br />
              <span className="text-golf-gold">Groothandel</span>
            </h1>
            <p className="text-white/70 text-lg leading-relaxed mb-10 max-w-xl">
              Golfbutler levert een uitgebreide selectie premium golfartikelen
              aan erkende handelaars. Scherpe inkoopprijzen, snelle levering en
              persoonlijke service.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/producten" className="btn-gold">
                Bekijk catalogus
              </Link>
              <Link href="/login" className="btn-secondary border-white/40 text-white hover:bg-white hover:text-golf-dark">
                Inloggen als klant
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-serif text-golf-dark mb-3">
              Waarom Golfbutler?
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Wij zijn de vertrouwde partner voor golfhandelaren die op zoek
              zijn naar kwaliteit en betrouwbaarheid.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "Klantspecifieke prijzen",
                desc: "Elke klant heeft zijn eigen prijsgroep op basis van volume en partnership niveau.",
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                ),
                title: "Breed assortiment",
                desc: "Van sticks en ballen tot kleding en accessoires — alles voor de moderne golfer.",
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: "Betrouwbare kwaliteit",
                desc: "Enkel topmerken en gecertificeerde producten in ons assortiment.",
              },
            ].map((f, i) => (
              <div key={i} className="text-center p-8 rounded-sm border border-gray-100 hover:border-golf-gold/30 hover:shadow-md transition-all">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-golf-green/10 text-golf-green rounded-full mb-5">
                  {f.icon}
                </div>
                <h3 className="font-semibold text-golf-dark text-lg mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Price groups */}
      <section className="py-20 bg-golf-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-serif text-golf-dark mb-3">
              Prijsgroepen
            </h2>
            <p className="text-gray-500">
              Hoe hoger uw aankoopvolume, hoe beter uw prijs.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: "Standard", color: "bg-gray-100 border-gray-200", badge: "bg-gray-200 text-gray-700", desc: "Starterspakket voor nieuwe klanten" },
              { name: "Silver", color: "bg-gray-50 border-gray-300", badge: "bg-gray-300 text-gray-800", desc: "Voor klanten met regelmatige orders" },
              { name: "Gold", color: "bg-yellow-50 border-yellow-200", badge: "bg-yellow-100 text-yellow-800", desc: "Voordelig tarief voor trouwe partners" },
              { name: "Platinum", color: "bg-blue-50 border-blue-200", badge: "bg-blue-100 text-blue-800", desc: "Beste prijs voor onze topklanten" },
            ].map((g, i) => (
              <div key={i} className={`${g.color} border rounded-sm p-6 text-center`}>
                <span className={`badge-price-group ${g.badge} mb-3`}>{g.name}</span>
                <p className="text-gray-600 text-xs leading-relaxed mt-2">{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-golf-green-dark">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-white text-3xl font-serif mb-4">
            Klaar om te bestellen?
          </h2>
          <p className="text-white/60 mb-8">
            Log in met uw klantaccount om de catalogus te bekijken met uw
            persoonlijke prijzen.
          </p>
          <Link href="/login" className="btn-gold inline-block">
            Inloggen
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-golf-dark py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © 2024 Golfbutler. Alle rechten voorbehouden.
          </p>
          <p className="text-white/40 text-xs">
            Alleen voor erkende handelaars
          </p>
        </div>
      </footer>
    </div>
  );
}
