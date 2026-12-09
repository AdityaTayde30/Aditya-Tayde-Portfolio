import { motion } from 'framer-motion';
import { ArrowLeft, X } from 'lucide-react';
import { FORT_LOCATIONS, SectionId } from '../data/portfolio';
import { getSectionIcon, PortfolioSectionContent } from './PortfolioSections';

export function PortfolioDrawer({
  activeSection,
  onSelectSection,
  onClose,
}: {
  activeSection: SectionId;
  onSelectSection: (id: SectionId) => void;
  onClose: () => void;
}) {
  const currentLoc = FORT_LOCATIONS.find((l) => l.id === activeSection) ?? FORT_LOCATIONS[0];
  const Icon = getSectionIcon(activeSection);

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 p-2 sm:p-5 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="flex h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-gold/40 bg-obsidian/95 shadow-2xl"
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/25 bg-basalt/90 px-4 py-3.5 sm:px-6 no-print">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-saffron/45 bg-saffron/15 text-saffron">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-widest text-saffron">
                {currentLoc.fortName}
              </div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-parchment">
                {currentLoc.portfolioTitle}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gold/35 bg-obsidian px-3 py-1.5 text-xs font-semibold text-parchment hover:border-saffron hover:text-gold"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Fort
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gold/30 p-1.5 text-parchment hover:border-saffron hover:text-saffron"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Quick Hall Navigation Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto border-b border-white/10 bg-basalt/60 px-4 py-2 no-print">
          {FORT_LOCATIONS.map((loc) => {
            const active = loc.id === activeSection;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => onSelectSection(loc.id)}
                className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-saffron text-obsidian'
                    : 'text-parchment/75 hover:bg-obsidian/80 hover:text-gold'
                }`}
              >
                {loc.fortName}
              </button>
            );
          })}
        </div>

        {/* Section Body */}
        <div className="flex-1 overflow-y-auto kingdom-scroll p-4 sm:p-6">
          <PortfolioSectionContent sectionId={activeSection} onNavigate={onSelectSection} />
        </div>
      </motion.div>
    </div>
  );
}
