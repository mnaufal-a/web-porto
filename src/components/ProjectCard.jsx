function ProjectCard({ project, onSelect }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#f9cfae] bg-[#fef5d7] text-left shadow-sm">
      {project.image ? (
        <img
          src={project.image}
          alt={project.title}
          className="h-40 w-full object-contain"
        />
      ) : (
        <div className="flex h-40 items-center justify-center bg-[#f9cfae] px-4">
          <span className="text-center font-display text-2xl font-bold uppercase leading-tight text-[#1c1c1c]">
            {project.title}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-[#1c1c1c]">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#1c1c1c]/80">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-[#f9cfae] bg-white/60 px-3 py-1 text-xs text-[#1c1c1c]"
            >
              {tag}
            </li>
          ))}
        </ul>

        {project.links.length > 0 && (
          <div className="mt-4 mb-4 flex flex-wrap gap-2">
            {project.links.map((link) => (
              <a
                href={link.url}
                key={link.url}
                className="rounded-full bg-[#1c1c1c] px-3 py-1 text-sm text-[#fef5d7] hover:bg-transparent hover:text-[#1c1c1c] hover:border hover:border-[#1c1c1c]"
                target="_blank"
                rel="noreferrer"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="mt-auto w-fit rounded-full border border-[#f9cfae] bg-white/60 px-4 py-2 pt-2 text-sm font-medium text-[#1c1c1c] hover:bg-[#f9cfae]"
        >
          Lihat detail
        </button>
      </div>
    </article>
  )
}

export default ProjectCard