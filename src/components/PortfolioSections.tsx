import { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  FolderGit2,
  FolderOpen,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  Printer,
  ScrollText,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENT_PARTICIPATION_DOCS,
  CERTIFICATE_RECORDS,
  CertificateCategory,
  CertificateRecord,
  COLLECTIBLE_SCROLLS,
  CREDLY_PROFILE,
  DocumentArchiveItem,
  EDUCATION_ACADEMIC_CERTIFICATES,
  EDUCATION_LIST,
  GOOGLE_CLOUD_BADGES,
  GOOGLE_DEVELOPER_PROGRAM,
  GOOGLE_SKILLS_PROFILE,
  INNOVATION_HIGHLIGHTS,
  KAGGLE_PROFILE,
  LEADERSHIP_ITEMS,
  PERSONAL_GOVT_DOCUMENTS,
  PERSONAL_INFO,
  PROJECTS,
  RESEARCH_RECORDS,
  ROYAL_NOTICES,
  SectionId,
  SKILL_CATEGORIES,
  SOCIAL_PROFILES,
} from '../data/portfolio';

const CERT_CATEGORIES: ('All' | CertificateCategory)[] = [
  'All',
  'Professional Certificates',
  'Google Badges',
  'Online Learning',
  'Workshops',
  'Hackathons',
  'Participation Certificates',
  'Other Achievements',
];

const BADGE_CATEGORIES = [
  'All',
  'Vertex AI & Prompting',
  'Transformers & Architecture',
  'Generative AI Foundations',
  'Responsible AI',
] as const;

export function PortfolioSectionContent({
  sectionId,
  onNavigate,
}: {
  sectionId: SectionId;
  onNavigate: (id: SectionId) => void;
}) {
  const [skillFilter, setSkillFilter] = useState<string>('All');
  const [certCategory, setCertCategory] = useState<'All' | CertificateCategory>('All');
  const [certSearch, setCertSearch] = useState('');
  const [lightboxCert, setLightboxCert] = useState<CertificateRecord | null>(null);
  const [lightboxDoc, setLightboxDoc] = useState<DocumentArchiveItem | null>(null);
  const [badgeCategory, setBadgeCategory] = useState<(typeof BADGE_CATEGORIES)[number]>('All');
  const [badgeSearch, setBadgeSearch] = useState('');
  const [showPdfPreview, setShowPdfPreview] = useState(false);

  // Contact form state
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState(false);

  const filteredCerts = useMemo(() => {
    const q = certSearch.trim().toLowerCase();
    return CERTIFICATE_RECORDS.filter((c) => {
      const catOk = certCategory === 'All' || c.category === certCategory;
      const searchOk =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [certCategory, certSearch]);

  const filteredBadges = useMemo(() => {
    const q = badgeSearch.trim().toLowerCase();
    return GOOGLE_CLOUD_BADGES.filter((b) => {
      const catOk = badgeCategory === 'All' || b.category === badgeCategory;
      const searchOk = !q || b.title.toLowerCase().includes(q) || b.category.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [badgeCategory, badgeSearch]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(false);

    if (!formState.name.trim() || formState.name.trim().length < 2) {
      setFormError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!formState.subject.trim() || formState.subject.trim().length < 3) {
      setFormError('Please enter a subject.');
      return;
    }
    if (!formState.message.trim() || formState.message.trim().length < 10) {
      setFormError('Please enter a message of at least 10 characters.');
      return;
    }

    setFormSuccess(true);
    const mailto = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      `[Maratha Kingdom Portfolio] ${formState.subject}`
    )}&body=${encodeURIComponent(
      `From: ${formState.name} (${formState.email})\n\n${formState.message}`
    )}`;
    window.open(mailto, '_blank', 'noopener,noreferrer');
  };

  if (sectionId === 'home') {
    return (
      <div className="space-y-6">
        <div className="rounded-xl border border-gold/30 bg-gradient-to-br from-basalt via-obsidian to-basalt p-6 md:p-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-saffron/40 bg-saffron/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-saffron">
            <Compass className="h-3.5 w-3.5" />
            Main Fort — Raigad-Inspired Citadel
          </div>
          <h2 className="mt-4 font-display text-2xl font-bold tracking-wide text-parchment md:text-4xl">
            {PERSONAL_INFO.title}
          </h2>
          <p className="mt-2 text-base font-medium text-gold md:text-lg">{PERSONAL_INFO.headline}</p>
          <p className="mt-1 text-sm italic text-parchment/80">"{PERSONAL_INFO.tagline}"</p>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-parchment/90 md:text-base">
            {PERSONAL_INFO.aboutSummary}
          </p>
          <div className="mt-4 rounded-lg border border-gold/20 bg-obsidian/65 p-3.5 max-w-3xl">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-gold">
              Career Objective
            </span>
            <p className="mt-1 text-xs sm:text-sm text-parchment/85">{PERSONAL_INFO.careerObjective}</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('resume')}
              className="inline-flex items-center gap-2 rounded-lg bg-saffron px-5 py-2.5 text-sm font-semibold text-obsidian shadow-lg transition hover:bg-gold"
            >
              <FileText className="h-4 w-4" />
              Royal Archives (Resume)
            </button>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 rounded-lg border border-gold/40 bg-basalt/80 px-4 py-2.5 text-sm font-semibold text-parchment transition hover:border-saffron hover:text-gold"
            >
              <FolderGit2 className="h-4 w-4" />
              Project Kingdom
            </button>
            <button
              type="button"
              onClick={() => onNavigate('certificates')}
              className="inline-flex items-center gap-2 rounded-lg border border-gold/40 bg-basalt/80 px-4 py-2.5 text-sm font-semibold text-parchment transition hover:border-saffron hover:text-gold"
            >
              <Award className="h-4 w-4" />
              Achievements &amp; Certifications
            </button>
            <button
              type="button"
              onClick={() => onNavigate('documents')}
              className="inline-flex items-center gap-2 rounded-lg border border-gold/40 bg-basalt/80 px-4 py-2.5 text-sm font-semibold text-parchment transition hover:border-saffron hover:text-gold"
            >
              <FolderOpen className="h-4 w-4" />
              My Documents &amp; Certificates
            </button>
            <button
              type="button"
              onClick={() => onNavigate('research')}
              className="inline-flex items-center gap-2 rounded-lg border border-gold/40 bg-basalt/80 px-4 py-2.5 text-sm font-semibold text-parchment transition hover:border-saffron hover:text-gold"
            >
              <ScrollText className="h-4 w-4" />
              Research &amp; Publications
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Location', value: PERSONAL_INFO.location, icon: MapPin },
            { label: 'Google Skills League', value: 'Diamond • 6,138 pts', icon: Sparkles },
            { label: 'Key Projects', value: '4 Core Builds', icon: Code2 },
            { label: 'Verified Credentials', value: '16 Cloud + 15 LinkedIn', icon: ShieldCheck },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-gold/20 bg-basalt/70 p-4 flex items-start gap-3"
            >
              <div className="rounded-lg bg-saffron/15 p-2 text-saffron">
                <stat.icon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-parchment/60">{stat.label}</div>
                <div className="mt-1 text-sm font-semibold text-parchment">{stat.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (sectionId === 'resume') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gold/30 bg-basalt/80 p-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-saffron">
              Mission 1 • Royal Archives
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-parchment">{PERSONAL_INFO.name}</h2>
            <p className="text-sm text-gold">{PERSONAL_INFO.headline}</p>
            <p className="mt-1 text-xs text-parchment/70">
              {PERSONAL_INFO.location} • {PERSONAL_INFO.email} • {PERSONAL_INFO.phone}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 no-print">
            <button
              type="button"
              onClick={() => setShowPdfPreview((v) => !v)}
              className="inline-flex items-center gap-2 rounded-lg border border-gold/40 bg-obsidian px-4 py-2 text-xs font-semibold text-parchment transition hover:border-saffron hover:text-gold"
            >
              <FileText className="h-4 w-4 text-saffron" />
              {showPdfPreview ? 'Hide Original PDF' : 'View Resume'}
            </button>
            <a
              href={PERSONAL_INFO.resumePdfUrl}
              download="Aditya_Tayde_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg bg-saffron px-4 py-2 text-xs font-semibold text-obsidian transition hover:bg-gold"
            >
              <Download className="h-4 w-4" />
              Download Resume PDF
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg border border-gold/40 bg-obsidian px-4 py-2 text-xs font-semibold text-parchment transition hover:border-saffron hover:text-gold"
            >
              <Printer className="h-4 w-4 text-gold" />
              Print Resume
            </button>
          </div>
        </div>

        {showPdfPreview && (
          <div className="overflow-hidden rounded-xl border border-gold/30 bg-obsidian">
            <div className="flex items-center justify-between border-b border-gold/20 px-4 py-2 text-xs text-parchment/70">
              <span>Original Attached Resume PDF</span>
              <a
                href={PERSONAL_INFO.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-gold hover:underline"
              >
                Open in new tab <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <iframe
              src={PERSONAL_INFO.resumePdfUrl}
              title="Aditya Tayde Original Resume PDF"
              className="h-[520px] w-full bg-white"
            />
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="rounded-xl border border-gold/20 bg-basalt/60 p-5">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold">
              Career Objective
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-parchment/85">{PERSONAL_INFO.careerObjective}</p>
          </div>

          <div className="rounded-xl border border-gold/20 bg-basalt/60 p-5">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold">
              Education
            </h3>
            <div className="mt-3 space-y-3">
              {EDUCATION_LIST.map((edu) => (
                <div key={edu.degree} className="border-l-2 border-saffron/70 pl-3">
                  <div className="text-sm font-semibold text-parchment">{edu.degree}</div>
                  {edu.highlight && <div className="text-xs font-semibold text-gold">{edu.highlight}</div>}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gold/20 bg-basalt/60 p-5">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold">
            Technical & Professional Skills
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.category} className="rounded-lg border border-white/10 bg-obsidian/50 p-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-saffron">
                  {cat.category}
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="rounded bg-basalt px-2 py-0.5 text-xs text-parchment/90 border border-gold/15"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="rounded-xl border border-gold/20 bg-basalt/60 p-5">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold">
              Key Projects
            </h3>
            <ul className="mt-3 space-y-2.5">
              {PROJECTS.map((p) => (
                <li key={p.id} className="text-sm">
                  <div className="font-semibold text-parchment">
                    {p.title}{' '}
                    {p.period && <span className="text-xs font-normal text-gold">({p.period})</span>}
                  </div>
                  <div className="text-xs text-parchment/70">{p.technologies.join(' • ')}</div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-gold/20 bg-basalt/60 p-5">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold">
              Leadership & Activities
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-parchment/85 list-disc pl-4">
              {LEADERSHIP_ITEMS.map((item) => (
                <li key={item.title}>{item.description}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  if (sectionId === 'skills') {
    const visibleCategories =
      skillFilter === 'All'
        ? SKILL_CATEGORIES
        : SKILL_CATEGORIES.filter((c) => c.category === skillFilter);

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap gap-2">
          {['All', ...SKILL_CATEGORIES.map((c) => c.category)].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSkillFilter(cat)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                skillFilter === cat
                  ? 'bg-saffron text-obsidian'
                  : 'border border-gold/25 bg-basalt/70 text-parchment/80 hover:border-saffron'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {visibleCategories.map((cat) => (
            <div
              key={cat.category}
              className="rounded-xl border border-gold/25 bg-basalt/75 p-5 shadow-lg transition hover:border-saffron/60"
            >
              <div className="flex items-center gap-2 text-gold">
                <Layers className="h-4 w-4 text-saffron" />
                <h3 className="font-display text-base font-bold tracking-wide">{cat.category}</h3>
              </div>
              <p className="mt-1 text-xs text-parchment/65">{cat.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-gold/25 bg-obsidian/80 px-3 py-1.5 text-xs font-medium text-parchment"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (sectionId === 'projects') {
    return (
      <div className="space-y-5">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-xl border border-gold/25 bg-basalt/75 p-5 shadow-lg transition hover:border-saffron/60"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-saffron/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-saffron">
                    Mission 0{idx + 1}
                  </span>
                  {project.period && (
                    <span className="text-xs font-medium text-gold">{project.period}</span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-parchment">{project.title}</h3>
                {project.category && (
                  <div className="mt-0.5 text-xs font-medium text-gold/90">{project.category}</div>
                )}

                {project.previewImage && (
                  <img
                    src={project.previewImage}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    className="mt-3 h-40 w-full rounded-lg border border-gold/20 object-cover bg-obsidian"
                  />
                )}

                <p className="mt-3 text-sm leading-relaxed text-parchment/80">{project.description}</p>

                <div className="mt-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-parchment/55">
                    Key Features
                  </div>
                  <ul className="mt-1.5 space-y-1">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs text-parchment/85">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-saffron" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-gold/20 bg-obsidian/70 px-2.5 py-1 text-[11px] font-medium text-gold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(project.githubProfileUrl || project.liveDemoUrl) && (
                  <div className="flex flex-wrap gap-2">
                    {project.githubProfileUrl && (
                      <a
                        href={project.githubProfileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-gold/30 bg-obsidian px-3 py-1.5 text-xs font-semibold text-parchment hover:border-saffron hover:text-gold"
                      >
                        GitHub <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-saffron px-3 py-1.5 text-xs font-bold text-obsidian hover:bg-gold"
                      >
                        Live Showcase <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="rounded-xl border border-gold/20 bg-obsidian/70 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-parchment/75">
            Explore public source repositories on Aditya&apos;s verified GitHub profiles:
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href="https://github.com/adityatayde111-lgtm"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-gold/30 bg-basalt px-3 py-1.5 text-xs font-semibold text-gold hover:border-saffron"
            >
              github.com/adityatayde111-lgtm <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://github.com/AdityaTayde30"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-gold/30 bg-basalt px-3 py-1.5 text-xs font-semibold text-gold hover:border-saffron"
            >
              github.com/AdityaTayde30 <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (sectionId === 'education') {
    return (
      <div className="space-y-4">
        {EDUCATION_LIST.map((edu) => (
          <div
            key={edu.degree}
            className="rounded-xl border border-gold/30 bg-basalt/75 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-saffron/15 p-3 text-saffron">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-parchment">{edu.degree}</h3>
                <p className="mt-1 text-sm text-parchment/75">{edu.details}</p>
              </div>
            </div>
            {edu.highlight && (
              <div className="shrink-0 rounded-lg border border-gold/40 bg-obsidian/80 px-4 py-2 text-center">
                <div className="text-xs uppercase tracking-wider text-parchment/60">Result</div>
                <div className="text-sm font-bold text-gold">{edu.highlight}</div>
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  if (sectionId === 'certificates') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gold/30 bg-basalt/75 p-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-saffron">
              Google Cloud &amp; Developer Credentials
            </div>
            <p className="text-xs text-parchment/75 mt-0.5">
              16 Google Cloud Skills Boost Badges (Diamond League • 6,138 pts) &amp; Google Developer Program records.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('google-badges')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-saffron px-4 py-2 text-xs font-bold text-obsidian hover:bg-gold"
          >
            <ShieldCheck className="h-4 w-4" />
            View Google Badges &amp; Developer Profile
          </button>
        </div>

        {/* Verified Kaggle Account & Earned Badges */}
        <div className="rounded-xl border border-gold/30 bg-basalt/75 p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-saffron">
                Kaggle Data Science &amp; ML Profile
              </div>
              <h3 className="font-display text-base font-bold text-parchment">
                {KAGGLE_PROFILE.name} (@{KAGGLE_PROFILE.username})
              </h3>
              <p className="text-xs text-parchment/75">
                3 Earned Badges • November 13, 2026 — 1 Year on Kaggle, Python Coder, Dataset Creator
              </p>
            </div>
            <a
              href={KAGGLE_PROFILE.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-saffron px-4 py-2 text-xs font-bold text-obsidian hover:bg-gold"
            >
              Open Kaggle Profile <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {KAGGLE_PROFILE.badges.map((kb) => (
              <button
                key={kb.title}
                type="button"
                onClick={() =>
                  setLightboxCert({
                    id: kb.title,
                    title: `Kaggle Badge: ${kb.title}`,
                    issuer: 'Kaggle',
                    category: 'Other Achievements',
                    date: kb.earnedDate,
                    description: `Earned on ${kb.earnedDate}`,
                    image: kb.image,
                    verificationUrl: KAGGLE_PROFILE.profileUrl,
                  })
                }
                className="flex items-center gap-3 rounded-xl border border-gold/25 bg-obsidian/70 p-2.5 text-left transition hover:border-saffron/70"
              >
                <img
                  src={kb.image}
                  alt={kb.title}
                  className="h-14 w-20 rounded-md object-cover bg-white shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-parchment truncate">{kb.title}</div>
                  <div className="text-[11px] text-gold">{kb.earnedDate}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Verified Credly Account & 4 Digital Credentials */}
        <div className="rounded-xl border border-gold/30 bg-basalt/75 p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-saffron">
                Credly Digital Credential Profile
              </div>
              <h3 className="font-display text-base font-bold text-parchment">
                {CREDLY_PROFILE.name} — 4 Verified Credly Badges
              </h3>
              <p className="text-xs text-parchment/75">
                MongoDB AI &amp; Agents, AWS Knowledge: Serverless, and Google Cloud Prompt Design in Vertex AI
              </p>
            </div>
            <a
              href={CREDLY_PROFILE.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-saffron px-4 py-2 text-xs font-bold text-obsidian hover:bg-gold"
            >
              Open Credly Profile <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CREDLY_PROFILE.badges.map((cb) => (
              <div
                key={cb.verificationUrl}
                className="flex flex-col justify-between rounded-xl border border-gold/25 bg-obsidian/75 p-3 transition hover:border-saffron/70"
              >
                <div className="flex flex-col items-center text-center">
                  <img
                    src={cb.image}
                    alt={cb.title}
                    loading="lazy"
                    className="h-24 w-24 object-contain"
                  />
                  <div className="mt-2 text-xs font-bold text-parchment leading-snug">{cb.title}</div>
                  <div className="mt-0.5 text-[11px] text-saffron">{cb.issuer}</div>
                </div>
                <a
                  href={cb.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center justify-center gap-1 text-xs font-semibold text-gold hover:underline"
                >
                  Verify Credly Badge <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* LinkedIn Learning Quick Highlight Banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gold/30 bg-basalt/75 p-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-saffron">
              LinkedIn Learning — 15 Course Completion Certificates
            </div>
            <p className="mt-0.5 text-xs text-parchment/75">
              SDLC, Agile Software Development, Clean Coding, UML, Jira, Software Testing/QA, Critical Thinking &amp; AI for Software Testers — each with verified Certificate ID.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCertCategory('Online Learning')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-saffron px-4 py-2 text-xs font-bold text-obsidian hover:bg-gold"
          >
            <BookOpen className="h-4 w-4" />
            Filter LinkedIn Learning (15)
          </button>
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-parchment/50" />
            <input
              type="text"
              value={certSearch}
              onChange={(e) => setCertSearch(e.target.value)}
              placeholder="Search certificates, issuers, or topics..."
              className="w-full rounded-lg border border-gold/25 bg-obsidian/90 py-2 pl-9 pr-3 text-sm text-parchment placeholder:text-parchment/45 focus:border-saffron focus:outline-none"
            />
          </div>
          <div className="text-xs text-parchment/65">
            Showing {filteredCerts.length} of {CERTIFICATE_RECORDS.length} source-verified records
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {CERT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCertCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                certCategory === cat
                  ? 'bg-saffron text-obsidian'
                  : 'border border-gold/25 bg-basalt/70 text-parchment/80 hover:border-saffron'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredCerts.map((cert) => (
            <div
              key={cert.id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-gold/25 bg-basalt/75 transition hover:border-saffron/60"
            >
              <div>
                {cert.image && (
                  <button
                    type="button"
                    onClick={() => setLightboxCert(cert)}
                    className="group relative block h-44 w-full overflow-hidden bg-obsidian text-left"
                  >
                    <img
                      src={cert.image}
                      alt={cert.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <span className="absolute bottom-2 right-2 rounded bg-obsidian/80 px-2 py-0.5 text-[10px] font-semibold text-gold border border-gold/30">
                      Click to enlarge
                    </span>
                  </button>
                )}
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-gold/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold">
                      {cert.category}
                    </span>
                    {cert.date && <span className="text-[11px] text-parchment/65">{cert.date}</span>}
                  </div>
                  <h4 className="mt-2 font-display text-sm font-bold text-parchment">{cert.title}</h4>
                  <div className="mt-0.5 text-xs font-medium text-saffron">{cert.issuer}</div>
                  <p className="mt-2 text-xs leading-relaxed text-parchment/75">{cert.description}</p>
                  {cert.credentialId && (
                    <div className="mt-2 break-all rounded bg-obsidian/70 px-2 py-1 text-[10px] text-parchment/70">
                      Credential ID: {cert.credentialId}
                    </div>
                  )}
                </div>
              </div>

              {cert.verificationUrl && (
                <div className="border-t border-white/10 px-4 py-2.5">
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold hover:underline"
                  >
                    Verify Source Record <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Certificate Lightbox */}
        {lightboxCert && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
            onClick={() => setLightboxCert(null)}
          >
            <div
              className="relative max-w-3xl w-full rounded-xl border border-gold/40 bg-basalt p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between gap-4">
                <div>
                  <h4 className="font-display text-base font-bold text-parchment">{lightboxCert.title}</h4>
                  <p className="text-xs text-gold">{lightboxCert.issuer}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxCert(null)}
                  className="rounded-lg border border-gold/30 p-1.5 text-parchment hover:border-saffron hover:text-saffron"
                  aria-label="Close certificate preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {lightboxCert.image && (
                <img
                  src={lightboxCert.image}
                  alt={lightboxCert.title}
                  className="max-h-[75vh] w-full rounded-lg object-contain bg-obsidian"
                />
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (sectionId === 'documents') {
    const documentGroups: {
      number: string;
      heading: string;
      subtitle: string;
      items: DocumentArchiveItem[];
    }[] = [
      {
        number: '1',
        heading: '1. Personal & Government Documents',
        subtitle:
          'Official birth, caste & non-creamy layer, age/nationality/domicile, identity, and personal archive records from uploaded PDFs.',
        items: PERSONAL_GOVT_DOCUMENTS,
      },
      {
        number: '2',
        heading: '2. Education & Academic Certificates',
        subtitle:
          'Verified university grade statements, school leaving certificate, and MS-CIT certification with institution, marks, and issue date.',
        items: EDUCATION_ACADEMIC_CERTIFICATES,
      },
      {
        number: '3',
        heading: '3. Achievements & Participation Certificates',
        subtitle:
          'Satkaam Foundation Campus to Corporate (Set B), Smart India Hackathon nomination, SIBSA appreciation, MTSE, and state drawing examination records.',
        items: ACHIEVEMENT_PARTICIPATION_DOCS,
      },
    ];

    return (
      <div className="space-y-8">
        <div className="rounded-xl border border-gold/30 bg-basalt/75 p-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-lg font-bold text-parchment">
              Verified Document &amp; Certificate Vault
            </h3>
            <p className="text-xs text-parchment/75">
              Extracted strictly from the 3 uploaded PDF source archives. Click any document scan to inspect full size.
            </p>
          </div>
          <div className="text-xs font-semibold text-gold shrink-0">
            3 Sections • {PERSONAL_GOVT_DOCUMENTS.length + EDUCATION_ACADEMIC_CERTIFICATES.length + ACHIEVEMENT_PARTICIPATION_DOCS.length} Records
          </div>
        </div>

        {documentGroups.map((group) => (
          <section
            key={group.number}
            aria-labelledby={`doc-group-${group.number}`}
            className="space-y-4 rounded-xl border border-gold/25 bg-obsidian/55 p-5"
          >
            <div className="border-b border-gold/20 pb-3">
              <h3
                id={`doc-group-${group.number}`}
                className="font-display text-lg font-bold text-gold"
              >
                {group.heading}
              </h3>
              <p className="mt-1 text-xs text-parchment/75">{group.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {group.items.map((doc) => (
                <div
                  key={doc.id}
                  className="flex flex-col justify-between rounded-xl border border-gold/20 bg-basalt/80 overflow-hidden transition hover:border-saffron/60"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setLightboxDoc(doc)}
                      className="group relative block h-48 w-full overflow-hidden bg-black/50 text-left"
                      aria-label={`View full scan of ${doc.title}`}
                    >
                      <img
                        src={doc.image}
                        alt={doc.title}
                        loading="lazy"
                        className="h-full w-full object-contain bg-obsidian/90 p-1.5 transition duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="absolute right-2.5 bottom-2.5 rounded bg-obsidian/85 px-2 py-0.5 text-[10px] font-semibold text-gold border border-gold/30">
                        Inspect Document
                      </span>
                    </button>

                    <div className="p-4 space-y-2">
                      <h4 className="font-display text-sm font-bold text-parchment leading-snug">
                        {doc.title}
                      </h4>
                      <div className="text-xs text-saffron font-medium">
                        {doc.institutionOrAuthority}
                      </div>

                      {doc.marksOrResult && (
                        <div className="rounded-md border border-emerald-400/25 bg-emerald-950/35 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-200">
                          Result / Marks: {doc.marksOrResult}
                        </div>
                      )}

                      <p className="text-xs leading-relaxed text-parchment/80">{doc.details}</p>
                    </div>
                  </div>

                  {(doc.issueDate || doc.referenceNumber) && (
                    <div className="border-t border-white/10 bg-obsidian/65 px-4 py-2.5 text-[11px] text-parchment/75 space-y-0.5">
                      {doc.issueDate && (
                        <div>
                          <span className="text-gold font-semibold">Issue Date:</span> {doc.issueDate}
                        </div>
                      )}
                      {doc.referenceNumber && (
                        <div className="truncate">
                          <span className="text-gold font-semibold">Reference:</span> {doc.referenceNumber}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}

        {lightboxDoc && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
            onClick={() => setLightboxDoc(null)}
          >
            <div
              className="relative max-w-3xl w-full rounded-xl border border-gold/40 bg-basalt p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between gap-4">
                <div>
                  <h4 className="font-display text-base font-bold text-parchment">{lightboxDoc.title}</h4>
                  <p className="text-xs text-gold">{lightboxDoc.institutionOrAuthority}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxDoc(null)}
                  className="rounded-lg border border-gold/30 p-1.5 text-parchment hover:border-saffron hover:text-saffron"
                  aria-label="Close document preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <img
                src={lightboxDoc.image}
                alt={lightboxDoc.title}
                className="max-h-[75vh] w-full rounded-lg object-contain bg-obsidian"
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  if (sectionId === 'google-badges') {
    return (
      <div className="space-y-8">
        {/* Google Cloud Skills Boost Section */}
        <div className="space-y-5">
          <div className="flex flex-col gap-4 rounded-xl border border-gold/30 bg-gradient-to-r from-basalt via-obsidian to-basalt p-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <img
                src={GOOGLE_SKILLS_PROFILE.leagueImage}
                alt="Google Cloud Diamond League"
                className="h-16 w-16 rounded-xl object-contain bg-white p-1"
              />
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-saffron">
                  Google Cloud Skills Boost
                </div>
                <h3 className="font-display text-xl font-bold text-parchment">
                  {GOOGLE_SKILLS_PROFILE.name} — {GOOGLE_SKILLS_PROFILE.league}
                </h3>
                <p className="text-sm text-gold">
                  {GOOGLE_SKILLS_PROFILE.points} • {GOOGLE_SKILLS_PROFILE.memberSince} • 16 Badges
                </p>
              </div>
            </div>

            <a
              href={GOOGLE_SKILLS_PROFILE.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-saffron px-4 py-2.5 text-xs font-semibold text-obsidian transition hover:bg-gold"
            >
              Open Google Skills Profile <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-parchment/50" />
              <input
                type="text"
                value={badgeSearch}
                onChange={(e) => setBadgeSearch(e.target.value)}
                placeholder="Search Google Cloud badges..."
                className="w-full rounded-lg border border-gold/25 bg-obsidian/90 py-2 pl-9 pr-3 text-sm text-parchment placeholder:text-parchment/45 focus:border-saffron focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {BADGE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setBadgeCategory(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    badgeCategory === cat
                      ? 'bg-saffron text-obsidian'
                      : 'border border-gold/25 bg-basalt/70 text-parchment/80 hover:border-saffron'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredBadges.map((badge) => (
              <div
                key={badge.title}
                className="flex flex-col justify-between rounded-xl border border-gold/25 bg-basalt/75 p-4 transition hover:border-saffron/60"
              >
                <div>
                  <div className="flex h-36 items-center justify-center overflow-hidden rounded-lg bg-white p-2">
                    <img
                      src={badge.image}
                      alt={badge.title}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="mt-3 text-[10px] font-semibold uppercase tracking-wider text-saffron">
                    {badge.category}
                  </div>
                  <h4 className="mt-1 text-sm font-bold text-parchment">{badge.title}</h4>
                  <p className="mt-1 text-xs text-parchment/65">
                    {badge.earnedDate ? `Earned ${badge.earnedDate}` : 'Completed on Google Cloud Skills'}
                  </p>
                </div>

                {badge.verificationUrl && (
                  <a
                    href={badge.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-gold hover:underline"
                  >
                    Verify Badge <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Separate Google Developer Program & Google Builders Hub Section */}
        <div className="rounded-xl border border-gold/30 bg-basalt/65 p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                Google Developer Program &amp; Google Builders Hub
              </span>
              <h3 className="font-display text-lg font-bold text-parchment">
                Google Developer &amp; Builders Hub Badges (8 Badges)
              </h3>
            </div>
            <a
              href={GOOGLE_DEVELOPER_PROGRAM.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-saffron px-3.5 py-2 text-xs font-bold text-obsidian hover:bg-gold"
            >
              Open Google Builders Hub Profile <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GOOGLE_DEVELOPER_PROGRAM.buildersHubBadges.map((badge) => (
              <div
                key={badge.title}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-gold/25 bg-obsidian/80 transition hover:border-saffron/65"
              >
                <div>
                  <div className="h-44 w-full overflow-hidden bg-black/70">
                    <img
                      src={badge.image}
                      alt={badge.title}
                      loading="lazy"
                      className="h-full w-full object-contain p-1"
                    />
                  </div>
                  <div className="p-3.5 space-y-1">
                    <h4 className="font-display text-sm font-bold text-parchment leading-snug">
                      {badge.title}
                    </h4>
                    {badge.earnedDate && (
                      <div className="text-[11px] font-semibold text-saffron">
                        Earned {badge.earnedDate}
                      </div>
                    )}
                    <p className="text-xs text-parchment/75 leading-relaxed">{badge.subtitle}</p>
                  </div>
                </div>

                <div className="border-t border-white/10 px-3.5 py-2.5">
                  <a
                    href={badge.badgeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold hover:underline"
                  >
                    Open Badge <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-gold/15">
            <div className="text-xs font-semibold uppercase tracking-wider text-gold/85 mb-3">
              Verified Developer Program Records
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {GOOGLE_DEVELOPER_PROGRAM.records.map((rec) => (
                <div
                  key={rec.title}
                  className="flex flex-col sm:flex-row gap-4 rounded-xl border border-white/10 bg-obsidian/70 p-4"
                >
                  <img
                    src={rec.image}
                    alt={rec.title}
                    className="h-24 w-full sm:w-36 rounded-lg object-cover bg-white shrink-0"
                  />
                  <div className="flex flex-col justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-parchment">{rec.title}</h4>
                      <p className="text-xs text-saffron">{rec.issuer}</p>
                      <p className="mt-1 text-xs text-parchment/75">{rec.description}</p>
                    </div>
                    <a
                      href={rec.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-gold hover:underline"
                    >
                      View Record <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (sectionId === 'innovation') {
    return (
      <div className="space-y-5">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {INNOVATION_HIGHLIGHTS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between rounded-xl border border-gold/25 bg-basalt/75 p-5"
            >
              <div>
                <div className="inline-flex items-center gap-1.5 rounded bg-saffron/15 px-2.5 py-0.5 text-[11px] font-semibold text-saffron">
                  <Cpu className="h-3.5 w-3.5" />
                  {item.category}
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-parchment">{item.title}</h3>
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="mt-3 h-40 w-full rounded-lg object-cover border border-gold/20"
                  />
                )}
                <p className="mt-3 text-sm leading-relaxed text-parchment/80">{item.description}</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-gold/20 bg-obsidian/80 px-2.5 py-0.5 text-[11px] text-gold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (sectionId === 'research') {
    return (
      <div className="space-y-5">
        <div className="rounded-xl border border-gold/30 bg-basalt/70 p-4 text-xs text-parchment/80">
          Verified scholarly work and actual editorial status derived directly from uploaded source records. No unverified or unpublished papers are claimed as published.
        </div>

        {RESEARCH_RECORDS.map((rec) => (
          <div
            key={rec.title}
            className="rounded-xl border border-gold/30 bg-basalt/80 p-6 space-y-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded bg-amber-500/15 border border-amber-400/35 px-2.5 py-1 text-[11px] font-semibold text-amber-200">
                  <ScrollText className="h-3.5 w-3.5" />
                  Status: {rec.status}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-parchment">{rec.title}</h3>
                <p className="mt-1 text-sm font-medium text-gold">{rec.publisherSystem}</p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-parchment/85">{rec.statusNote}</p>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-obsidian/70 p-4 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-saffron">
                  Listed Authors &amp; Affiliation
                </div>
                <p className="text-xs text-parchment/70">{rec.affiliation}</p>
                <ul className="space-y-2">
                  {rec.authors.map((a) => (
                    <li key={a.name} className="flex items-center justify-between gap-2 text-xs border-b border-white/5 pb-1.5">
                      <span className="font-semibold text-parchment">{a.name}</span>
                      {a.roleNote && <span className="text-gold/85">{a.roleNote}</span>}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-white/10 bg-obsidian/70 p-4 space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-saffron">
                  Source Submission Evidence (LinkedIn PDF)
                </div>
                <img
                  src={rec.evidenceImage}
                  alt="IGI Global Scientific Publishing eEditorial Discovery proposal evidence"
                  className="w-full rounded-lg border border-gold/25 object-contain bg-white max-h-60"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (sectionId === 'leadership') {
    return (
      <div className="space-y-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {LEADERSHIP_ITEMS.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-gold/25 bg-basalt/75 p-5 flex flex-col justify-between"
            >
              <div>
                <div className="rounded-lg bg-saffron/15 p-2.5 w-fit text-saffron">
                  <Users className="h-5 w-5" />
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-parchment">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-parchment/80">{item.description}</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded border border-gold/20 bg-obsidian/70 px-2.5 py-0.5 text-[11px] text-gold"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (sectionId === 'shantivan') {
    return (
      <div className="space-y-6">
        <div className="rounded-xl border border-emerald-500/35 bg-gradient-to-br from-emerald-950/35 via-basalt to-obsidian p-6">
          <div className="text-xs font-semibold uppercase tracking-widest text-emerald-300">
            Outer Village Sanctuary &bull; Exploration Codex
          </div>
          <h3 className="mt-1 font-display text-2xl font-bold text-parchment">
            Shantivan — Garden, Knowledge Scrolls &amp; Kingdom Notices
          </h3>
          <p className="mt-2 text-sm text-parchment/80 leading-relaxed max-w-3xl">
            Beyond the stone bridge of Maha Dwar lies Shantivan Garden and Peth Village. Explore the citadel ramparts, village groves, and the hidden Gupt Bhuyar passage behind the east wall to gather all Knowledge Scrolls revealing Aditya&apos;s engineering work.
          </p>
        </div>

        <div className="space-y-3">
          <h4 className="font-display text-lg font-bold text-gold">Royal Notice Board (Rajpatra)</h4>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {ROYAL_NOTICES.map((notice) => (
              <div
                key={notice.title}
                className="flex flex-col justify-between rounded-xl border border-gold/25 bg-basalt/75 p-4"
              >
                <div>
                  <span className="inline-block rounded bg-saffron/15 px-2 py-0.5 text-[10px] font-bold uppercase text-saffron">
                    {notice.tag}
                  </span>
                  <h5 className="mt-2 text-sm font-bold text-parchment">{notice.title}</h5>
                  <p className="mt-1 text-xs text-parchment/75">{notice.detail}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(notice.section)}
                  className="mt-3 inline-flex w-fit items-center gap-1 text-xs font-semibold text-gold hover:underline"
                >
                  Open Hall <ExternalLink className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-display text-lg font-bold text-gold">
            Collectible Knowledge Scrolls ({COLLECTIBLE_SCROLLS.length} Lore Scrolls)
          </h4>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {COLLECTIBLE_SCROLLS.map((scroll) => (
              <div
                key={scroll.id}
                className="flex flex-col justify-between rounded-xl border border-gold/25 bg-obsidian/70 p-4"
              >
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-saffron">
                    {scroll.locationName}
                  </div>
                  <h5 className="mt-1 font-display text-sm font-bold text-parchment">{scroll.title}</h5>
                  <p className="mt-1.5 text-xs text-parchment/80 leading-relaxed">{scroll.fact}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(scroll.targetSection)}
                  className="mt-3 inline-flex w-fit items-center gap-1 text-xs font-semibold text-gold hover:underline"
                >
                  Visit {scroll.category}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Contact / Nazar Buruj
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-xl border border-gold/30 bg-basalt/75 p-5 space-y-4">
            <h3 className="font-display text-lg font-bold text-gold">Direct Dispatch</h3>
            <div className="space-y-3">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-3 rounded-lg border border-gold/20 bg-obsidian/80 p-3.5 transition hover:border-saffron"
              >
                <Mail className="h-5 w-5 text-saffron" />
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-parchment/60">Email</div>
                  <div className="text-sm font-semibold text-parchment">{PERSONAL_INFO.email}</div>
                </div>
              </a>
              <a
                href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 rounded-lg border border-gold/20 bg-obsidian/80 p-3.5 transition hover:border-saffron"
              >
                <Phone className="h-5 w-5 text-saffron" />
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-parchment/60">Phone</div>
                  <div className="text-sm font-semibold text-parchment">{PERSONAL_INFO.phone}</div>
                </div>
              </a>
              <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-obsidian/60 p-3.5">
                <MapPin className="h-5 w-5 text-gold" />
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-parchment/60">Location</div>
                  <div className="text-sm font-semibold text-parchment">{PERSONAL_INFO.location}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gold/25 bg-basalt/75 p-5">
            <h3 className="font-display text-base font-bold text-gold mb-3">
              Professional & Social Profiles
            </h3>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {SOCIAL_PROFILES.map((profile) => (
                <a
                  key={profile.name}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 rounded-lg border border-gold/20 bg-obsidian/75 px-3 py-2.5 text-left transition hover:border-saffron"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-parchment">
                      <Globe className="h-3.5 w-3.5 text-saffron shrink-0" />
                      <span className="truncate">{profile.name}</span>
                    </div>
                    <div className="truncate text-[11px] text-parchment/65">{profile.handle}</div>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-gold" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Form with Validation */}
        <form
          onSubmit={handleContactSubmit}
          noValidate
          className="rounded-xl border border-gold/30 bg-basalt/75 p-6 space-y-4"
        >
          <div className="flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-saffron" />
            <h3 className="font-display text-lg font-bold text-parchment">Send a Royal Scroll</h3>
          </div>
          <p className="text-xs text-parchment/70">
            Seeking software engineering and AI/ML internship opportunities.
          </p>

          <div>
            <label htmlFor="contact-name" className="block text-xs font-semibold text-gold mb-1">
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={formState.name}
              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
              placeholder="Enter your name"
              className="w-full rounded-lg border border-gold/25 bg-obsidian px-3.5 py-2.5 text-sm text-parchment focus:border-saffron focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-xs font-semibold text-gold mb-1">
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              value={formState.email}
              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-gold/25 bg-obsidian px-3.5 py-2.5 text-sm text-parchment focus:border-saffron focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="contact-subject" className="block text-xs font-semibold text-gold mb-1">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={formState.subject}
              onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
              placeholder="Internship / Collaboration Inquiry"
              className="w-full rounded-lg border border-gold/25 bg-obsidian px-3.5 py-2.5 text-sm text-parchment focus:border-saffron focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-semibold text-gold mb-1">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              placeholder="Write your message..."
              className="w-full rounded-lg border border-gold/25 bg-obsidian px-3.5 py-2.5 text-sm text-parchment focus:border-saffron focus:outline-none"
            />
          </div>

          {formError && (
            <div className="rounded-lg border border-red-500/40 bg-red-950/50 px-3 py-2 text-xs text-red-200">
              {formError}
            </div>
          )}
          {formSuccess && (
            <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/50 px-3 py-2 text-xs text-emerald-200">
              Message validated! Opening your email client to dispatch to {PERSONAL_INFO.email}.
            </div>
          )}

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-saffron px-5 py-2.5 text-sm font-semibold text-obsidian transition hover:bg-gold"
          >
            <Send className="h-4 w-4" />
            Dispatch Message
          </button>
        </form>
      </div>
    </div>
  );
}

export function getSectionIcon(id: SectionId) {
  switch (id) {
    case 'home':
      return Compass;
    case 'resume':
      return FileText;
    case 'skills':
      return Layers;
    case 'projects':
      return FolderGit2;
    case 'education':
      return BookOpen;
    case 'certificates':
      return Award;
    case 'documents':
      return FolderOpen;
    case 'google-badges':
      return ShieldCheck;
    case 'innovation':
      return Cpu;
    case 'research':
      return ScrollText;
    case 'leadership':
      return Users;
    case 'shantivan':
      return Compass;
    case 'contact':
      return Mail;
  }
}
