import { site, type Site } from "./site";

// Indonesian copy. Names, links, stack names and image paths are shared with the English object.
const skillText = [
  {
    name: "Inti",
    blurb: "Bahasa yang saya pakai sehari-hari.",
  },
  {
    name: "Framework",
    blurb:
      "React, Next.js, dan Node.js hampir setiap hari. Vue dan Laravel kalau proyeknya memakai itu.",
  },
  {
    name: "UI & Styling",
    blurb:
      "Figma dan Canva untuk desain, Tailwind untuk styling, Framer Motion dan Motion Dev untuk animasi.",
  },
  {
    name: "Alat",
    blurb:
      "Git untuk version control, Docker untuk container, Notion untuk catatan, serta Claude dan Codex untuk membantu saat coding.",
  },
];

const experienceText = [
  {
    period: "2026 – Sekarang",
    title: "Frontend Developer Kontrak · Asa Kreasi Interasia",
    points: [
      "Mengerjakan website Enterprise Resource Planning (ERP) sebagai UI/UX designer, front-end developer, dan back-end developer.",
    ],
  },
  {
    title: "Magang Frontend Developer · Asa Kreasi Interasia",
    points: [
      "Mengerjakan website Enterprise Resource Planning (ERP) sebagai UI/UX designer dan front-end developer.",
    ],
  },
  {
    title: "Magang Full Stack Developer · PT.Brainlens Rekayasa Konsultan",
    points: [
      "Membuat aplikasi web untuk mengelola data logistik dengan Next.js dan Supabase.",
    ],
  },
  {
    title: "Magang Dukungan Sistem Teknologi Informasi · Global Jaya School",
    points: [
      "Menginstal ulang Windows dan macOS",
      "Memasang sistem CCTV yang terintegrasi dengan perangkat lunak",
      "Membangun server privat menggunakan sistem IBM",
    ],
  },
];

export const siteId: Site = {
  ...site,
  availability: {
    ...site.availability,
    text: "Terbuka untuk kerja onsite atau remote",
  },
  nav: [
    { label: "tentang", href: "#about" },
    { label: "keahlian", href: "#skills" },
    { label: "proyek", href: "#projects" },
    { label: "pengalaman", href: "#experience" },
    { label: "kontak", href: "#contact" },
  ],
  hero: {
    ...site.hero,
    headline: [
      "Frontend developer yang merilis antarmuka ",
      { mark: "cepat" },
      " dan ",
      { mark: "mudah diakses" },
      ".",
    ],
    intro:
      "Saya mendesain di Figma dan membangun antarmukanya dengan React, Next.js, dan TypeScript. Saya juga mengerjakan back end dengan Node.js.",
    stickers: { top: "main bulu tangkis", bottom: "baca tiap hari" },
  },
  about: {
    ...site.about,
    title: "Saya mendesain tampilannya dan menulis kodenya.",
    paragraphs: [
      "Saya frontend developer dengan pengalaman 2 tahun membangun aplikasi web memakai React dan TypeScript. Sebelumnya saya magang sebagai IT support di sekolah, menginstal ulang sistem operasi dan memasang CCTV. Saya suka mengerjakan desain sekaligus kodenya.",
      "Di luar pekerjaan, saya lari, main bulu tangkis, dan membaca setiap hari, salah satunya untuk menambah kosakata. Saya juga berlatih dengan membuat proyek sendiri, dan beberapa di antaranya ada di bawah.",
    ],
    meta: [
      {
        key: "location",
        label: "Lokasi",
        value: "Tangerang Selatan, Indonesia",
      },
      { key: "focus", label: "Fokus", value: "React · TypeScript · UI" },
      {
        key: "available",
        label: "Tersedia",
        value: "Full time, Freelance, Remote",
      },
      { key: "languages", label: "Bahasa", value: "Indonesia, Inggris" },
    ],
  },
  skills: {
    ...site.skills,
    title: "Alat yang saya pakai.",
    groups: site.skills.groups.map((g, i) => ({ ...g, ...skillText[i] })),
    learning: "Sedang belajar: Express JS, Golang, dan Flask.",
  },
  projects: {
    title: "Proyek yang saya buat.",
    featured: {
      ...site.projects.featured,
      label: "Unggulan · 2026",
      description:
        "Authora adalah dashboard untuk mengelola aset. Isinya data inventaris, stok, dan catatan pembelian, dengan peran dan izin yang mengatur siapa bisa mengakses apa.",
      points: [
        "Peran saya: full-stack developer",
        "Status: dalam pengembangan",
      ],
    },
    others: [
      {
        ...site.projects.others[0],
        description:
          "DinePos adalah aplikasi point of sale (POS) untuk usaha makanan dan minuman. Ada katalog menu dengan kategori, keranjang pesanan, dan checkout lewat Midtrans Snap, plus halaman login dan dashboard admin.",
      },
      {
        ...site.projects.others[1],
        description:
          "Cafinity merekomendasikan kafe di dekat Anda sesuai preferensi Anda.",
      },
    ],
  },
  experience: {
    title: "Tempat saya pernah bekerja.",
    rows: site.experience.rows.map((r, i) => ({ ...r, ...experienceText[i] })),
  },
  contact: {
    ...site.contact,
    title: "Mari membangun sesuatu yang bagus bersama.",
    intro:
      "Saya sedang mencari posisi Frontend Developer atau peran lainnya. Kirim email atau pesan, dan saya akan segera membalas.",
  },
  footer: {
    ...site.footer,
    right: "Dibuat dengan Next.js dan Tailwind CSS",
  },
  loading: { ...site.loading, subtitle: "Memasak..." },
  ui: {
    skip: "Lewati ke konten",
    navLabel: "Utama",
    loading: "Memuat",
    newTab: "(buka di tab baru)",
    viewProjects: "Lihat proyek",
    downloadCv: "Unduh CV",
    fullCv: "Unduh CV lengkap (PDF)",
    cvPdf: "Unduh CV (PDF)",
    emailMe: "Kirim email",
    source: "Kode sumber",
    sourceShort: "Sumber",
    portrait: "Avatar kucing 3D",
    screenshot: "tangkapan layar",
    placeholder: "placeholder",
    sections: {
      about: "tentang saya",
      skills: "keahlian",
      projects: "proyek",
      experience: "pengalaman",
      contact: "kontak",
    },
    contactRows: {
      resume: "CV",
      location: "Lokasi",
      timezone: "Zona waktu",
      available: "Tersedia",
      languages: "Bahasa",
    },
    language: "Bahasa",
    darkMode: "Mode gelap",
    openMenu: "Menu",
    closeMenu: "Tutup menu",
  },
};
