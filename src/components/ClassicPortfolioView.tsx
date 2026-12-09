import { useState } from 'react';
import { Compass, Download, Menu, Shield, X } from 'lucide-react';
import { FORT_LOCATIONS, PERSONAL_INFO, SectionId } from '../data/portfolio';
import { getSectionIcon, PortfolioSectionContent } from './PortfolioSections';

export function ClassicPortfolioView({
  webglSupported,
  initialSection = 'home',
  onEnter3DGame,
}: {
  webglSupported: boolean;
  initialSection?: SectionId;
  onEnter3DGame: () => void;
}) {
  const [activeSection, setActiveSection] = useState<SectionId>(initialSection);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeLoc = FORT_LOCATIONS.find((l) => l.id === activeSection) ?? FORT_LOCATIONS[0];

  const handleSelect = (id: SectionId) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-obsidian text-parchment flex flex-col">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-gold/25 bg-basalt/90 backdrop-blur-lg no-print">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-saffron/50 bg-saffron/15 text-saffron">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-sm font-bold tracking-wider text-gold">
                ADITYA TAYDE
              </div>
              <div className="text-[11px] text-parchment/65">The Maratha Kingdom</div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Portfolio sections">
            {FORT_LOCATIONS.map((loc) => (
              <button
                key={loc.id}
                type="button"
                onClick={() => handleSelect(loc.id)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  activeSection === loc.id
                    ? 'bg-saffron text-obsidian'
                    : 'text-parchment/75 hover:bg-obsidian hover:text-gold'
                }`}
              >
                {loc.portfolioTitle}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={PERSONAL_INFO.resumePdfUrl}
              download="Aditya_Tayde_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-gold/40 bg-obsidian px-3 py-2 text-xs font-semibold text-gold transition hover:border-saffron"
            >
              <Download className="h-3.5 w-3.5" />
              Resume PDF
            </a>

            {webglSupported && (
              <button
                type="button"
                onClick={onEnter3DGame}
                className="inline-flex items-center gap-1.5 rounded-lg bg-saffron px-3.5 py-2 text-xs font-bold text-obsidian shadow transition hover:bg-gold"
              >
                <Compass className="h-4 w-4" />
                <span className="hidden sm:inline">Enter 3D Fort</span>
                <span className="sm:hidden">3D Fort</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="xl:hidden rounded-lg border border-gold/30 p-2 text-parchment hover:border-saffron"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Tablet/Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-gold/20 bg-obsidian px-4 py-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
            {FORT_LOCATIONS.map((loc) => {
              const Icon = getSectionIcon(loc.id);
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => handleSelect(loc.id)}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-left ${
                    activeSection === loc.id
                      ? 'bg-saffron text-obsidian'
                      : 'border border-gold/20 bg-basalt text-parchment/85'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{loc.portfolioTitle}</span>
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Sub-navigation bar for lg screens */}
      <div className="hidden md:flex xl:hidden border-b border-white/10 bg-basalt/60 px-4 py-2 overflow-x-auto gap-1.5 no-print">
        {FORT_LOCATIONS.map((loc) => (
          <button
            key={loc.id}
            type="button"
            onClick={() => handleSelect(loc.id)}
            className={`shrink-0 rounded-lg px-3 py-1 text-xs font-semibold transition ${
              activeSection === loc.id
                ? 'bg-saffron text-obsidian'
                : 'text-parchment/75 hover:text-gold'
            }`}
          >
            {loc.fortName} • {loc.portfolioTitle}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-gold/20 pb-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-saffron">
              {activeLoc.fortName}
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-parchment">
              {activeLoc.portfolioTitle}
            </h1>
            <p className="text-xs text-parchment/65 mt-0.5">{activeLoc.subtitle}</p>
          </div>
        </div>

        <PortfolioSectionContent sectionId={activeSection} onNavigate={handleSelect} />
      </main>

      {/* Footer */}
      <footer className="border-t border-gold/20 bg-basalt/70 px-4 py-5 text-center text-xs text-parchment/65 no-print">
        <div>
          <span className="font-display font-semibold text-gold">{PERSONAL_INFO.title}</span> &bull;{' '}
          <span>"{PERSONAL_INFO.tagline}"</span>
        </div>
        <div className="mt-1">
          {PERSONAL_INFO.location} &bull; {PERSONAL_INFO.email} &bull; {PERSONAL_INFO.phone}
        </div>
      </footer>
    </div>
  );
}
