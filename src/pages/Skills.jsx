import SkillsSection from "../components/SkillsSection";
import ProjectSection from "../components/ProjectSection";
import { useState } from "react";

function Skills({ skills, projects }) {
    const [showContact, setShowContact] = useState(false);

  return (
    <>
      <section className="relative mx-auto w-full max-w-[1444px] px-4 sm:px-6">
        <img
          src="/images/sam_ungu.jpg"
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

      <SkillsSection skills={skills} />
      <ProjectSection projects={projects} />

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

export default Skills