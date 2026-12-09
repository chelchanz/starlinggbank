import { useState } from 'react';
import {
  SECTION_BG_FALLBACK,
  SECTION_BG_IMAGE,
  SOURCE_LINKS,
  SourceCategory,
  ViewId,
} from '../../data/caseStudyData';
import { BackgroundBackdrop } from '../BackgroundBackdrop';

interface SumberViewProps {
  onSelectView: (view: ViewId) => void;
}

type FilterOption = 'semua' | SourceCategory;

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'berita', label: 'Berita' },
  { id: 'jurnal', label: 'Jurnal' },
  { id: 'buku', label: 'Buku' },
];

const CATEGORY_BADGES: Record<
  SourceCategory,
  { label: string; badgeClass: string }
> = {
  berita: {
    label: 'Berita',
    badgeClass:
      'bg-light-surface text-light-secondary border border-light-outline-variant',
  },
  jurnal: {
    label: 'Jurnal',
    badgeClass:
      'bg-light-secondary-container/70 text-light-on-secondary-container border border-light-secondary/20',
  },
  buku: {
    label: 'Buku',
    badgeClass:
      'bg-light-tertiary-container text-light-on-tertiary-container border border-light-tertiary/20',
  },
};

export function SumberView({ onSelectView }: SumberViewProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('semua');

  const filteredSources =
    activeFilter === 'semua'
      ? SOURCE_LINKS
      : SOURCE_LINKS.filter((item) => item.category === activeFilter);

  const getCount = (id: FilterOption) =>
    id === 'semua'
      ? SOURCE_LINKS.length
      : SOURCE_LINKS.filter((item) => item.category === id).length;

  return (
    <section
      id="sumber"
      className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-light-surface text-light-on-surface"
    >
      <BackgroundBackdrop
        src={SECTION_BG_IMAGE}
        fallbackSrc={SECTION_BG_FALLBACK}
        alt="Latar belakang arsitektur cerah untuk daftar sumber studi kasus"
        scrimClassName="bg-gradient-to-b from-light-surface/95 via-light-surface/90 to-light-surface-container-low/95"
      />

      <div className="relative z-10 border-b border-light-outline-variant bg-light-surface/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl flex flex-wrap items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-primary tracking-wider">
              BAGIAN 05
            </span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-secondary text-balance">
              Sumber Referensi
            </h1>
          </div>
          <span className="font-mono text-label-sm text-light-on-surface-variant bg-light-surface-container-low border border-light-outline-variant rounded px-gutter-sm py-gutter-xs tabular-nums">
            {filteredSources.length} Sumber
          </span>
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl flex flex-col gap-gutter-xl">
        <div className="bg-light-surface/92 backdrop-blur-md border border-light-outline-variant rounded-md p-gutter-lg md:p-gutter-xl shadow-[0_10px_30px_rgba(38,24,19,0.05)] flex flex-col gap-gutter-lg">
          {/* Filter Kategori: Semua / Berita / Jurnal / Buku */}
          <div
            role="tablist"
            aria-label="Filter kategori sumber"
            className="flex flex-wrap items-center gap-gutter-sm pb-gutter-md border-b border-light-outline-variant"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded border font-label text-label-lg transition-all duration-state-change ease-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary border-light-primary shadow-sm'
                      : 'bg-light-surface-container-low text-light-on-surface-variant border-light-outline-variant hover:border-light-primary hover:text-light-primary'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-label-sm tabular-nums ${
                      isSelected
                        ? 'text-light-on-primary/90'
                        : 'text-light-on-surface-variant/80'
                    }`}
                  >
                    ({getCount(tab.id)})
                  </span>
                </button>
              );
            })}
          </div>

          <ol className="flex flex-col gap-gutter-sm">
            {filteredSources.map((item, idx) => {
              const badge = CATEGORY_BADGES[item.category];
              const displayNumber = String(idx + 1).padStart(2, '0');

              const content = (
                <>
                  <div className="flex items-start gap-gutter-md min-w-0">
                    <span className="font-mono text-mono-md text-light-primary bg-light-tertiary-container/80 border border-light-outline-variant/60 rounded w-9 h-9 flex items-center justify-center shrink-0 tabular-nums">
                      {displayNumber}
                    </span>
                    <div className="flex flex-col gap-gutter-xs min-w-0">
                      <div className="flex flex-wrap items-center gap-x-gutter-sm gap-y-1">
                        <span
                          className={`px-gutter-xs py-0.5 rounded font-label text-label-sm ${badge.badgeClass}`}
                        >
                          {badge.label}
                        </span>
                        <span className="font-label text-label-sm text-light-secondary">
                          {item.publisher}
                        </span>
                      </div>
                      <h2 className="font-title text-title-md text-light-on-surface group-hover:text-light-primary transition-colors">
                        {item.title}
                      </h2>
                      {item.citation && (
                        <p className="font-body text-body-md text-light-on-surface-variant">
                          {item.citation}
                        </p>
                      )}
                      {item.url && (
                        <span className="font-mono text-label-sm text-light-on-surface-variant break-all">
                          {item.url}
                        </span>
                      )}
                    </div>
                  </div>
                  {item.url && (
                    <span
                      className="material-symbols-outlined text-title-md text-light-tertiary shrink-0 mt-1 transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    >
                      open_in_new
                    </span>
                  )}
                </>
              );

              return (
                <li key={item.number}>
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between gap-gutter-md p-gutter-md rounded-md border border-light-outline-variant bg-light-surface-container-low/85 hover:bg-light-tertiary-container/45 hover:border-light-primary hover:-translate-y-0.5 hover:shadow-sm transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-start justify-between gap-gutter-md p-gutter-md rounded-md border border-light-outline-variant bg-light-surface-container-low/85">
                      {content}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
          <button
            type="button"
            onClick={() => onSelectView('kesimpulan-dan-saran')}
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded px-gutter-xs py-gutter-xs"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              arrow_back
            </span>
            <span>Kembali ke Kesimpulan dan Saran</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectView('judul')}
            className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-light-secondary text-light-on-secondary shadow-[0_6px_16px_-4px_rgba(0,106,97,0.35)] hover:opacity-95 hover:-translate-y-0.5 transition-all duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              home
            </span>
            <span className="font-label text-label-lg">
              Kembali ke Halaman Judul
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
