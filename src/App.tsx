import { useState, useEffect } from "react";
import { cn } from "./utils/cn";

// --- Icons (inline SVGs) ---

const IconCheck = ({ className }: { className?: string }) => (
  <svg className={cn("h-5 w-5 shrink-0", className)} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const IconMicrophone = ({ className }: { className?: string }) => (
  <svg className={cn("h-6 w-6", className)} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 10v2a7 7 0 0 1-14 0v-2" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 19v4M8 23h8" />
  </svg>
);

const IconGlobe = ({ className }: { className?: string }) => (
  <svg className={cn("h-6 w-6", className)} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const IconVideo = ({ className }: { className?: string }) => (
  <svg className={cn("h-6 w-6", className)} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <polygon points="23 7 16 12 23 17 23 7" />
    <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
  </svg>
);



const IconStar = ({ className }: { className?: string }) => (
  <svg className={cn("h-6 w-6", className)} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const IconSmartphone = ({ className }: { className?: string }) => (
  <svg className={cn("h-6 w-6", className)} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
    <path d="M12 18h.01" />
  </svg>
);

const IconWebsite = ({ className }: { className?: string }) => (
  <svg className={cn("h-6 w-6", className)} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
    <path d="M8 21h8M12 17v4" />
  </svg>
);

const IconChevronDown = ({ className }: { className?: string }) => (
  <svg className={cn("h-5 w-5", className)} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

const IconMenu = ({ className }: { className?: string }) => (
  <svg className={cn("h-6 w-6", className)} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const IconClose = ({ className }: { className?: string }) => (
  <svg className={cn("h-6 w-6", className)} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const IconWhatsApp = ({ className }: { className?: string }) => (
  <svg className={cn("h-6 w-6", className)} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

// --- Navigation ---

const navLinks = [
  { label: "Beranda", href: "#hero" },
  { label: "Materi", href: "#materi" },
  { label: "Output", href: "#output" },
  { label: "Manfaat", href: "#manfaat" },
  { label: "Narasumber", href: "#narasumber" },
  { label: "Kontak", href: "#kontak" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg shadow-slate-900/5 border-b border-slate-100"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a
            href="#hero"
            className={cn(
              "text-lg font-bold tracking-tight transition-colors",
              scrolled ? "text-slate-900" : "text-white"
            )}
          >
            <span className="text-amber-400">Speak</span>Brand
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  scrolled
                    ? "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                )}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#kontak"
              className="ml-3 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-amber-500/25 transition-all hover:bg-amber-600 hover:shadow-amber-500/40"
            >
              <IconWhatsApp className="h-4 w-4" />
              Daftar Sekarang
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={cn(
              "rounded-lg p-2 transition-colors md:hidden",
              scrolled
                ? "text-slate-600 hover:bg-slate-100"
                : "text-white hover:bg-white/10"
            )}
          >
            {menuOpen ? <IconClose /> : <IconMenu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="border-t border-slate-200 bg-white pb-4 md:hidden">
            <div className="mt-2 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#kontak"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-amber-500/25 transition-all hover:bg-amber-600"
              >
                <IconWhatsApp className="h-4 w-4" />
                Daftar Sekarang
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

// --- Section Components ---

function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-700 ring-1 ring-amber-200/60">
      {children}
    </span>
  );
}

function SectionTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={cn("text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl", className)}>
      {children}
    </h2>
  );
}

function SectionSubtitle({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 text-lg leading-relaxed text-slate-500 max-w-2xl">{children}</p>;
}

// --- Card Components ---

function MaterialCard({
  session,
  title,
  subtitle,
  items,
  icon,
  colorClass,
}: {
  session: string;
  title: string;
  subtitle: string;
  items: { label: string; subitems: string[] }[];
  icon: React.ReactNode;
  colorClass: string;
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-200/50 transition-all hover:shadow-xl hover:shadow-slate-200/80 sm:p-8">
      {/* Gradient bar on top */}
      <div className={cn("absolute top-0 left-0 right-0 h-1.5", colorClass)} />
      <div className="mb-5 inline-flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
        {icon}
        {session}
      </div>
      <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">{subtitle}</p>
      <div className="mt-6 space-y-5">
        {items.map((item, idx) => (
          <div key={idx}>
            <h4 className="flex items-start gap-2 text-sm font-semibold text-slate-800">
              <span className={cn("mt-0.5 h-5 w-5 shrink-0 rounded-full flex items-center justify-center text-[10px] font-bold text-white", colorClass)}>
                {idx + 1}
              </span>
              {item.label}
            </h4>
            <ul className="mt-2 ml-7 space-y-1">
              {item.subitems.map((sub, sIdx) => (
                <li key={sIdx} className="flex items-start gap-2 text-sm text-slate-500">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-400" />
                  {sub}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function OutputCard({
  icon,
  title,
  description,
  details,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  details: string[];
}) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-200/50 transition-all hover:shadow-xl hover:shadow-slate-200/80 sm:p-8">
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-500 text-white shadow-lg shadow-amber-200">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">{description}</p>
      <ul className="mt-4 space-y-1.5">
        {details.map((d, idx) => (
          <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
            <IconCheck className="mt-0.5 h-4 w-4 text-emerald-500" />
            {d}
          </li>
        ))}
      </ul>
    </div>
  );
}

function BenefitItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
      <IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
      <span className="text-sm font-medium text-slate-700">{children}</span>
    </li>
  );
}



// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      <Navbar />

      {/* ========== HERO SECTION ========== */}
      <section
        id="hero"
        className="relative flex min-h-screen items-center overflow-hidden bg-slate-950"
      >
        {/* Background image with overlay */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-bg.jpg"
            alt=""
            className="h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-slate-950/85 to-indigo-950/90" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
          {/* Decorative grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="max-w-2xl">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-sm font-medium text-amber-300 backdrop-blur-sm">
              <IconStar className="h-4 w-4" />
              Workshop Nasional
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Public Speaking{" "}
              <span className="bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">
                & Digital
              </span>
              <br />
              Personal Branding
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              Bangun Kepercayaan Diri, Tingkatkan Kemampuan Berbicara, dan Ciptakan Karya
              Digital Personal yang Profesional
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-400">
              Di era digital, kemampuan berbicara di depan umum dan membangun personal branding
              menjadi salah satu keterampilan paling penting untuk pelajar, mahasiswa, guru,
              karyawan, wirausaha, maupun profesional.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#kontak"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-3.5 text-base font-semibold text-white shadow-xl shadow-amber-500/30 transition-all hover:from-amber-600 hover:to-amber-700 hover:shadow-2xl hover:shadow-amber-500/40"
              >
                <IconWhatsApp className="h-5 w-5" />
                Daftar Workshop
              </a>
              <a
                href="#materi"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/30"
              >
                Lihat Materi
                <IconChevronDown className="h-4 w-4" />
              </a>
            </div>
            </div>

            {/* Right: Transparent Portrait */}
            <div className="relative hidden lg:flex justify-center items-center">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 via-indigo-500/10 to-violet-500/20 blur-3xl rounded-full" />
              <img
                src="/images/speaker-portrait.png"
                alt="Public Speaker Indonesia"
                className="relative z-10 w-full max-w-md drop-shadow-2xl"
              />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce">
          <div className="rounded-full border border-white/20 bg-white/5 p-2 backdrop-blur-sm">
            <IconChevronDown className="h-5 w-5 text-white/60" />
          </div>
        </div>
      </section>

      {/* ========== TUJUAN WORKSHOP ========== */}
      <section id="tujuan" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SectionBadge>Tujuan Workshop</SectionBadge>
            <SectionTitle className="mt-4">Apa yang Akan Anda Capai?</SectionTitle>
            <SectionSubtitle>
              Peserta tidak hanya belajar teori, tetapi langsung menghasilkan karya digital yang
              dapat digunakan untuk pengembangan diri, pendidikan, karier, bisnis, maupun media sosial.
            </SectionSubtitle>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Berbicara lebih percaya diri di depan kamera maupun audiens",
              "Menguasai teknik dasar Public Speaking",
              "Menjadi pembawa acara (MC) yang komunikatif dan menarik",
              "Memahami konsep Personal Branding di era digital",
              "Membuat konten video profesional menggunakan smartphone",
              "Memiliki Website Personal Branding sebagai portofolio digital",
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/50 p-4 transition-all hover:bg-white hover:shadow-md hover:border-amber-200"
              >
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                  <IconCheck className="h-4 w-4 text-emerald-600" />
                </div>
                <span className="text-sm font-medium text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== MATERI WORKSHOP ========== */}
      <section id="materi" className="bg-slate-50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SectionBadge>Materi Workshop</SectionBadge>
            <SectionTitle className="mt-4">Dua Sesi Pembelajaran Intensif</SectionTitle>
            <SectionSubtitle>
              Workshop dibagi menjadi dua sesi utama yang dirancang secara komprehensif untuk
              membekali peserta dengan keterampilan Public Speaking dan Digital Personal Branding.
            </SectionSubtitle>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {/* Session 1 */}
            <MaterialCard
              session="Session 1"
              title="Public Speaking Mastery"
              subtitle="Kuasai teknik berbicara di depan umum dan menjadi pembawa acara profesional."
              icon={<IconMicrophone className="h-4 w-4" />}
              colorClass="bg-gradient-to-r from-amber-400 to-amber-500"
              items={[
                {
                  label: "Mindset Public Speaker Modern",
                  subitems: [
                    "Mengatasi grogi dan kurang percaya diri",
                    "Teknik membangun keberanian tampil",
                    "Public speaking untuk kehidupan dan karier",
                  ],
                },
                {
                  label: "Teknik Dasar Public Speaking",
                  subitems: [
                    "Vokal dan artikulasi",
                    "Intonasi dan ekspresi",
                    "Bahasa tubuh yang efektif",
                    "Eye contact dan audience engagement",
                  ],
                },
                {
                  label: "Teknik Menjadi Pembawa Acara (MC)",
                  subitems: [
                    "Struktur opening yang menarik",
                    "Teknik membuka acara",
                    "Memandu acara dengan percaya diri",
                    "Teknik closing profesional",
                  ],
                },
                {
                  label: "Praktik Live",
                  subitems: [
                    "Simulasi menjadi MC",
                    "Evaluasi dan perbaikan performa",
                  ],
                },
              ]}
            />

            {/* Session 2 */}
            <MaterialCard
              session="Session 2"
              title="Digital Personal Branding"
              subtitle="Bangun citra diri profesional di era digital dan buat konten berkualitas."
              icon={<IconGlobe className="h-4 w-4" />}
              colorClass="bg-gradient-to-r from-indigo-500 to-violet-500"
              items={[
                {
                  label: "Membangun Citra Diri di Era Digital",
                  subitems: [
                    "Mengenali potensi dan keunikan diri",
                    "Menentukan positioning personal",
                    "Menentukan tema dan identitas digital",
                  ],
                },
                {
                  label: "Personal Branding melalui Media Sosial",
                  subitems: [
                    "Strategi membangun reputasi positif",
                    "Membuat profil yang profesional",
                    "Menentukan konten yang tepat",
                  ],
                },
                {
                  label: "Content Creation dengan Smartphone",
                  subitems: [
                    "Teknik pengambilan video",
                    "Teknik presentasi di depan kamera",
                    "Editing video menggunakan CapCut",
                    "Desain visual menggunakan Canva",
                  ],
                },
                {
                  label: "Membuat Website Personal Branding",
                  subitems: [
                    "Struktur website personal",
                    "Menampilkan profil dan karya",
                    "Menampilkan media sosial dan kontak",
                    "Publikasi website secara online",
                  ],
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* ========== OUTPUT PESERTA ========== */}
      <section id="output" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SectionBadge>Output Peserta</SectionBadge>
            <SectionTitle className="mt-4">Karya Nyata yang Akan Anda Hasilkan</SectionTitle>
            <SectionSubtitle>
              Setiap peserta akan menghasilkan karya digital profesional yang siap digunakan
              sebagai portofolio.
            </SectionSubtitle>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <OutputCard
              icon={<IconVideo className="h-6 w-6" />}
              title="🎥 Video Konten Pembawa Acara (MC)"
              description="Video opening acara dengan teknik berbicara di depan kamera, siap digunakan sebagai portofolio digital."
              details={[
                "Video opening acara",
                "Teknik berbicara di depan kamera",
                "Siap digunakan sebagai portofolio digital",
              ]}
            />
            <OutputCard
              icon={<IconWebsite className="h-6 w-6" />}
              title="🌐 Website Personal Branding"
              description="Website personal lengkap dengan profil, portofolio, dan kontak yang siap dipublikasikan secara online."
              details={[
                "Profil Diri",
                "Foto Profesional",
                "Biodata",
                "Prestasi & Pengalaman",
                "Portfolio Karya",
                "Kontak & Media Sosial",
              ]}
            />
          </div>
        </div>
      </section>

      {/* ========== PERLENGKAPAN PESERTA ========== */}
      <section className="bg-slate-50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SectionBadge>Perlengkapan</SectionBadge>
            <SectionTitle className="mt-4">Yang Perlu Anda Siapkan</SectionTitle>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: <IconSmartphone className="h-6 w-6" />, label: "Smartphone / Handphone", emoji: "📱" },
              { icon: <IconGlobe className="h-6 w-6" />, label: "Paket Data Internet", emoji: "🌐" },
              { icon: <IconVideo className="h-6 w-6" />, label: "Aplikasi CapCut", emoji: "🎬" },
              { icon: <IconWebsite className="h-6 w-6" />, label: "Aplikasi Canva", emoji: "🎨" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-all hover:shadow-lg"
              >
                <span className="text-3xl">{item.emoji}</span>
                <span className="text-sm font-semibold text-slate-700">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SASARAN PESERTA ========== */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SectionBadge>Sasaran Peserta</SectionBadge>
            <SectionTitle className="mt-4">Siapa yang Cocok Mengikuti?</SectionTitle>
            <SectionSubtitle>
              Workshop ini dirancang untuk berbagai kalangan yang ingin meningkatkan kemampuan
              public speaking dan personal branding.
            </SectionSubtitle>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Pelajar", items: ["SMP", "SMA/SMK"], icon: "🎒" },
              { title: "Mahasiswa", items: ["Semua Jurusan"], icon: "🎓" },
              { title: "Guru & Tenaga Pendidik", items: ["Semua Jenjang"], icon: "📚" },
              { title: "Karyawan", items: ["Semua Bidang"], icon: "💼" },
              { title: "Wirausaha", items: ["UMKM & Startup"], icon: "🚀" },
              { title: "Content Creator", items: ["Pemula"], icon: "📸" },
            ].map((audience, idx) => (
              <div
                key={idx}
                className="group flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-lg hover:border-amber-200"
              >
                <span className="text-4xl">{audience.icon}</span>
                <h3 className="mt-3 text-lg font-bold text-slate-900">{audience.title}</h3>
                <ul className="mt-1 space-y-0.5">
                  {audience.items.map((item, iIdx) => (
                    <li key={iIdx} className="text-sm text-slate-500">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm font-medium text-slate-400">
            ✨ Masyarakat Umum juga dipersilakan!
          </p>
        </div>
      </section>

      {/* ========== MANFAAT ========== */}
      <section id="manfaat" className="bg-gradient-to-br from-slate-50 to-indigo-50/50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SectionBadge>Manfaat</SectionBadge>
            <SectionTitle className="mt-4">Manfaat yang Anda Peroleh</SectionTitle>
            <SectionSubtitle>
              Investasi terbaik untuk pengembangan diri Anda di era digital.
            </SectionSubtitle>
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-2">
            {[
              "Meningkatkan kepercayaan diri",
              "Memiliki kemampuan berbicara di depan umum",
              "Menguasai teknik menjadi MC",
              "Memahami strategi Personal Branding",
              "Mampu membuat konten video profesional",
              "Memiliki Website Personal Branding sendiri",
              "Memiliki portofolio digital yang dapat digunakan untuk pendidikan, karier, maupun bisnis",
            ].map((benefit, idx) => (
              <BenefitItem key={idx}>{benefit}</BenefitItem>
            ))}
          </div>
        </div>
      </section>

      {/* ========== NARASUMBER ========== */}
      <section id="narasumber" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50">
              <div className="p-6 sm:p-10">
                <SectionBadge>Narasumber</SectionBadge>
                <h3 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
                  Setya Ardhianta, MM.
                </h3>

                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    "Praktisi Nasional",
                    "Trainer Public Speaking",
                    "Digital Marketing Practitioner",
                    "Digital Entrepreneur Educator",
                    "Narasumber Workshop dan Pelatihan Nasional",
                  ].map((tag, idx) => (
                    <span
                      key={idx}
                      className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 ring-1 ring-indigo-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-500">
                  Beliau adalah praktisi nasional yang berpengalaman dalam bidang Public Speaking
                  dan Digital Marketing. Dengan jam terbang tinggi sebagai trainer dan narasumber
                  di berbagai workshop dan pelatihan nasional, beliau siap membimbing peserta
                  untuk menguasai keterampilan public speaking dan membangun personal branding
                  di era digital.
                </p>

                <div className="mt-6 flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <IconMicrophone className="h-5 w-5 shrink-0 text-amber-500" />
                  <p className="text-sm font-medium text-amber-800">
                    "Speak with Confidence, Build Your Brand, Create Your Digital Future."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== TAGLINE & CTA ========== */}
      <section className="bg-slate-950 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <blockquote className="text-2xl font-bold italic text-white sm:text-3xl lg:text-4xl">
              "Speak with Confidence, Build Your Brand, Create Your Digital Future."
            </blockquote>

            <a
              href="#kontak"
              className="mt-10 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-8 py-4 text-lg font-semibold text-white shadow-2xl shadow-amber-500/30 transition-all hover:from-amber-600 hover:to-amber-700"
            >
              <IconWhatsApp className="h-5 w-5" />
              Hubungi Kami Sekarang
            </a>
          </div>
        </div>
      </section>

      {/* ========== KONTAK / FOOTER ========== */}
      <section id="kontak" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SectionBadge>Kontak</SectionBadge>
            <SectionTitle className="mt-4">Hubungi Kami</SectionTitle>
            <SectionSubtitle>
              Jangan ragu untuk menghubungi kami melalui WhatsApp untuk informasi lebih lanjut
              atau pendaftaran workshop.
            </SectionSubtitle>
          </div>

          <div className="mt-10 mx-auto max-w-lg">
            <a
              href="https://wa.me/6289603251981"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-6 transition-all hover:bg-emerald-100 hover:border-emerald-300 hover:shadow-lg"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-lg shadow-emerald-200">
                <IconWhatsApp className="h-7 w-7" />
              </div>
              <div className="text-left">
                <p className="text-sm font-medium text-emerald-700">WhatsApp</p>
                <p className="text-xl font-bold text-emerald-900">0896-0325-1981</p>
                <p className="text-xs text-emerald-600 mt-0.5">Klik untuk chat langsung</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="border-t border-slate-100 bg-slate-50 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between">
            <a href="#hero" className="text-lg font-bold tracking-tight text-slate-900">
              <span className="text-amber-500">Speak</span>Brand
            </a>
            <p className="text-sm text-slate-400">
              &copy; {new Date().getFullYear()} Public Speaking & Digital Personal Branding Workshop. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
