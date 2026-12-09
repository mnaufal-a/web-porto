import { Link } from "react-router-dom"
import { useState } from "react"

function Hero() {
  const [openContact, setOpenContact] = useState(false)

  return (
    <section
      id="home"
      className="text-left"
    >
      {/* Banner + tombol kontak */}
      <div className="relative">
          <img
            src="/images/samurai.jpeg"
            alt="Banner portofolio Fall"
            className="h-[380px] w-full rounded-[40px] object-cover object-[50%_30%] sm:h-[440px]"
          />

          <div className="absolute bottom-4 right-4 flex flex-col gap-4">
            <Link
              className="relative flex h-34 w-34 flex-col justify-end overflow-hidden rounded-2xl text-white shadow-lg max-md:h-28 max-md:w-28"
              to="/about"
            >
              <img
                src="/images/FallPhoto.jpg"
                alt="Tentang Fall"
                className="absolute inset-0 h-full w-full rounded-2xl object-cover transition hover:scale-110"
              />
              <span className="absolute bottom-2 left-1/2 w-26 -translate-x-1/2 truncate rounded-[20px] border border-white/20 bg-white/10 px-2 py-1 text-center text-sm font-semibold backdrop-blur-md"
              >
                About Me
              </span>
            </Link>

            <Link
              className="relative flex h-34 w-34 flex-col justify-end overflow-hidden rounded-2xl text-white shadow-lg max-md:h-28 max-md:w-28"
              to="/skills"
            >
              <img
                src="/images/code.jpeg"
                alt="Tentang Fall"
                className="absolute inset-0 h-full w-full rounded-2xl object-cover transition hover:scale-110"
              />
              <span className="absolute bottom-2 left-1/2 w-26 -translate-x-1/2 truncate rounded-[20px] border border-white/20 bg-white/10 px-2 py-1 text-center text-sm font-semibold backdrop-blur-md"
              >
                Skills
              </span>
            </Link>
          </div>
        
        <div className="absolute -bottom-14 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-[#f5eedd] sm:-bottom-18 sm:h-32 sm:w-32" />

        <button
          type="button"
          aria-label="Lihat project"
          onClick={() => setOpenContact(true)}
           className="absolute -bottom-12 left-1/2 flex h-20 w-20 -translate-x-1/2 items-center justify-center rounded-full bg-[#f9cfae] text-[#1c1c1c] sm:-bottom-16 sm:h-28 sm:w-28"
        >
          <svg
            viewBox="0 0 112 112"
            className="absolute inset-0 h-full w-full animate-[spin_14s_linear_infinite]"
            aria-hidden="true"
          >
            <defs>
              <path
                id="circle-text"
                d="M 56,56 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
              />
            </defs>
            <text className="fill-[#1c1c1c] text-[8.5px] font-semibold uppercase tracking-[2px]">
              <textPath href="#circle-text">
                Kontak Saya • Discover more below •
              </textPath>
            </text>
          </svg>

          <span className="relative z-10 text-2xl">↗</span>
        </button>
        
      </div>

      <section className="flex max-md:flex-col-reverse">
        <div className="w-[60%] max-xl:w-[50%] max-md:mt-8 max-md:w-full">
          <div className="mt-6">
            
            <p className="text-base text-[#1c1c1c]">
              M Naufal Awalludin
            </p>
          </div>

          <div className="mt-2 flex gap-8 max-xl:flex-col">
            <div>
              <h1 className="max-w-[370px] font-display text-4xl font-bold leading-7 text-[#1c1c1c] max-xl:text-3xl">
                Membangun aplikasi mobile dan otomasi alur kerja
              </h1>
              <div className="mt-4">
                <p className="max-w-[300px] font-light leading-4 text-[#1c1c1c]">
                  Saya membangun aplikasi mobile dengan React Native dan mengotomasi
                  alur kerja dengan n8n. Proyek utama saya, TokoDin, sudah tayang di
                  Google Play.
                </p>

              </div>
            </div>

            <div>
              <p className="text-sm text-[#1c1c1c]">
                Mahasiswa Teknik Informatika
              </p>
              <p className="mt-1 text-sm text-[#1c1c1c]">
                React Native & otomasi n8n
              </p>

              <div className="mt-6 flex items-center">
                <img
                  src="/images/FallPhoto.jpg"
                  alt="Foto Fall"
                  className="h-10 w-10 rounded-full border-2 border-[#f5eedd] object-cover"
                />
                <img
                  src="/images/Tokodin.png"
                  alt="Workspace Fall"
                  className="-ml-3 h-10 w-10 rounded-full border-2 border-[#f5eedd] object-cover"
                />
                <span className="ml-3 text-sm font-medium text-[#1c1c1c]">
                  TokoDin sudah tayang di Google Play!
                </span>
              </div>

            </div>
          </div>

          <div className="mt-10 flex flex-col gap-10 max-md:items-stretch lg:flex-row lg:items-start lg:justify-between lg:gap-6">
            <div>
              <Link
                to="/skills"
                className="inline-flex whitespace-nowrap rounded-full border border-[#f9cfae] px-5 py-2 font-medium text-[#1c1c1c] hover:bg-[#fef5d7]"
              >
                Lihat project
              </Link>

              <div className="mt-6 flex gap-3">
                <a
                  href="https://github.com/mnaufal-a"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Fall"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1c1c1c] text-sm font-bold text-[#f5eedd]"
                >
                  GH
                </a>
                <a
                  href="https://www.linkedin.com/in/m-naufal-awalludin-0736b3309"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Fall"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1c1c1c] text-sm font-bold text-[#f5eedd]"
                >
                  in
                </a>
              </div>
            </div>

            {/* Pindahkan blok Fokusku dan tiga kartu skill lama ke sini */}

            {/* Kolom 2: fokus */}
        
            <div className="mt-14 grid grid-cols-3 gap-3 lg:mt-0 lg:flex lg:gap-4">

              <div className="relative flex h-24 w-full items-end justify-center rounded-xl bg-[#fef5d7] p-3 shadow-sm lg:w-32">
                <div className="absolute -top-12 left-1/2 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full bg-white p-3 shadow-sm lg:-top-14 lg:h-20 lg:w-20 lg:p-4">
                  <img
                    src="/images/react-native-logo.png"
                    alt="Logo React Native"
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="text-center text-sm font-semibold text-[#1c1c1c]">
                  React Native
                </span>
                <span className="absolute -bottom-2 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-[#1c1c1c]" />
              </div>

              <div className="relative flex h-24 w-full items-end justify-center rounded-xl bg-[#fef5d7] p-3 shadow-sm lg:w-32">
                <div className="absolute -top-12 left-1/2 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full bg-white p-3 shadow-sm lg:-top-14 lg:h-20 lg:w-20 lg:p-4">
                  <img
                    src="/images/n8n-Logo.png"
                    alt="Logo n8n"
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="text-center text-sm font-semibold text-[#1c1c1c]">
                  n8n
                </span>
                <span className="absolute -bottom-2 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-[#1c1c1c]" />
              </div>

              <div className="relative flex h-24 w-full items-end justify-center rounded-xl bg-[#fef5d7] p-3 shadow-sm lg:w-32">
                <div className="absolute -top-12 left-1/2 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full bg-white p-3 shadow-sm lg:-top-14 lg:h-20 lg:w-20 lg:p-4">
                  <img
                    src="/images/react.png"
                    alt="Logo React"
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="text-center text-sm font-semibold text-[#1c1c1c]">
                  React
                </span>
                <span className="absolute -bottom-2 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-[#1c1c1c]" />
              </div>
            </div>


          </div>
        </div>

        <div className="mt-14 flex w-[40%] flex-col gap-4 pl-4 max-xl:w-[50%] max-md:mt-14 max-md:w-full max-md:pl-0">
          {/* Pindahkan dua kartu project lama ke sini */}

          {/* Kolom 3: kartu project */}

          <article className="group relative h-46 overflow-hidden rounded-4xl p-4 text-white shadow-xl">
            <img
              src="/images/Tokodin.png"
              alt="TokoDin"
              className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />

            <div className="relative z-10 flex h-full max-w-[180px] flex-col">
              <h3 className="text-lg font-bold">TokoDin</h3>
              <p className="mt-1 text-xs leading-4 text-white/90 font-bold">
                Aplikasi mobile yang sudah tayang di Google Play.
              </p>
              <Link
                to="/skills"
                className="mt-auto w-fit rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-sm font-medium backdrop-blur-md"
              >
                Lihat project
              </Link>
            </div>

            <div className="absolute right-4 top-4 z-10 flex flex-col gap-2">
              <img
                  src="/images/react-native-logo.png"
                  alt="Workspace Fall"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-[10px]"
                />
              <img
                      src="/images/n8n-Logo.png"
                      alt="Workspace Fall"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-[10px]"
                    />
              <img
                  src="/images/Typescript_logo.png"
                  alt="Workspace Fall"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-[10px]"
                />
            </div>
          </article>

          <article className="group relative h-46 overflow-hidden rounded-4xl p-4 text-white shadow-xl">
            <img
              src="/images/workflow.png"
              alt="Warung Nasi Uduk Bu Neli"
              className="absolute inset-0 h-full w-full object-cover object-[20%_50%] transition duration-300 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />

            <div className="relative z-10 flex h-full max-w-[180px] flex-col">
              <h3 className="text-lg font-bold">Warung Nasi Uduk Bu Neli</h3>
              <p className="mt-1 text-xs leading-4 text-white/90">
                Project otomasi n8n untuk warung nasi uduk.
              </p>
              <Link
                to="/skills"
                className="mt-auto w-fit rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-sm font-medium backdrop-blur-md"
              >
                Lihat project
              </Link>
            </div>

            <div className="absolute right-4 top-4 z-10 flex flex-col gap-2">
              <img
                      src="/images/n8n-Logo.png"
                      alt="Workspace Fall"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-[10px]"
                    />
            </div>
          </article>
        </div>
      </section>

      {openContact && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setOpenContact(false)}
        >
          <div
            className="w-full max-w-md rounded-4xl bg-[#f5eedd] p-6 text-left shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
                    Kontak
                  </p>
                  <h2 className="mt-1 font-display text-4xl font-bold text-[#1c1c1c]">
                    M Naufal Awalludin
                  </h2>
                
                  <button
                    type="button"
                    aria-label="Tutup kontak"
                    onClick={() => setOpenContact(false)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f9cfae] text-xl text-[#1c1c1c]"
                  >
                    ×
                  </button>
                </div>

              <p className="mt-4 leading-6 text-zinc-700">
                Saya sedang mencari kesempatan magang di bidang mobile development.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="https://wa.me/6281511004406?"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-[#1c1c1c] px-5 py-2 font-medium text-[#f5eedd]"
                >
                  WhatsApp
                </a>
                <a
                  href="https://www.linkedin.com/in/m-naufal-awalludin-0736b3309"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-[#f9cfae] px-5 py-2 font-medium text-[#1c1c1c] hover:bg-[#fef5d7]"
                >
                  LinkedIn
                </a>
              </div>

            </div>
          </div>
        </div>
      )}

    </section>
  )
}

export default Hero