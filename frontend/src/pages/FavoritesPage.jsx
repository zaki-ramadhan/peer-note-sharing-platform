import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { ArrowLeftIcon } from '@solar-icons/react/linear';
import Layout from '@components/layout/Layout';
import NoteCard from '@components/notes/NoteCard';
import { Button } from '@components/ui';
import { useFavorites } from '@hooks/useFavorites';
import { useAuth } from '@contexts/AuthContext';
import { generateDummyNotes } from '@data/dummyData';

const FavoritesPage = () => {
    const [notes, setNotes] = useState([]);
    const [favoriteNotes, setFavoriteNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sortBy, setSortBy] = useState('newest');
    const { getFavoriteNotes, favoriteCount } = useFavorites();
    const { user } = useAuth();

    useEffect(() => {
        const timer = setTimeout(() => {
            const allNotes = generateDummyNotes();
            setNotes(allNotes);
            setFavoriteNotes(getFavoriteNotes(allNotes));
            setLoading(false);
        }, 300);
        return () => clearTimeout(timer);
    }, [getFavoriteNotes]);

    useEffect(() => {
        if (notes.length > 0) {
            const favNotes = getFavoriteNotes(notes);
            const sorted = [...favNotes];
            switch (sortBy) {
                case 'newest':
                    sorted.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate));
                    break;
                case 'oldest':
                    sorted.sort((a, b) => new Date(a.uploadDate) - new Date(b.uploadDate));
                    break;
                case 'rating':
                    sorted.sort((a, b) => b.averageRating - a.averageRating);
                    break;
                case 'downloads':
                    sorted.sort((a, b) => b.downloadCount - a.downloadCount);
                    break;
                case 'title':
                    sorted.sort((a, b) => a.title.localeCompare(b.title));
                    break;
                default:
                    break;
            }
            setFavoriteNotes(sorted);
        }
    }, [notes, getFavoriteNotes, sortBy]);

    if (loading) {
        return (
            <Layout user={user}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="bg-white border border-slate-200 rounded-lg p-8 text-center text-base text-slate-500">
                        Memuat catatan favorit...
                    </div>
                </div>
            </Layout>
        );
    }

    const totalDownloads = favoriteNotes.reduce((sum, n) => sum + (n.downloadCount || 0), 0);
    const subjectCount = new Set(favoriteNotes.map((n) => n.subject)).size;
    const avgRating = favoriteNotes.length > 0
        ? (favoriteNotes.reduce((sum, n) => sum + (n.averageRating || 0), 0) / favoriteNotes.length).toFixed(1)
        : '0.0';

    return (
        <Layout user={user}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 font-['Hanken_Grotesk']">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                    <div className="flex items-center gap-3">
                        <Link
                            to="/notes"
                            className="p-2 border border-slate-200 bg-white rounded-md hover:bg-slate-50"
                            aria-label="Kembali"
                        >
                            <ArrowLeftIcon className="h-4 w-4 text-slate-600" />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-medium text-slate-900">Catatan Favorit</h1>
                            <p className="text-base text-slate-500">
                                {favoriteCount} catatan tersimpan
                            </p>
                        </div>
                    </div>

                    {favoriteNotes.length > 0 && (
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="px-3 py-2 text-base border border-slate-300 rounded-md bg-white text-slate-900 focus:outline-none focus:border-blue-600"
                        >
                            <option value="newest" className="bg-white text-slate-900">Terbaru</option>
                            <option value="oldest" className="bg-white text-slate-900">Terlama</option>
                            <option value="rating" className="bg-white text-slate-900">Rating Tertinggi</option>
                            <option value="downloads" className="bg-white text-slate-900">Paling Banyak Diunduh</option>
                            <option value="title" className="bg-white text-slate-900">Judul (A-Z)</option>
                        </select>
                    )}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 bg-white border border-slate-200 rounded-lg divide-y sm:divide-y-0 sm:divide-x divide-slate-200 mb-6">
                    <div className="p-4">
                        <p className="text-base text-slate-500">Favorit</p>
                        <p className="text-xl font-medium text-slate-900 mt-1">{favoriteCount}</p>
                    </div>
                    <div className="p-4">
                        <p className="text-base text-slate-500">Total Unduhan</p>
                        <p className="text-xl font-medium text-slate-900 mt-1">{totalDownloads.toLocaleString()}</p>
                    </div>
                    <div className="p-4">
                        <p className="text-base text-slate-500">Mata Pelajaran</p>
                        <p className="text-xl font-medium text-slate-900 mt-1">{subjectCount}</p>
                    </div>
                    <div className="p-4">
                        <p className="text-base text-slate-500">Rating Rata-rata</p>
                        <p className="text-xl font-medium text-slate-900 mt-1">{avgRating}</p>
                    </div>
                </div>

                {favoriteNotes.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-lg p-8 text-center">
                        <h3 className="text-base font-medium text-slate-900 mb-1">
                            Belum Ada Catatan Favorit
                        </h3>
                        <p className="text-base text-slate-500 mb-4">
                            Simpan catatan yang Anda sukai agar mudah diakses kembali.
                        </p>
                        <Link to="/notes">
                            <Button size="sm">Jelajahi Catatan</Button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {favoriteNotes.map((note) => (
                            <NoteCard
                                key={note.id}
                                note={note}
                                onDownload={() => {}}
                                onRate={() => {}}
                            />
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default FavoritesPage;
