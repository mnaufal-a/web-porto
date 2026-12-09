const groupLogos = {
  Mobile: "/images/react-native-logo.png",
  Web: "/images/nextjs.jpeg",
  "Otomasi & backend": "/images/n8n-Logo.png",
  Tools: "/images/github.jpg",
}

function SkillsSection({ skills }) {
  return (
    <>
    
    
      <section id="skills" className="mx-auto max-w-5xl px-6 py-16 text-left">
        <h2 className="font-display text-4xl font-bold uppercase text-[#1c1c1c]">
          Skills
        </h2>

        <div className="mt-8 grid items-start gap-4 md:grid-cols-2">
          {skills.map((group, index) => (
            <article
              key={group.title}
              className={`rounded-2xl border border-[#f9cfae] p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md ${
                index % 2 === 0 ? "bg-[#fef5d7]" : "bg-white"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white p-2 shadow-sm">
                  <img
                    src={groupLogos[group.title]}
                    alt={`Logo ${group.title}`}
                    className="h-full w-full object-contain"
                  />
                </div>
                <h3 className="text-lg font-semibold text-[#1c1c1c]">{group.title}</h3>
              </div>

              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-[#f9cfae] bg-white/60 px-3 py-1 text-sm text-[#1c1c1c]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

export default SkillsSection