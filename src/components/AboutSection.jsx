import { useState } from "react";

function AboutSection() {
  const [showContact, setShowContact] = useState(false);

  return (
    <>
      <section className="relative mx-auto w-full max-w-[1444px] px-4 sm:px-6">
        <img
          src="/images/sam-merah.jpg"
          alt="Banner halaman About"
          className="h-[300px] w-full rounded-[40px] object-cover object-[50%_30%] sm:h-[340px]"
        />

        <div className="absolute -bottom-16 left-1/2 z-10 -translate-x-1/2">
          <div className="flex h-32 w-32 items-center justify-center rounded-full bg-[#f5eedd]">
            <button
              type="button"
              onClick={() => setShowContact(true)}
              className="relative flex h-28 w-28 items-center justify-center rounded-full bg-[#f9cfae]"
            >
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 h-full w-full animate-[spin_12s_linear_infinite]"
              >
                <defs>
                  <path
                    id="aboutCirclePath"
                    d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                  />
                </defs>
                <text className="fill-[#1c1c1c] text-[10px] font-semibold uppercase tracking-widest">
                  <textPath href="#aboutCirclePath">
                    Kontak Saya • Discover more below •
                  </textPath>
                </text>
              </svg>
              <span className="text-2xl text-[#1c1c1c]">↗</span>
            </button>
          </div>
        </div>
      </section>
    
      <section className="mx-auto w-full max-w-[1444px] px-4 py-16 sm:px-6 text-left">

        <p className="text-left text-sm font-semibold uppercase tracking-wide text-zinc-500">
          Tentang saya
        </p>

        <h2 className="mt-3 text-left font-display text-6xl font-semibold uppercase leading-[0.95] tracking-tight text-zinc-950 sm:text-7xl">
          About Me</h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="self-start rounded-4xl bg-[#fef5d7] p-8 text-left shadow-sm">

            <img
              src="/images/foto-formal.png"
              alt="Foto Fall"
              className="mx-auto mb-6 aspect-[3/4] w-full max-w-[360px] rounded-3xl object-cover"
            />
            <p className="text-left text-lg leading-8 text-zinc-700">
              Saya mahasiswa Teknik Informatika di Universitas Indraprasta PGRI. Saya
              fokus ke pengembangan aplikasi mobile dengan React Native dan otomasi
              alur kerja dengan n8n.
            </p>
            <p className="text-left text-lg leading-8 text-zinc-700">
              TokoDin berawal dari warung nasi uduk keluargaku yang dulu mencatat kas
              dan pesanan secara manual.
            </p>

            <div className="mt-8 grid gap-4 border-t border-[#1c1c1c]/10 pt-6 sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                  Fokus
                </p>
                <p className="mt-1 font-medium text-[#1c1c1c]">
                  React Native & otomasi n8n
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                  Proyek utama
                </p>
                <p className="mt-1 font-medium text-[#1c1c1c]">
                  TokoDin — sudah tayang di Google Play
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                  Kampus
                </p>
                <p className="mt-1 font-medium text-[#1c1c1c]">
                  Teknik Informatika, Universitas Indraprasta PGRI
                </p>
              </div>
            </div>

            <div className="mt-8 rounded-3xl bg-[#f9cfae] p-6 text-left font-medium text-zinc-950">
              <p className="text-zinc-900">
                Saya sedang mencari kesempatan magang di bidang mobile development.
              </p>
            </div>
          </div>

          <div className="grid min-w-0 gap-6">
            <div className="overflow-hidden rounded-4xl bg-[#fef5d7] shadow-lg">
              <div className="relative h-44">
                <img
                  src="/images/banner.jpeg"
                  alt="React Native"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </div>
              <div className="p-6 text-left">
                <span className="font-display text-3xl font-semibold uppercase text-[#1c1c1c]">
                  React Native
                </span>
                <p className="mt-2 text-sm leading-5 text-zinc-700">
                  Pengembangan aplikasi mobile dengan React Native.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-4xl bg-[#fef5d7] shadow-lg">
              <div className="relative h-44">
                <img
                  src="/images/workflow.png"
                  alt="Otomasi n8n"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </div>
              <div className="p-6 text-left">
                <span className="font-display text-3xl font-semibold uppercase text-[#1c1c1c]">
                  n8n Automation
                </span>
                <p className="mt-2 text-sm leading-5 text-zinc-700">
                  Otomasi alur kerja untuk warung nasi uduk.
                </p>
              </div>
            </div>
          </div>

        </div>

      </section>

      {showContact && (
        <div
          className="fixed inset-0 z-20 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setShowContact(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-[#fef5d7] p-6 text-left shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-2xl font-bold uppercase text-[#1c1c1c]">
                Kontak Saya
              </h3>
              <button
                type="button"
                className="rounded-full border border-[#f9cfae] bg-white/60 px-3 py-1 text-sm text-[#1c1c1c] hover:bg-[#f9cfae]"
                onClick={() => setShowContact(false)}
              >
                Tutup
              </button>
            </div>

            <p className="mt-4 text-sm leading-6 text-[#1c1c1c]/80">
              Hubungi Saya lewat:
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href="https://www.linkedin.com/in/m-naufal-awalludin-0736b3309"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#1c1c1c] px-4 py-2 text-sm text-[#fef5d7]"
              >
                LinkedIn
              </a>
             <a
                  href="https://wa.me/6281511004406?"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-[#1c1c1c] px-4 py-2 text-sm text-[#f5eedd]"
                >
                  WhatsApp
                </a>
            </div>
          </div>
        </div>
      )}

    </>
  )
}

export default AboutSection