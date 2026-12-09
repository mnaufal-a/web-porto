import { useState } from 'react'
import ProjectCard from './ProjectCard.jsx'

function ProjectSection({ projects }) {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="text-center font-display text-4xl font-bold uppercase text-[#1c1c1c]">Projects</h2>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            onSelect={setSelectedProject}
          />
        ))}
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-20 flex items-center justify-center bg-black/70 p-4 sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#f9cfae] bg-[#fef5d7] p-6 text-left shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl font-semibold text-[#1c1c1c]">
                {selectedProject.title}
              </h3>
              <button
                type="button"
                className="rounded-full border border-[#f9cfae] bg-white/60 px-3 py-1 text-sm text-[#1c1c1c] hover:bg-[#f9cfae]"
                onClick={() => setSelectedProject(null)}
              >
                Tutup
              </button>
            </div>

            <p className="mt-4 text-sm leading-6 text-[#1c1c1c]/80">
              {selectedProject.detail}
            </p>

            <ul className="mt-4 flex flex-wrap gap-2">
              {selectedProject.tags.map((tag) => (
                <li
                  key={tag}
                 className="rounded-full border border-[#f9cfae] bg-white/60 px-3 py-1 text-xs text-[#1c1c1c]"
                >
                  {tag}
                </li>
              ))}
            </ul>

            {selectedProject.links.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {selectedProject.links.map((link) => (
                  <a
                    key={link.url}
                    className="rounded-full bg-[#1c1c1c] px-3 py-1 text-sm text-[#fef5d7] hover:bg-transparent hover:text-[#1c1c1c] hover:border hover:border-[#1c1c1c]"
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}

export default ProjectSection