export const skills = [
  {
    title: 'Mobile',
    items: [
      'React Native',
      'TypeScript',
      'rilis Android (AAB, app signing, Google Play Console)',
    ],
  },
  {
    title: 'Web',
    items: ['React', 'Next.js', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Otomasi & backend',
    items: [
      'n8n',
      'REST API',
      'Webhooks',
      'Google Sheets API',
      'Supabase',
      'Prisma',
      'MySQL',
    ],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'Figma'],
  },
]

export const projects = [
  {
    title: 'TokoDin',
    description: 'Aplikasi kasir & manajemen kas untuk warung/UMKM.',
    detail:
      'Berawal dari warung nasi uduk keluarga. Mencatat kas masuk dan keluar, laporan harian dan bulanan, serta dashboard. Versi 1.1 tayang di Google Play dalam mode demo lokal (data tersimpan di perangkat; data contoh bersifat opsional). Versi asli dengan backend n8n, Google Sheets, dan Gemini AI sempat dipakai untuk usaha keluarga; servernya saat ini tidak aktif.',
    tags: ['React Native', 'TypeScript', 'n8n', 'Google Play'],
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.umkmcommandcenter',
      },
      { label: 'GitHub', url: 'https://github.com/mnaufal-a/tokodin' },
    ],
    image: "/images/Tokodin.png",
  },
  {
    title: 'Warung Nasi Uduk Bu Neli — Automation Portfolio',
    description:
      'Lima sistem otomasi n8n: bot pemesanan WhatsApp, AI agent dengan session memory, laporan harian terjadwal, penjadwal media sosial, dan pemantau harga kompetitor.',
    detail:
      'Lima sistem otomasi n8n: bot pemesanan WhatsApp, AI agent dengan session memory, laporan harian terjadwal, penjadwal media sosial, dan pemantau harga kompetitor.',
    tags: ['n8n', 'WhatsApp API', 'Google Sheets', 'GraphQL'],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/mnaufal-a/warung-nasi-uduk-n8n-automation',
      },
    ],
    image: "/images/workflow.png",
  },
  {
    title: 'SpotDesk — Aplikasi pemesanan ruang kerja',
    description:
      'Aplikasi mobile dengan autentikasi dan database real-time, build APK untuk distribusi.',
    detail:
      'Aplikasi mobile dengan autentikasi dan database real-time, build APK untuk distribusi.',
    tags: ['React Native', 'TypeScript', 'Supabase'],
    links: [{ label: 'GitHub', url: 'https://github.com/mnaufal-a/SpotDesk-app' }],
    image: "/images/spotdesk.png",
  },
  {
    title: 'E-Commerce Platform',
    description:
      'Platform e-commerce dengan login Google OAuth, upload gambar produk, dan deployment di Vercel.',
    detail:
      'Platform e-commerce dengan login Google OAuth, upload gambar produk, dan deployment di Vercel.',
    tags: ['Next.js', 'Prisma', 'MySQL', 'NextAuth'],
    links: [
      { label: 'GitHub', url: 'https://github.com/mnaufal-a/first-ecommerce-next.js' },
    ],
    image: "/images/first.png",
  },
  {
    title: 'Kopi-Fall',
    description:
        'Sebuah Platform untuk memesan Kopi secara online melalui website',
    detail:
        'Sebuah Platform untuk memesan Kopi secara online melalui website',
    tags: ['JavaScript', 'CSS', 'HTML'],
    links: [
        { label: 'Github', url: 'https://github.com/mnaufal-a/kopi-Fall' },
    ],
    image:"/images/Kopi-fall.png"
  },
]