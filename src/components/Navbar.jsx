import { Link, NavLink } from 'react-router-dom'
import { useState } from "react"

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
  <>
      <header className="absolute right-4 top-4 z-50 mt-2 flex h-12 w-[calc(100%-2rem)] items-center justify-between bg-transparent px-4">
        <section className="flex items-center gap-2">
          <div className="flex items-center gap-6 rounded-full bg-[#f5eedd]">
            <span className="ml-3 font-display text-sm font-semibold text-[#1c1c1c]">
              Menu
            </span>
            <button
              type="button"
              aria-label="Buka menu"
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f9cfae] opacity-85 transition hover:opacity-100"
            >
              ☰
            </button>
          </div>

          <button
            type="button"
            className="flex h-10 items-center gap-2 rounded-full border-2 border-[#f5eedd] bg-transparent px-3 text-sm font-semibold text-[#f5eedd] opacity-85 transition hover:opacity-100"
          >
            EN <span className="text-xs">⌄</span>
          </button>
        </section>

        <section className="flex items-center gap-2 max-md:hidden">
          <label className="relative flex h-10 items-center">
            <input
              type="search"
              placeholder="Searching..."
              className="h-10 w-40 rounded-full border-2 border-[#f5eedd] bg-transparent pl-4 pr-10 text-sm text-zinc-900 placeholder:text-zinc-900 focus:outline-none"
            />
            <span className="absolute right-3 text-zinc-900">⌕</span>
          </label>

          <Link
          to="/about"
          className="flex h-10 items-center gap-3 rounded-full border-2 border-[#f5eedd] bg-transparent py-0 pl-1 pr-3 text-sm font-semibold text-zinc-900 opacity-85 transition hover:opacity-100"
        >
          <img
            src="/images/FallPhoto.jpg"
            alt="Foto Fall"
            className="h-8 w-8 rounded-full object-cover"
          />
          M Naufal Awalludin
          <span className="rotate-90">›</span>
        </Link>
        </section>
      </header>

      {open && (
        <>
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-black/50"
          />
          <aside className="fixed right-0 top-0 z-50 h-full w-64 bg-white p-6 shadow-lg">
            <button
              type="button"
              aria-label="Tutup menu"
              onClick={() => setOpen(false)}
              className="text-xl text-zinc-900"
            >
              ×
            </button>
            <nav className="mt-8 flex flex-col gap-4">
              <NavLink to="/" end onClick={() => setOpen(false)} className="text-lg font-semibold text-gray-800 hover:text-black">
                Home
              </NavLink>
              <NavLink to="/about" onClick={() => setOpen(false)} className="text-lg font-semibold text-gray-800 hover:text-black">
                About
              </NavLink>
              <NavLink to="/skills" onClick={() => setOpen(false)} className="text-lg font-semibold text-gray-800 hover:text-black">
                Skills
              </NavLink>
            </nav>
          </aside>
        </>
      )}
    </>
  )
}

export default Navbar