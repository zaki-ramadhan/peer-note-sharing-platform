export const CORE_SUBJECTS = [
  "Matematika",
  "Komputer",
  "Fisika",
  "Kimia",
  "Biologi",
  "Ekonomi",
  "Sejarah",
  "Geografi",
  "Bahasa Indonesia",
  "Bahasa Inggris",
];

export const NOTE_SUBJECTS = [...CORE_SUBJECTS, "Lainnya"];

export const NOTE_FILTER_SUBJECTS = ["All", ...NOTE_SUBJECTS];

export const FORUM_CATEGORIES = [...CORE_SUBJECTS, "Tips Belajar", "Lainnya"];

export const NOTE_SORT_OPTIONS = [
  { value: "newest", label: "Terbaru" },
  { value: "popular", label: "Paling Populer" },
  { value: "rating", label: "Rating Tertinggi" },
  { value: "downloads", label: "Paling Banyak Diunduh" },
];

export const ALLOWED_UPLOAD_EXTENSIONS = ["PDF", "DOC", "DOCX", "PPT", "PPTX"];

export const MAX_UPLOAD_SIZE_MB = 10;

export const POINT_RULES = {
  uploadNote: 15,
  downloadNote: 2,
  fiveStarReview: 5,
  forumPost: 3,
};

export const LEVEL_TIERS = [
  { name: "Bronze", range: "0 - 100 poin", role: "Pemula" },
  { name: "Silver", range: "101 - 500 poin", role: "Kontributor" },
  { name: "Gold", range: "501 - 1000 poin", role: "Expert" },
  { name: "Diamond", range: "1000+ poin", role: "Master" },
];

