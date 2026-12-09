import { motion } from 'motion/react';
import {
  SECTION_BG_FALLBACK,
  SECTION_BG_IMAGE,
  TIMELINE_MILESTONES,
  TimelineMilestone,
  ViewId,
} from '../../data/caseStudyData';
import { BackgroundBackdrop } from '../BackgroundBackdrop';

interface PendahuluanViewProps {
  onSelectView: (view: ViewId) => void;
}

const YEAR_TICKS = [
  { year: '2014', positionPct: 4 },
  { year: '2015', positionPct: 24.4 },
  { year: '2016', positionPct: 44.9 },
  { year: '2017', positionPct: 65.3 },
  { year: '2018', positionPct: 85.8 },
];

const ACCENT_STYLES: Record<
  TimelineMilestone['accent'],
  {
    dotBg: string;
    dotText: string;
    topRule: string;
    dateText: string;
  }
> = {
  primary: {
    dotBg: 'bg-light-primary',
    dotText: 'text-light-on-primary',
    topRule: 'border-t-light-primary',
    dateText: 'text-light-primary',
  },
  secondary: {
    dotBg: 'bg-light-secondary',
    dotText: 'text-light-on-secondary',
    topRule: 'border-t-light-secondary',
    dateText: 'text-light-secondary',
  },
  tertiary: {
    dotBg: 'bg-light-tertiary',
    dotText: 'text-light-on-tertiary',
    topRule: 'border-t-light-tertiary',
    dateText: 'text-light-tertiary',
  },
  success: {
    dotBg: 'bg-success',
    dotText: 'text-white',
    topRule: 'border-t-success',
    dateText: 'text-success',
  },
};

export function PendahuluanView({ onSelectView }: PendahuluanViewProps) {
  return (
    <section
      id="pendahuluan"
      className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-light-surface text-light-on-surface"
    >
      <BackgroundBackdrop
        src={SECTION_BG_IMAGE}
        fallbackSrc={SECTION_BG_FALLBACK}
        alt="Latar belakang arsitektur cerah untuk bagian pendahuluan studi kasus"
        scrimClassName="bg-gradient-to-b from-light-surface/95 via-light-surface/85 to-light-surface-container-low/95"
      />

      <div className="relative z-10 border-b border-light-outline-variant bg-light-surface/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-primary tracking-wider">
              BAGIAN 01
            </span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance">
              Pendahuluan / Latar Belakang Studi Kasus
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-xs font-label text-label-sm">
            <span className="px-gutter-md py-gutter-xs rounded-md bg-light-tertiary-container text-light-on-tertiary-container border border-light-outline-variant">
              Bank Digital Inggris
            </span>
            <span className="px-gutter-md py-gutter-xs rounded-md bg-light-secondary-container text-light-on-secondary-container">
              Tata Kelola &amp; Risiko
            </span>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl flex flex-col gap-gutter-xl">
        <article className="bg-light-surface/95 backdrop-blur-md border border-light-outline-variant rounded-md p-gutter-lg md:p-gutter-xl shadow-[0_12px_36px_rgba(38,24,19,0.06)] flex flex-col gap-gutter-md">
          <p className="font-body text-body-lg text-light-on-surface text-justify indent-8 leading-relaxed">
            Perkembangan teknologi mengubah cara masyarakat mengakses layanan
            keuangan. Salah satu contohnya adalah bank digital, yang
            mengandalkan aplikasi dan layanan daring agar nasabah dapat
            melakukan kegiatan perbankan tanpa harus selalu datang ke kantor
            cabang. Starling Bank merupakan contoh bank digital yang berkembang
            di Inggris. Bank ini menyediakan rekening pribadi dan bisnis melalui
            aplikasi, serta mengembangkan teknologi perbankan untuk digunakan
            oleh lembaga keuangan lain.
          </p>

          {/* Grafik Lini Masa Pendirian & Peluncuran (2014–2018) */}
          <figure
            aria-label="Grafik lini masa pendirian dan peluncuran Starling Bank dari 2014 hingga Maret 2018"
            className="my-gutter-sm -mx-gutter-lg md:-mx-gutter-xl px-gutter-lg md:px-gutter-xl py-gutter-lg border-y border-light-outline-variant bg-light-surface-container-low/75 flex flex-col gap-gutter-lg"
          >
            <figcaption className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-primary tracking-wide">
                  Grafik Lini Masa
                </span>
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  Tonggak Pendirian dan Peluncuran Starling Bank
                </h2>
              </div>
              <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                2014 — Maret 2018
              </span>
            </figcaption>

            {/* Skala Waktu Proporsional 2014–2018 */}
            <div className="relative pt-gutter-sm pb-gutter-xs">
              <div className="relative h-8 flex items-center">
                {/* Base axis line */}
                <div className="absolute inset-x-0 h-0.5 bg-light-outline-variant/70 rounded-full" />
                {/* Animated active span from 2014 (4%) to Maret 2018 (89.3%) */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    left: '4%',
                    width: '85.3%',
                    transformOrigin: 'left',
                  }}
                  className="absolute h-1 rounded-full bg-gradient-to-r from-light-primary via-light-secondary to-success"
                />

                {/* Milestone nodes along proportional time axis */}
                {TIMELINE_MILESTONES.map((item, idx) => {
                  const style = ACCENT_STYLES[item.accent];
                  return (
                    <motion.div
                      key={item.step}
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.12 * idx,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{ left: `${item.positionPct}%` }}
                      className="absolute -translate-x-1/2 flex flex-col items-center"
                    >
                      <span
                        className={`w-6 h-6 rounded-full ${style.dotBg} ${style.dotText} font-mono text-[11px] font-bold tabular-nums flex items-center justify-center ring-2 ring-light-surface shadow-sm`}
                        title={`${item.year}: ${item.title}`}
                      >
                        {idx + 1}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Year tick marks (2014–2018) */}
              <div className="relative h-5 mt-gutter-xs">
                {YEAR_TICKS.map((tick) => (
                  <div
                    key={tick.year}
                    style={{ left: `${tick.positionPct}%` }}
                    className="absolute -translate-x-1/2 flex flex-col items-center"
                  >
                    <span
                      className="w-px h-1.5 bg-light-outline/60"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[11px] text-light-on-surface-variant tabular-nums">
                      {tick.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4 Tahap Kronologis */}
            <ol className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-gutter-md">
              {TIMELINE_MILESTONES.map((item) => {
                const style = ACCENT_STYLES[item.accent];
                return (
                  <li
                    key={item.step}
                    className={`border-t-2 ${style.topRule} pt-gutter-sm flex flex-col gap-gutter-xs`}
                  >
                    <div className="flex items-baseline justify-between gap-gutter-xs">
                      <span
                        className={`font-mono text-mono-md font-bold tabular-nums ${style.dateText}`}
                      >
                        {item.year}
                      </span>
                      <span className="font-mono text-label-sm text-light-outline tabular-nums">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-title text-title-md text-light-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant leading-snug">
                      {item.description}
                    </p>
                  </li>
                );
              })}
            </ol>
          </figure>

          <p className="font-body text-body-lg text-light-on-surface text-justify indent-8 leading-relaxed">
            Starling Bank didirikan pada 2014 oleh Anne Boden. Perusahaan ini
            memperoleh izin perbankan pada Juli 2016, meluncurkan rekening
            pribadi melalui aplikasi pada Mei 2017, lalu meluncurkan rekening
            bisnis pada Maret 2018. Starling Bank Limited berwenang beroperasi
            di bawah Prudential Regulation Authority (PRA) dan diatur oleh PRA
            serta Financial Conduct Authority (FCA). Dengan demikian, Starling
            bukan sekadar perusahaan teknologi yang menyediakan aplikasi
            pembayaran, melainkan bank berizin di Inggris.
          </p>

          <p className="font-body text-body-lg text-light-on-surface text-justify indent-8 leading-relaxed">
            Layanan Starling mencakup rekening giro pribadi, bisnis, dan
            gabungan; rekening tabungan tertentu; serta fitur dalam aplikasi
            untuk mengatur anggaran dan memisahkan dana ke dalam “Spaces”.
            Starling juga menyediakan layanan Marketplace yang menghubungkan
            rekening bisnis dengan perangkat lunak akuntansi dan layanan
            pembayaran. Selain layanan perbankan di Inggris, grup Starling
            menawarkan platform teknologi perbankan bernama Engine by Starling
            kepada bank lain sebagai layanan perangkat lunak. Karena itu,
            sebagian angka kinerja perusahaan mencakup kegiatan grup yang lebih
            luas daripada rekening nasabah bank Inggris saja.
          </p>

          <p className="font-body text-body-lg text-light-on-surface text-justify indent-8 leading-relaxed">
            Starling menarik untuk dikaji karena pertumbuhannya disertai kinerja
            keuangan yang tetap menghasilkan laba, tetapi juga menghadapi
            masalah dalam pengawasan kejahatan keuangan. Kasus ini dapat
            membantu menunjukkan bahwa kemudahan layanan digital perlu didukung
            tata kelola, pengendalian risiko, dan kepatuhan terhadap aturan yang
            kuat.
          </p>
        </article>

        <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
          <button
            type="button"
            onClick={() => onSelectView('judul')}
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded px-gutter-xs py-gutter-xs"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              arrow_back
            </span>
            <span>Kembali ke Judul</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectView('teori')}
            className="group inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary shadow-[0_6px_16px_-4px_rgba(163,57,0,0.35)] hover:bg-light-primary-container hover:-translate-y-0.5 transition-all duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span className="font-label text-label-lg">Lanjut ke Teori</span>
            <span
              className="material-symbols-outlined text-title-md transition-transform duration-state-change group-hover:translate-x-1"
              aria-hidden="true"
            >
              arrow_forward
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
