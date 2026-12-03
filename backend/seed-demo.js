import bcrypt from "bcryptjs";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { db } from "./config/db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEMO_PASSWORD = process.env.DEMO_PASSWORD || "Demo1234!";

const DEMO_USERS = [
  {
    name: "Raka Pratama",
    email: "demo@peernote.id",
    university: "Institut Teknologi Bandung",
    points: 245,
    role: "user",
    total_uploads: 3,
    total_downloads: 142,
    average_rating: 4.85,
    badges: ["First Upload", "Contributor"],
    bio: "Mahasiswa Teknik Informatika yang senang merangkum materi algoritma, sistem operasi, dan matematika diskrit.",
    year: "Semester 5",
  },
  {
    name: "Nadia Kusuma",
    email: "nadia@peernote.id",
    university: "Universitas Gadjah Mada",
    points: 420,
    role: "user",
    total_uploads: 2,
    total_downloads: 198,
    average_rating: 4.9,
    badges: ["Top Contributor", "Helpful Reviewer"],
    bio: "Berbagi catatan terstruktur seputar kalkulus, aljabar linear, dan fisika dasar.",
    year: "Semester 6",
  },
  {
    name: "Bagas Saputra",
    email: "bagas@peernote.id",
    university: "Universitas Indonesia",
    points: 310,
    role: "user",
    total_uploads: 2,
    total_downloads: 116,
    average_rating: 4.75,
    badges: ["Active Writer"],
    bio: "Fokus pada catatan ekonomi makro, ekonometrika, dan studi kasus bisnis.",
    year: "Semester 7",
  },
  {
    name: "Siti Aisyah",
    email: "aisyah@peernote.id",
    university: "Institut Teknologi Sepuluh Nopember",
    points: 185,
    role: "user",
    total_uploads: 1,
    total_downloads: 64,
    average_rating: 4.8,
    badges: ["First Upload"],
    bio: "Menyusun rangkuman kimia organik dan biologi sel untuk persiapan UTS/UAS.",
    year: "Semester 4",
  },
];

const DEMO_NOTES = [
  {
    authorEmail: "demo@peernote.id",
    title: "Algoritma Graph & Dynamic Programming",
    subject: "Komputer",
    description:
      "Ringkasan lengkap BFS, DFS, Dijkstra, Bellman-Ford, serta pola dasar Dynamic Programming lengkap dengan analisis kompleksitas waktu dan contoh pseudocode.",
    file_name: "algoritma-graph-dp.pdf",
    tags: ["algoritma", "graph", "dynamic-programming", "uas"],
    downloads: 68,
    rating: 4.9,
    rating_count: 14,
  },
  {
    authorEmail: "demo@peernote.id",
    title: "Sistem Operasi: Manajemen Memori & Concurrency",
    subject: "Komputer",
    description:
      "Membahas paging, segmentation, virtual memory, deadlock prevention, dan sinkronisasi thread menggunakan mutex serta semaphore.",
    file_name: "sistem-operasi-memori.pdf",
    tags: ["sistem-operasi", "concurrency", "memori"],
    downloads: 45,
    rating: 4.8,
    rating_count: 9,
  },
  {
    authorEmail: "demo@peernote.id",
    title: "Struktur Data Pohon & Hashing",
    subject: "Komputer",
    description:
      "Catatan visual AVL Tree, Red-Black Tree, B-Tree, dan teknik collision resolution pada Hash Table.",
    file_name: "struktur-data-pohon.pdf",
    tags: ["struktur-data", "tree", "hashing"],
    downloads: 29,
    rating: 4.7,
    rating_count: 6,
  },
  {
    authorEmail: "nadia@peernote.id",
    title: "Kalkulus Peubah Banyak & Integral Lipat",
    subject: "Matematika",
    description:
      "Rangkuman turunan parsial, gradien, integral lipat dua dan tiga, lengkap dengan langkah penyelesaian soal latihan.",
    file_name: "kalkulus-peubah-banyak.pdf",
    tags: ["kalkulus", "integral", "matematika"],
    downloads: 112,
    rating: 4.9,
    rating_count: 21,
  },
  {
    authorEmail: "nadia@peernote.id",
    title: "Aljabar Linear: Nilai Eigen & Diagonalisasi",
    subject: "Matematika",
    description:
      "Penjelasan intuitif ruang vektor, transformasi linear, determinan, nilai eigen, dan penerapannya.",
    file_name: "aljabar-linear-eigen.pdf",
    tags: ["aljabar-linear", "matriks", "eigen"],
    downloads: 86,
    rating: 4.8,
    rating_count: 15,
  },
  {
    authorEmail: "bagas@peernote.id",
    title: "Makroekonomi Lanjutan: Model IS-LM & Kebijakan Fiskal",
    subject: "Ekonomi",
    description:
      "Analisis keseimbangan pasar barang dan uang menggunakan kurva IS-LM serta dampak kebijakan moneter dan fiskal.",
    file_name: "makroekonomi-is-lm.pdf",
    tags: ["ekonomi", "makroekonomi", "is-lm"],
    downloads: 64,
    rating: 4.8,
    rating_count: 11,
  },
  {
    authorEmail: "bagas@peernote.id",
    title: "Ekonometrika Dasar & Regresi Linear Berganda",
    subject: "Ekonomi",
    description:
      "Panduan uji asumsi klasik, interpretasi koefisien regresi, heteroskedastisitas, dan multikolinearitas.",
    file_name: "ekonometrika-regresi.pdf",
    tags: ["ekonometrika", "statistik", "regresi"],
    downloads: 52,
    rating: 4.7,
    rating_count: 8,
  },
  {
    authorEmail: "aisyah@peernote.id",
    title: "Kimia Organik: Mekanisme Reaksi Substitusi & Eliminasi",
    subject: "Kimia",
    description:
      "Perbandingan mekanisme SN1, SN2, E1, dan E2 beserta pengaruh pelarut, nukleofil, dan struktur substrat.",
    file_name: "kimia-organik-reaksi.pdf",
    tags: ["kimia-organik", "sn1", "sn2"],
    downloads: 64,
    rating: 4.8,
    rating_count: 10,
  },
];

const ensureSamplePdf = async () => {
  const uploadsDir = path.join(__dirname, "uploads");
  await fs.mkdir(uploadsDir, { recursive: true });
  const fileName = "sample-peernote-demo.pdf";
  const fullPath = path.join(uploadsDir, fileName);

  const pdfContent = `%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj
4 0 obj << /Length 62 >> stream
BT /F1 18 Tf 72 720 Td (PeerNote - Contoh Catatan Kuliah) Tj ET
endstream endobj
5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000241 00000 n 
0000000353 00000 n 
trailer << /Size 6 /Root 1 0 R >>
startxref
423
%%EOF`;

  await fs.writeFile(fullPath, pdfContent, "utf8");
  const stats = await fs.stat(fullPath);
  return { fileName, fileSize: stats.size };
};

const seed = async () => {
  const hashedPassword = await bcrypt.hash(DEMO_PASSWORD, 10);
  const { fileName: sampleFilePath, fileSize: sampleFileSize } =
    await ensureSamplePdf();

  const userIdByEmail = {};

  for (const user of DEMO_USERS) {
    const [existing] = await db.execute(
      "SELECT id FROM users WHERE email = ?",
      [user.email]
    );

    if (existing.length > 0) {
      userIdByEmail[user.email] = existing[0].id;
      continue;
    }

    const [res] = await db.execute(
      `INSERT INTO users
        (name, email, university, password, points, role, total_uploads, total_downloads, average_rating, badges, bio, year, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, TRUE)`,
      [
        user.name,
        user.email,
        user.university,
        hashedPassword,
        user.points,
        user.role,
        user.total_uploads,
        user.total_downloads,
        user.average_rating,
        JSON.stringify(user.badges),
        user.bio,
        user.year,
      ]
    );
    userIdByEmail[user.email] = res.insertId;
  }

  for (const note of DEMO_NOTES) {
    const userId = userIdByEmail[note.authorEmail];
    if (!userId) continue;

    const [existingNote] = await db.execute(
      "SELECT id FROM notes WHERE user_id = ? AND title = ?",
      [userId, note.title]
    );
    if (existingNote.length > 0) continue;

    await db.execute(
      `INSERT INTO notes
        (user_id, title, subject, description, file_name, file_path, file_size, file_type, tags, downloads, rating, rating_count)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'pdf', ?, ?, ?, ?)`,
      [
        userId,
        note.title,
        note.subject,
        note.description,
        note.file_name,
        sampleFilePath,
        sampleFileSize,
        JSON.stringify(note.tags),
        note.downloads,
        note.rating,
        note.rating_count,
      ]
    );
  }

  console.log("Demo seed completed.");
  console.log("Demo account -> email: demo@peernote.id | password:", DEMO_PASSWORD);
  process.exit(0);
};

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});

