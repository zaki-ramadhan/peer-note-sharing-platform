import {
  ChatRoundIcon,
  DocumentTextIcon,
  ShieldCheckIcon,
} from "@solar-icons/react/linear";
import { StarIcon as StarBoldIcon } from "@solar-icons/react/bold";
import {
  ALLOWED_UPLOAD_EXTENSIONS,
  CORE_SUBJECTS,
  MAX_UPLOAD_SIZE_MB,
  POINT_RULES,
} from "@constants/platform";

export const OUTCOME_BANDS = [
  {
    code: "01",
    title: "Unggah & Bagikan Catatan",
    description:
      "Publikasikan ringkasan kuliah PDF atau dokumen dalam hitungan detik. Bantu sesama mahasiswa sekaligus kumpulkan poin kontribusi.",
    metrics: [
      { label: "Format Didukung", value: "PDF, DOC, PPT" },
      { label: "Batas Ukuran", value: `Hingga ${MAX_UPLOAD_SIZE_MB} MB` },
      { label: "Poin Unggahan", value: `+${POINT_RULES.uploadNote} Poin` },
    ],
    bg: "bg-[#FFC86B]",
    text: "text-slate-900",
    href: "/upload",
  },
  {
    code: "02",
    title: "Akses Materi Terkurasi",
    description:
      "Saring catatan berdasarkan mata kuliah, rating, dan jumlah unduhan untuk menemukan referensi ujian yang paling relevan.",
    metrics: [
      { label: "Bidang Studi", value: `${CORE_SUBJECTS.length} Kategori Utama` },
      { label: "Filter Pencarian", value: "Judul, Tag, Rating" },
      { label: "Biaya Akses", value: "Gratis" },
    ],
    bg: "bg-[#8FD3FE]",
    text: "text-slate-900",
    href: "/notes",
  },
  {
    code: "03",
    title: "Forum Diskusi Terbuka",
    description:
      "Ajukan pertanyaan, bahas soal sulit, dan diskusikan konsep kuliah langsung bersama penulis catatan dan komunitas.",
    metrics: [
      { label: "Format Diskusi", value: "Tanya Jawab & Soal" },
      { label: "Kategori", value: "Lintas Jurusan" },
      { label: "Poin Kontribusi", value: `+${POINT_RULES.forumPost} Poin / Post` },
    ],
    bg: "bg-[#A5A6F6]",
    text: "text-slate-900",
    href: "/forum",
  },
  {
    code: "04",
    title: "Papan Peringkat Kampus",
    description:
      "Pantau kontribusi Anda melalui sistem poin transparan dan raih posisi teratas di papan peringkat mahasiswa aktif.",
    metrics: [
      { label: "Tingkatan Level", value: "Bronze - Diamond" },
      { label: "Pembaruan", value: "Real-time" },
      { label: "Penghargaan", value: "Lencana Profil" },
    ],
    bg: "bg-[#E5B8FA]",
    text: "text-slate-900",
    href: "/leaderboard",
  },
];

export const QUALITY_STANDARDS = [
  {
    icon: StarBoldIcon,
    title: "Kurasi Berbasis Rating",
    description:
      "Setiap catatan dapat dinilai dan diulas oleh pembaca sehingga materi terbaik selalu muncul di urutan teratas.",
  },
  {
    icon: DocumentTextIcon,
    title: "Metadata & Tag Terstruktur",
    description:
      "Pengelompokan berdasarkan mata kuliah, jenis berkas, dan tag topik memudahkan pencarian sebelum ujian.",
  },
  {
    icon: ChatRoundIcon,
    title: "Diskusi Kontekstual",
    description:
      "Bagian yang kurang jelas bisa langsung ditanyakan di forum agar pemahaman tidak berhenti di satu file saja.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Moderasi Konten Aktif",
    description:
      "Tim moderator meninjau laporan pengguna dan menjaga agar seluruh materi tetap relevan dan layak dibagikan.",
  },
];

export const LANDING_FAQS = [
  {
    question: "Apakah semua catatan di PeerNote gratis untuk diunduh?",
    answer:
      "Ya. Seluruh catatan yang dibagikan di PeerNote dapat diakses dan diunduh secara gratis oleh mahasiswa yang sudah terdaftar.",
  },
  {
    question: "Format file apa saja yang bisa saya unggah?",
    answer: `Anda dapat mengunggah file dalam format ${ALLOWED_UPLOAD_EXTENSIONS.join(", ")} dengan ukuran maksimal ${MAX_UPLOAD_SIZE_MB} MB per catatan.`,
  },
  {
    question: "Bagaimana cara kerja sistem poin di PeerNote?",
    answer: `Anda mendapatkan poin setiap kali mengunggah catatan baru (+${POINT_RULES.uploadNote} poin), catatan Anda diunduh (+${POINT_RULES.downloadNote} poin), mendapat ulasan bintang lima (+${POINT_RULES.fiveStarReview} poin), dan aktif berdiskusi di forum.`,
  },
  {
    question: "Apakah saya harus berasal dari kampus tertentu untuk bergabung?",
    answer:
      "Tidak. Mahasiswa maupun pelajar dari berbagai universitas dan sekolah dapat mendaftar dan berkontribusi di platform ini.",
  },
  {
    question: "Bagaimana jika ada catatan yang tidak sesuai atau melanggar aturan?",
    answer:
      "Pengguna dapat melaporkan konten yang tidak relevan, dan tim moderator akan meninjau serta menindaklanjutinya melalui panel moderasi.",
  },
];

