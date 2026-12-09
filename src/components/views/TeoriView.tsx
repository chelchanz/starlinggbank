import {
  SECTION_BG_FALLBACK,
  SECTION_BG_IMAGE,
  TEORI_1_PDFS,
  TEORI_2_PDFS,
  ViewId,
} from '../../data/caseStudyData';
import { BackgroundBackdrop } from '../BackgroundBackdrop';

interface TeoriViewProps {
  onSelectView: (view: ViewId) => void;
}

export function TeoriView({ onSelectView }: TeoriViewProps) {
  const allTeoriPdfs = [...TEORI_1_PDFS, ...TEORI_2_PDFS];

  return (
    <section
      id="teori"
      className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-light-surface text-light-on-surface"
    >
      <BackgroundBackdrop
        src={SECTION_BG_IMAGE}
        fallbackSrc={SECTION_BG_FALLBACK}
        alt="Latar belakang arsitektur cerah untuk bagian teori studi kasus"
        scrimClassName="bg-gradient-to-b from-light-surface/95 via-light-surface/90 to-light-surface-container-low/95"
      />

      <div className="relative z-10 border-b border-light-outline-variant bg-light-surface/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-primary tracking-wider">
            BAGIAN 02
          </span>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-secondary text-balance">
            Landasan Teori dan Profil Institusi
          </h1>
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl flex flex-col gap-gutter-lg">
        {/* BARIS TEORI I + MENU VIEW PDF DI SEBELAHNYA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* KOTAK TEORI I */}
          <div className="lg:col-span-8 bg-light-surface/92 backdrop-blur-md border border-light-outline-variant rounded-md shadow-[0_10px_30px_rgba(38,24,19,0.05)] overflow-hidden">
            <div className="w-full px-gutter-lg md:px-gutter-xl py-gutter-lg flex items-center gap-gutter-md">
              <span className="px-gutter-sm py-gutter-xs rounded bg-light-primary text-light-on-primary font-mono text-label-sm shrink-0 shadow-sm">
                TEORI I
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Bank Digital
              </h2>
            </div>

            <div
              id="teori-1-content"
              className="border-t border-light-outline-variant px-gutter-lg md:px-gutter-xl py-gutter-lg flex flex-col gap-gutter-lg"
            >
                  <article className="bg-light-surface-container-low/90 border border-light-outline-variant/80 rounded-md p-gutter-lg flex flex-col gap-gutter-sm hover:border-light-primary/40 transition-colors">
                    <p className="font-body text-body-lg text-light-on-surface text-justify indent-8 leading-relaxed">
                      Perkembangan teknologi digital mendorong munculnya neobank
                      sebagai model perbankan yang menyediakan layanan keuangan
                      sepenuhnya secara online. Menurut Temelkov (2022), neobank
                      menjalankan aktivitas perbankan tanpa kantor fisik dengan
                      memanfaatkan aplikasi seluler maupun desktop sebagai sarana
                      interaksi dengan nasabah. Model ini menawarkan keunggulan
                      berupa kemudahan akses, proses layanan yang lebih cepat,
                      biaya operasional yang efisien, dan pengalaman pengguna
                      yang berorientasi pada kebutuhan nasabah. Temelkov juga
                      mencantumkan Starling Bank sebagai salah satu neobank asal
                      Inggris yang didirikan pada tahun 2014. Kehadiran Starling
                      Bank menunjukkan penerapan model perbankan digital yang
                      berkembang seiring perubahan kebutuhan masyarakat. Untuk
                      memahami latar belakang pembentukan bank tersebut,
                      pengalaman pendirinya menjadi salah satu aspek yang relevan
                      untuk dibahas.
                    </p>
                  </article>

                  <article className="bg-light-surface-container-low/90 border border-light-outline-variant/80 rounded-md p-gutter-lg flex flex-col gap-gutter-sm hover:border-light-primary/40 transition-colors">
                    <p className="font-body text-body-lg text-light-on-surface text-justify indent-8 leading-relaxed">
                      Latar belakang pendirian Starling Bank dijelaskan oleh
                      Anne Boden dalam bukunya Banking On It: How I Disrupted an
                      Industry and Changed the Way We Manage Our Money For Ever
                      (2021). Boden menceritakan pengalamannya di industri
                      perbankan konvensional yang memperlihatkan adanya proses
                      layanan yang kurang efisien dan belum sepenuhnya
                      berorientasi pada nasabah. Salah satu upaya perbaikan yang
                      pernah dilakukannya adalah melalui inisiatif Process
                      Reinvention di AIB. Inisiatif tersebut menyederhanakan
                      proses perbankan melalui teknologi digital, termasuk
                      pembukaan rekening dan pengajuan kredit secara online.
                      Pengalaman tersebut membentuk pandangannya bahwa teknologi
                      dapat meningkatkan efisiensi layanan sekaligus memperbaiki
                      pengalaman nasabah. Pemikiran inilah yang kemudian menjadi
                      salah satu landasan dalam membangun Starling Bank sebagai
                      bank digital.
                    </p>
                  </article>

                  <article className="bg-light-surface-container-low/90 border border-light-outline-variant/80 rounded-md p-gutter-lg flex flex-col gap-gutter-sm hover:border-light-primary/40 transition-colors">
                    <p className="font-body text-body-lg text-light-on-surface text-justify indent-8 leading-relaxed">
                      Gagasan tersebut diwujudkan melalui penerapan teknologi
                      digital dalam operasional Starling Bank, sebagaimana
                      dijelaskan oleh Citterio, Marques, dan Tanda (2025).
                      Penelitian tersebut menyebutkan bahwa Starling Bank
                      menyediakan layanan perbankan bagi nasabah individu maupun
                      usaha kecil dan menengah (UKM). Infrastruktur
                      operasionalnya menggunakan sistem berbasis cloud melalui
                      Amazon Web Services (AWS), sedangkan analisis data
                      berbasis AI dan Machine Learning memanfaatkan Google
                      BigQuery. Starling Bank juga menerapkan Open Banking API
                      untuk mengintegrasikan layanan dengan mitra seperti
                      Moneybox, SumUp, Currencycloud, dan Vitesse. Integrasi
                      tersebut mendukung penyediaan layanan investasi,
                      pembayaran pedagang, pembayaran internasional, serta
                      layanan perbendaharaan. Penggunaan teknologi tersebut
                      memperlihatkan bagaimana Starling Bank mengembangkan
                      layanan perbankan melalui infrastruktur digital dan
                      kolaborasi dengan penyedia layanan keuangan lainnya.
                    </p>
                  </article>

                  <article className="bg-light-surface-container-low/90 border border-light-outline-variant/80 rounded-md p-gutter-lg flex flex-col gap-gutter-sm hover:border-light-primary/40 transition-colors">
                    <p className="font-body text-body-lg text-light-on-surface text-justify indent-8 leading-relaxed">
                      Selain teknologi yang digunakan dalam operasionalnya,
                      pembangunan infrastruktur sistem Starling Bank juga
                      dibahas dalam buku Cloud Native Transformation: Practical
                      Patterns for Innovation karya Reznik, Dobson, dan Gienow
                      (2019). Khususnya pada Bab 14 berjudul Building a Bank in
                      a Year: Starling Bank Case Study, yang ditulis oleh Greg
                      Hawkins, mantan CTO Starling Bank periode 2016–2018. Bab
                      tersebut menjelaskan pembangunan sistem perbankan
                      Starling dari awal dengan pendekatan cloud-native.
                      Starling mengembangkan sistem perbankan secara menyeluruh
                      (full-stack banking system) dan menjalankan
                      infrastrukturnya sepenuhnya melalui cloud. Pembahasannya
                      mencakup arsitektur sistem, pengembangan aplikasi,
                      continuous delivery, pendekatan You Build It, You Run It,
                      serta resilient architecture. Hal ini menunjukkan bahwa
                      penerapan teknologi Starling Bank tidak hanya berfokus
                      pada layanan digital, tetapi juga pada pembangunan dan
                      pengelolaan infrastruktur sistem secara terintegrasi.
                    </p>
                  </article>
            </div>
          </div>

          {/* MENU VIEW PDF DI SEBELAH KOTAK TEORI I */}
          <aside
            aria-label="Menu View PDF"
            className="lg:col-span-4 lg:sticky lg:top-24 bg-light-surface/95 backdrop-blur-md border border-light-outline-variant rounded-md p-gutter-lg shadow-[0_10px_30px_rgba(38,24,19,0.05)] flex flex-col gap-gutter-md"
          >
                <div className="flex items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
                  <div className="flex items-center gap-gutter-xs">
                    <span
                      className="material-symbols-outlined text-title-md text-light-primary"
                      aria-hidden="true"
                    >
                      picture_as_pdf
                    </span>
                    <h2 className="font-title text-title-md text-light-on-surface">
                      View PDF
                    </h2>
                  </div>
                  <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                    {allTeoriPdfs.length} Dokumen
                  </span>
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  {allTeoriPdfs.map((doc) => (
                    <a
                      key={doc.id}
                      href={doc.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group w-full text-left p-gutter-md rounded-md border border-light-outline-variant bg-light-tertiary-container/55 hover:bg-light-tertiary-container/90 hover:border-light-primary hover:-translate-y-0.5 hover:shadow-sm transition-all duration-state-change ease-state-change flex items-center justify-between gap-gutter-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    >
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-title text-title-md text-light-primary">
                          {doc.title}
                        </span>
                        <span className="font-body text-body-md text-light-on-surface-variant">
                          {doc.authorYear} · {doc.pages}
                        </span>
                      </div>
                      <span
                        className="material-symbols-outlined text-title-md text-light-tertiary shrink-0 transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      >
                        open_in_new
                      </span>
                    </a>
                  ))}
                </div>
          </aside>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
          <button
            type="button"
            onClick={() => onSelectView('pendahuluan')}
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded px-gutter-xs py-gutter-xs"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              arrow_back
            </span>
            <span>Kembali ke Pendahuluan</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectView('pembahasan')}
            className="group inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary shadow-[0_6px_16px_-4px_rgba(163,57,0,0.35)] hover:bg-light-primary-container hover:-translate-y-0.5 transition-all duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span className="font-label text-label-lg">
              Lanjut ke Pembahasan
            </span>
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
