"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";

const PRICE_GROUP_LABELS: Record<string, { label: string; color: string }> = {
  STANDARD: { label: "Standard", color: "bg-gray-100 text-gray-700" },
  SILVER: { label: "Silver", color: "bg-gray-200 text-gray-800" },
  GOLD: { label: "Gold", color: "bg-yellow-100 text-yellow-800" },
  PLATINUM: { label: "Platinum", color: "bg-blue-100 text-blue-800" },
};

export default function Navbar() {
  const { data: session } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);

  const priceInfo = session?.user?.priceGroup
    ? PRICE_GROUP_LABELS[session.user.priceGroup]
    : null;

  return (
    <header className="bg-golf-green-dark border-b border-golf-gold/30 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 bg-golf-gold rounded-full flex items-center justify-center flex-shrink-0">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-golf-green-dark fill-current">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-4H7l5-8v4h4l-5 8z" />
              </svg>
            </div>
            <div>
              <span className="text-white font-serif text-xl font-semibold tracking-wide">
                Golfbutler
              </span>
              <span className="hidden sm:block text-golf-gold/70 text-xs tracking-widest uppercase -mt-0.5">
                Groothandel
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/producten"
              className="text-white/80 hover:text-golf-gold transition-colors text-sm font-medium tracking-wide"
            >
              Producten
            </Link>
            {session?.user?.role === "ADMIN" && (
              <Link
                href="/admin/producten"
                className="text-golf-gold hover:text-golf-gold-light transition-colors text-sm font-medium tracking-wide"
              >
                Beheer
              </Link>
            )}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {session ? (
              <div className="flex items-center gap-3">
                {priceInfo && (
                  <span className={`hidden sm:inline-flex badge-price-group ${priceInfo.color}`}>
                    {priceInfo.label}
                  </span>
                )}
                <div className="relative">
                  <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
                  >
                    <div className="w-8 h-8 bg-golf-gold rounded-full flex items-center justify-center text-golf-dark font-semibold text-sm">
                      {session.user.name?.charAt(0).toUpperCase() ?? "U"}
                    </div>
                    <span className="hidden sm:block text-sm font-medium max-w-[120px] truncate">
                      {session.user.name ?? session.user.email}
                    </span>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {menuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-sm shadow-lg border border-gray-100 py-1 z-50">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-xs text-gray-500">Ingelogd als</p>
                        <p className="text-sm font-medium text-golf-dark truncate">{session.user.email}</p>
                        {session.user.company && (
                          <p className="text-xs text-gray-500 truncate">{session.user.company}</p>
                        )}
                      </div>
                      <Link
                        href="/dashboard"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-golf-cream transition-colors"
                        onClick={() => setMenuOpen(false)}
                      >
                        Mijn account
                      </Link>
                      {session.user.role === "ADMIN" && (
                        <Link
                          href="/admin/producten"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-golf-cream transition-colors"
                          onClick={() => setMenuOpen(false)}
                        >
                          Producten beheren
                        </Link>
                      )}
                      <button
                        onClick={() => { signOut({ callbackUrl: "/" }); setMenuOpen(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                      >
                        Uitloggen
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <Link href="/login" className="btn-gold text-sm py-2 px-4">
                Inloggen
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
