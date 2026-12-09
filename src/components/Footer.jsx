function Footer() {
  return (
    <footer className="border-t border-orange-200/70 bg-[#FBF9EE] px-6 py-10 text-center text-zinc-700">
      <p className="font-medium text-zinc-950">Muhammad Naufal Awalludin</p>

      <div className="mt-4 flex justify-center gap-3">
        <a
          className="rounded-full border border-orange-300 px-5 py-2 font-medium text-zinc-900 transition hover:bg-[#FFF2E2]"
          href="https://github.com/mnaufal-a"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
        <a
          className="rounded-full border border-orange-300 px-5 py-2 font-medium text-zinc-900 transition hover:bg-[#FFF2E2]"
          href="https://www.linkedin.com/in/m-naufal-awalludin-0736b3309"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
      </div>
    </footer>
  )
}

export default Footer