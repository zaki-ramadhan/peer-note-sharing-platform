import { useState, useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router";
import {
  MagnifierIcon,
  Widget2Icon,
  ListIcon,
  DocumentTextIcon,
  DangerTriangleIcon,
} from "@solar-icons/react/linear";
import Layout from "@components/layout/Layout";
import NoteCard from "@components/notes/NoteCard";
import NoteDetailModal from "@components/notes/NoteDetailModal";
import { Button } from "@components/ui";
import { NOTE_FILTER_SUBJECTS, NOTE_SORT_OPTIONS } from "@constants/platform";
import apiService from "@services/api";

const NotesPage = () => {
  const [searchParams] = useSearchParams();
  const [notes, setNotes] = useState([]);
  const [currentView, setCurrentView] = useState("grid");
  const [filters, setFilters] = useState({
    search: searchParams.get("search") || "",
    subject: searchParams.get("subject") || "",
    sort: "newest",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedNote, setSelectedNote] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiService.getNotes();

      if (response.success) {
        const transformed = response.data.map((note) => ({
          ...note,
          uploadDate: note.created_at,
          author: note.author_name || "Anonim",
          authorEmail: note.author_email,
          downloadCount: note.downloads || 0,
          averageRating: parseFloat(note.rating) || 0,
          reviewCount: note.rating_count || 0,
          tags: Array.isArray(note.tags)
            ? note.tags
            : JSON.parse(note.tags || "[]"),
          fileSize: note.file_size,
          fileName: note.file_name,
        }));
        setNotes(transformed);
      } else {
        throw new Error(response.message || "Gagal memuat catatan");
      }
    } catch (err) {
      setError(err.message || "Gagal memuat catatan. Silakan coba lagi.");
      setNotes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      search: searchParams.get("search") || "",
      subject: searchParams.get("subject") || "",
    }));
  }, [searchParams]);

  const filteredNotes = useMemo(() => {
    let result = [...notes];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (n) =>
          n.title?.toLowerCase().includes(q) ||
          n.description?.toLowerCase().includes(q) ||
          n.subject?.toLowerCase().includes(q) ||
          n.tags?.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (filters.subject && filters.subject !== "All") {
      result = result.filter((n) => n.subject === filters.subject);
    }

    switch (filters.sort) {
      case "popular":
      case "downloads":
        result.sort((a, b) => b.downloadCount - a.downloadCount);
        break;
      case "rating":
        result.sort((a, b) => b.averageRating - a.averageRating);
        break;
      case "newest":
      default:
        result.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate));
        break;
    }

    return result;
  }, [notes, filters]);

  const handleDownload = (note) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === note.id ? { ...n, downloadCount: n.downloadCount + 1 } : n
      )
    );
  };

  const handleRate = (note, rating = 5) => {
    const newCount = note.reviewCount + 1;
    const newAvg = (note.averageRating * note.reviewCount + rating) / newCount;
    setNotes((prev) =>
      prev.map((n) =>
        n.id === note.id
          ? {
              ...n,
              averageRating: Number(newAvg.toFixed(1)),
              reviewCount: newCount,
            }
          : n
      )
    );
  };

  const clearFilters = () => {
    setFilters({ search: "", subject: "", sort: "newest" });
  };

  const activeSubject = filters.subject || "All";

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-['Hanken_Grotesk']">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-slate-900">
            Jelajahi Catatan ({filteredNotes.length})
          </h1>
          <Link to="/upload">
            <Button size="sm">Upload Catatan</Button>
          </Link>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-4 border-b border-slate-200 scrollbar-hide">
          {NOTE_FILTER_SUBJECTS.map((subj) => {
            const isActive = activeSubject === subj;
            return (
              <button
                key={subj}
                type="button"
                onClick={() =>
                  setFilters((prev) => ({
                    ...prev,
                    subject: subj === "All" ? "" : subj,
                  }))
                }
                className={`px-3 py-1.5 rounded-md text-base font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {subj === "All" ? "Semua" : subj}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex-1 relative">
            <MagnifierIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Cari judul, deskripsi, atau tag..."
              value={filters.search}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, search: e.target.value }))
              }
              className="w-full pl-9 pr-3 py-2 text-base bg-white text-slate-900 placeholder-slate-400 border border-slate-300 rounded-md focus:outline-none focus:border-blue-600"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={filters.sort}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, sort: e.target.value }))
              }
              className="px-3 py-2 text-base border border-slate-300 rounded-md bg-white text-slate-900 focus:outline-none focus:border-blue-600"
            >
              {NOTE_SORT_OPTIONS.map((opt) => (
                <option
                  key={opt.value}
                  value={opt.value}
                  className="bg-white text-slate-900"
                >
                  {opt.label}
                </option>
              ))}
            </select>

            <div className="flex border border-slate-200 rounded-md overflow-hidden bg-white">
              <button
                type="button"
                onClick={() => setCurrentView("grid")}
                className={`p-2.5 ${
                  currentView === "grid"
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
                aria-label="Grid"
              >
                <Widget2Icon className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setCurrentView("list")}
                className={`p-2.5 border-l border-slate-200 ${
                  currentView === "list"
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
                aria-label="List"
              >
                <ListIcon className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setCurrentView("compact")}
                className={`p-2.5 border-l border-slate-200 ${
                  currentView === "compact"
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
                aria-label="Ringkas"
              >
                <DocumentTextIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200 rounded-lg p-5 h-52 animate-pulse"
              >
                <div className="h-4 bg-slate-100 rounded w-1/3 mb-3" />
                <div className="h-5 bg-slate-100 rounded w-3/4 mb-2" />
                <div className="h-4 bg-slate-100 rounded w-1/2" />
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="bg-red-50 rounded-lg p-6 text-center">
            <DangerTriangleIcon className="w-8 h-8 text-red-600 mx-auto mb-2" />
            <h3 className="text-base font-medium text-red-800 mb-1">
              Gagal Memuat Catatan
            </h3>
            <p className="text-base text-red-600 mb-4">{error}</p>
            <Button variant="danger" size="sm" onClick={fetchNotes}>
              Coba Lagi
            </Button>
          </div>
        )}

        {!loading && !error && filteredNotes.length === 0 && (
          <div className="py-12 text-center border-t border-slate-200">
            <h3 className="text-base font-medium text-slate-900 mb-1">
              Catatan Tidak Ditemukan
            </h3>
            <p className="text-base text-slate-500 mb-4">
              Coba ubah kata kunci pencarian atau reset filter yang aktif.
            </p>
            <Button variant="secondary" size="sm" onClick={clearFilters}>
              Reset Filter
            </Button>
          </div>
        )}

        {!loading && !error && filteredNotes.length > 0 && (
          <div
            className={
              currentView === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                : currentView === "compact"
                ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3"
                : "divide-y divide-slate-200 border-t border-b border-slate-200"
            }
          >
            {filteredNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                compact={currentView === "list"}
                mini={currentView === "compact"}
                onDownload={handleDownload}
                onRate={handleRate}
                onViewDetails={(n) => {
                  setSelectedNote(n);
                  setShowDetailModal(true);
                }}
              />
            ))}
          </div>
        )}

        <NoteDetailModal
          isOpen={showDetailModal}
          onClose={() => {
            setShowDetailModal(false);
            setSelectedNote(null);
          }}
          note={selectedNote}
          onDownload={handleDownload}
          onRate={handleRate}
        />
      </div>
    </Layout>
  );
};

export default NotesPage;
