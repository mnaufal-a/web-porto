import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <h2 className="text-4xl font-bold text-white">404</h2>
      <p className="mt-3 text-zinc-400">Halaman tidak ditemukan.</p>
      <Link
        className="mt-6 rounded-full border border-zinc-700 px-5 py-2 text-zinc-100 hover:bg-zinc-800"
        to="/"
      >
        Kembali ke Home
      </Link>
    </section>
  )
}

export default NotFound