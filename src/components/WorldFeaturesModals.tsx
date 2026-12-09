import { ExternalLink, ScrollText, Shield, X } from 'lucide-react';
import { ROYAL_NOTICES, SectionId } from '../data/portfolio';
import { WarriorCustomization } from '../three/MarathaWarrior';

const TURBAN_OPTIONS = [
  { label: 'Kesari Saffron', hex: '#e67619' },
  { label: 'Rajwadi Maroon', hex: '#9e1b24' },
  { label: 'Sahyadri Emerald', hex: '#15803d' },
  { label: 'Swarajya Royal Blue', hex: '#1d4ed8' },
];

const TUNIC_OPTIONS = [
  { label: 'Charcoal Slate', hex: '#22252e' },
  { label: 'Deccan Obsidian', hex: '#17191f' },
  { label: 'Forest Moss', hex: '#263829' },
  { label: 'Crimson Regalia', hex: '#52181c' },
];

export function WarriorCustomizerModal({
  customization,
  onChange,
  onClose,
}: {
  customization: WarriorCustomization;
  onChange: (next: WarriorCustomization) => void;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-gold/40 bg-basalt p-6 shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-gold/20 pb-3">
          <div className="flex items-center gap-2.5">
            <Shield className="h-5 w-5 text-saffron" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-saffron">
                Yoddha Customizer
              </p>
              <h3 className="font-display text-lg font-bold text-parchment">Customize Your Warrior</h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-gold/30 p-1.5 text-parchment hover:border-saffron"
            aria-label="Close Customizer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Turban / Pheta & Sash Color */}
        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-gold">
            Pheta Turban &amp; Uparna Color
          </div>
          <div className="grid grid-cols-2 gap-2">
            {TURBAN_OPTIONS.map((opt) => (
              <button
                key={opt.hex}
                type="button"
                onClick={() => onChange({ ...customization, turbanColor: opt.hex })}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                  customization.turbanColor === opt.hex
                    ? 'border-saffron bg-saffron/15 text-parchment'
                    : 'border-gold/20 bg-obsidian/70 text-parchment/80 hover:border-gold/50'
                }`}
              >
                <span className="h-4 w-4 rounded-full border border-white/30" style={{ backgroundColor: opt.hex }} />
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tunic Palette */}
        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-gold">
            Angarkha Tunic Color
          </div>
          <div className="grid grid-cols-2 gap-2">
            {TUNIC_OPTIONS.map((opt) => (
              <button
                key={opt.hex}
                type="button"
                onClick={() => onChange({ ...customization, tunicColor: opt.hex })}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                  customization.tunicColor === opt.hex
                    ? 'border-saffron bg-saffron/15 text-parchment'
                    : 'border-gold/20 bg-obsidian/70 text-parchment/80 hover:border-gold/50'
                }`}
              >
                <span className="h-4 w-4 rounded-full border border-white/30" style={{ backgroundColor: opt.hex }} />
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Armor Finish */}
        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-gold">Cuirass Armor Metal</div>
          <div className="grid grid-cols-3 gap-2">
            {(['steel', 'brass', 'iron'] as const).map((style) => (
              <button
                key={style}
                type="button"
                onClick={() => onChange({ ...customization, armorStyle: style })}
                className={`rounded-lg border py-2 text-xs font-bold uppercase transition ${
                  customization.armorStyle === style
                    ? 'border-saffron bg-saffron text-obsidian'
                    : 'border-gold/20 bg-obsidian/70 text-parchment/80 hover:border-saffron'
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        {/* Cloak & Shield Toggles */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onChange({ ...customization, showCloak: !customization.showCloak })}
            className={`rounded-lg border px-3 py-2.5 text-xs font-semibold transition ${
              customization.showCloak
                ? 'border-gold bg-obsidian text-gold'
                : 'border-white/10 bg-obsidian/50 text-parchment/55'
            }`}
          >
            Back Cloak: {customization.showCloak ? 'Equipped' : 'Hidden'}
          </button>
          <button
            type="button"
            onClick={() => onChange({ ...customization, showShield: !customization.showShield })}
            className={`rounded-lg border px-3 py-2.5 text-xs font-semibold transition ${
              customization.showShield
                ? 'border-gold bg-obsidian text-gold'
                : 'border-white/10 bg-obsidian/50 text-parchment/55'
            }`}
          >
            Dhal Shield: {customization.showShield ? 'Equipped' : 'Hidden'}
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full rounded-xl bg-saffron py-2.5 text-sm font-bold text-obsidian hover:bg-gold"
        >
          Apply Appearance
        </button>
      </div>
    </div>
  );
}

export function RoyalNoticeModal({
  onSelectSection,
  onClose,
}: {
  onSelectSection: (id: SectionId) => void;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-gold/40 bg-basalt p-6 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-gold/20 pb-3">
          <div className="flex items-center gap-2.5">
            <ScrollText className="h-5 w-5 text-saffron" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-saffron">
                Maha Dwar Courtyard Dispatch
              </p>
              <h3 className="font-display text-xl font-bold text-parchment">
                Royal Notice Board (Rajpatra)
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-gold/30 p-1.5 text-parchment hover:border-saffron"
            aria-label="Close Notice Board"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {ROYAL_NOTICES.map((n) => (
            <div
              key={n.title}
              className="flex flex-col justify-between rounded-xl border border-gold/25 bg-obsidian/75 p-4"
            >
              <div>
                <span className="inline-block rounded bg-saffron/15 px-2 py-0.5 text-[10px] font-bold uppercase text-saffron">
                  {n.tag}
                </span>
                <h4 className="mt-2 font-display text-sm font-bold text-parchment">{n.title}</h4>
                <p className="mt-1 text-xs text-parchment/75 leading-relaxed">{n.detail}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSelectSection(n.section);
                }}
                className="mt-3 inline-flex w-fit items-center gap-1 text-xs font-semibold text-gold hover:underline"
              >
                Inspect Record <ExternalLink className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
