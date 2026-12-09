import { CheckCircle2, MapPin, Navigation, X } from 'lucide-react';
import { FORT_LOCATIONS, FortLocation, SectionId } from '../data/portfolio';

export function WorldMapModal({
  visitedIds,
  onTeleport,
  onOpenSection,
  onClose,
}: {
  visitedIds: Set<SectionId>;
  onTeleport: (loc: FortLocation) => void;
  onOpenSection: (id: SectionId) => void;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl rounded-2xl border border-gold/40 bg-basalt p-6 shadow-2xl max-h-[88vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-gold/20 pb-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-saffron">
              Raigad Fort Blueprint
            </span>
            <h2 className="font-display text-2xl font-bold text-parchment">Portfolio World Map</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-gold/30 p-2 text-parchment hover:border-saffron hover:text-saffron"
            aria-label="Close World Map"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 overflow-y-auto kingdom-scroll grid grid-cols-1 gap-3 sm:grid-cols-2 pr-1">
          {FORT_LOCATIONS.map((loc) => {
            const visited = visitedIds.has(loc.id);
            const isFirstMission = loc.id === 'resume' && !visited;
            return (
              <div
                key={loc.id}
                className={`rounded-xl border p-4 transition ${
                  isFirstMission
                    ? 'border-saffron bg-saffron/10'
                    : 'border-gold/25 bg-obsidian/75 hover:border-gold/55'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display text-sm font-bold text-gold uppercase">
                        {loc.fortName}
                      </span>
                      {visited && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                      {isFirstMission && (
                        <span className="rounded bg-saffron px-2 py-0.5 text-[10px] font-bold text-obsidian">
                          1st Mission
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-semibold text-parchment">{loc.portfolioTitle}</div>
                    <p className="mt-1 text-xs text-parchment/65">{loc.subtitle}</p>
                  </div>
                </div>

                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => onTeleport(loc)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-gold/35 bg-basalt px-3 py-1.5 text-xs font-semibold text-parchment hover:border-saffron hover:text-gold"
                  >
                    <Navigation className="h-3.5 w-3.5 text-saffron" />
                    Walk Here
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenSection(loc.id)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-saffron px-3 py-1.5 text-xs font-bold text-obsidian hover:bg-gold"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    Open Hall
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
