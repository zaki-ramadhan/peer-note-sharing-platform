import { useState } from 'react';
import { Link } from 'react-router';
import Layout from '@components/layout/Layout';
import { Button, Badge } from '@components/ui';
import { useAuth } from '@contexts/AuthContext';
import { LetterIcon, CalendarIcon, MapPointIcon, DownloadIcon } from '@solar-icons/react/linear';
import { StarIcon as StarBoldIcon } from '@solar-icons/react/bold';

const ProfilePage = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const { user } = useAuth();

    const userData = {
        name: user?.name || 'John Doe',
        email: user?.email || 'john.doe@example.com',
        avatar: user?.avatar || 'https://ui-avatars.com/api/?name=User&background=0F172A&color=fff',
        joinDate: user?.joinDate
            ? new Date(user.joinDate).toLocaleDateString('id-ID', { year: 'numeric', month: 'long' })
            : 'Maret 2024',
        location: user?.location || 'Jakarta, Indonesia',
        bio: user?.bio || 'Mahasiswa yang aktif berbagi catatan kuliah dan berdiskusi.',
        stats: {
            notesUploaded: user?.total_uploads ?? 45,
            totalDownloads: user?.total_downloads ?? 2840,
            points: user?.points ?? 1250,
            rank: 12,
        }
    };

    const uploadedNotes = [
        { id: 1, title: 'Advanced Data Structures', subject: 'Computer Science', downloads: 245, rating: 4.8, uploadDate: '2024-01-15' },
        { id: 2, title: 'Machine Learning Fundamentals', subject: 'Computer Science', downloads: 189, rating: 4.6, uploadDate: '2024-01-10' },
        { id: 3, title: 'Calculus III Notes', subject: 'Matematika', downloads: 167, rating: 4.9, uploadDate: '2024-01-05' }
    ];

    const achievements = [
        { id: 1, title: 'Rising Star', description: '10 unggahan pertama', earned: true },
        { id: 2, title: 'Knowledge Sharer', description: '100+ unduhan', earned: true },
        { id: 3, title: 'Community Helper', description: '50+ posting forum', earned: true },
        { id: 4, title: 'Top Contributor', description: '1000+ poin', earned: true },
        { id: 5, title: 'Expert', description: '100+ unggahan', earned: false },
        { id: 6, title: 'Mentor', description: '500+ vote membantu', earned: false }
    ];

    const recentActivities = [
        { title: 'Mengunggah catatan baru', detail: 'Machine Learning Fundamentals', time: '2 hari lalu' },
        { title: 'Mendapat pencapaian', detail: 'Top Contributor', time: '1 minggu lalu' },
        { title: 'Menjawab pertanyaan forum', detail: 'How to solve calculus problems?', time: '1 minggu lalu' },
    ];

    return (
        <Layout>
            <div className="bg-[#F5F6F8] border-b border-slate-200 font-['Hanken_Grotesk'] text-base">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
                            <img
                                src={userData.avatar}
                                alt={userData.name}
                                className="w-20 h-20 rounded-full object-cover border border-slate-200 shrink-0"
                            />
                            <div>
                                <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-slate-900">
                                    {userData.name}
                                </h1>
                                <div className="flex flex-wrap justify-center sm:justify-start gap-x-5 gap-y-1 text-base text-slate-500 mt-1.5">
                                    <span className="inline-flex items-center gap-1.5">
                                        <LetterIcon className="w-4 h-4" />
                                        {userData.email}
                                    </span>
                                    <span className="inline-flex items-center gap-1.5">
                                        <CalendarIcon className="w-4 h-4" />
                                        Bergabung {userData.joinDate}
                                    </span>
                                    <span className="inline-flex items-center gap-1.5">
                                        <MapPointIcon className="w-4 h-4" />
                                        {userData.location}
                                    </span>
                                </div>
                                <p className="text-base text-slate-600 mt-3 max-w-2xl leading-relaxed">
                                    {userData.bio}
                                </p>
                            </div>
                        </div>

                        <div className="flex justify-center gap-2 shrink-0">
                            <Link to="/settings">
                                <Button className="bg-slate-900 hover:bg-slate-800 rounded-sm" size="sm">
                                    Edit Profil
                                </Button>
                            </Link>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-slate-200 bg-white mt-8">
                        <div className="p-4 border-r border-b border-slate-200">
                            <p className="text-base text-slate-500">Catatan Diunggah</p>
                            <p className="text-2xl font-medium text-slate-900 tabular-nums mt-1">{userData.stats.notesUploaded}</p>
                        </div>
                        <div className="p-4 border-r border-b border-slate-200">
                            <p className="text-base text-slate-500">Total Unduhan</p>
                            <p className="text-2xl font-medium text-slate-900 tabular-nums mt-1">{userData.stats.totalDownloads}</p>
                        </div>
                        <div className="p-4 border-r border-b border-slate-200">
                            <p className="text-base text-slate-500">Poin</p>
                            <p className="text-2xl font-medium text-slate-900 tabular-nums mt-1">{userData.stats.points}</p>
                        </div>
                        <div className="p-4 border-r border-b border-slate-200">
                            <p className="text-base text-slate-500">Peringkat</p>
                            <p className="text-2xl font-medium text-slate-900 tabular-nums mt-1">#{userData.stats.rank}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white font-['Hanken_Grotesk'] text-base">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="flex border-b border-slate-200 mb-8 overflow-x-auto gap-6">
                        {[
                            { id: 'overview', label: 'Ringkasan' },
                            { id: 'notes', label: 'Catatan Saya' },
                            { id: 'achievements', label: 'Pencapaian' },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`pb-3 text-base font-medium whitespace-nowrap border-b-2 transition-colors ${
                                    activeTab === tab.id
                                        ? 'text-slate-900 border-slate-900'
                                        : 'text-slate-500 border-transparent hover:text-slate-900'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {activeTab === 'overview' && (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                            <div className="lg:col-span-8">
                                <h2 className="text-base font-medium text-slate-900 mb-4">Aktivitas Terbaru</h2>
                                <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                                    {recentActivities.map((item, idx) => (
                                        <div key={idx} className="py-4 flex items-center justify-between gap-4">
                                            <div>
                                                <p className="text-base font-medium text-slate-900">{item.title}</p>
                                                <p className="text-base text-slate-500 mt-0.5">{item.detail}</p>
                                            </div>
                                            <span className="text-base text-slate-400 shrink-0">{item.time}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="lg:col-span-4 space-y-8">
                                <div>
                                    <h2 className="text-base font-medium text-slate-900 mb-3">Statistik Bulan Ini</h2>
                                    <div className="divide-y divide-slate-200 border-t border-b border-slate-200 text-base">
                                        <div className="flex justify-between py-2.5">
                                            <span className="text-slate-600">Unggahan</span>
                                            <span className="font-medium text-slate-900">5 catatan</span>
                                        </div>
                                        <div className="flex justify-between py-2.5">
                                            <span className="text-slate-600">Unduhan</span>
                                            <span className="font-medium text-slate-900">234 kali</span>
                                        </div>
                                        <div className="flex justify-between py-2.5">
                                            <span className="text-slate-600">Rating Rata-rata</span>
                                            <span className="font-medium text-slate-900">4.7 / 5</span>
                                        </div>
                                        <div className="flex justify-between py-2.5">
                                            <span className="text-slate-600">Poin Diperoleh</span>
                                            <span className="font-medium text-emerald-700">+150</span>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h2 className="text-base font-medium text-slate-900 mb-3">Mata Pelajaran Populer</h2>
                                    <div className="divide-y divide-slate-200 border-t border-b border-slate-200 text-base">
                                        <div className="flex justify-between py-2.5">
                                            <span className="text-slate-600">Computer Science</span>
                                            <span className="font-medium text-slate-900">15 catatan</span>
                                        </div>
                                        <div className="flex justify-between py-2.5">
                                            <span className="text-slate-600">Matematika</span>
                                            <span className="font-medium text-slate-900">12 catatan</span>
                                        </div>
                                        <div className="flex justify-between py-2.5">
                                            <span className="text-slate-600">Fisika</span>
                                            <span className="font-medium text-slate-900">8 catatan</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'notes' && (
                        <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                            {uploadedNotes.map((note) => (
                                <div key={note.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                    <div>
                                        <div className="flex items-center gap-2.5 mb-1">
                                            <h3 className="text-base font-medium text-slate-900">{note.title}</h3>
                                            <Badge variant="primary" size="sm">{note.subject}</Badge>
                                        </div>
                                        <p className="text-base text-slate-500">
                                            Diunggah {new Date(note.uploadDate).toLocaleDateString('id-ID')}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-5 text-base text-slate-600 tabular-nums">
                                        <span className="inline-flex items-center gap-1.5">
                                            <DownloadIcon className="w-4 h-4" />
                                            {note.downloads}
                                        </span>
                                        <span className="inline-flex items-center gap-1.5">
                                            <StarBoldIcon className="w-4 h-4 text-amber-500" />
                                            {note.rating}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'achievements' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200">
                            {achievements.map((achievement) => (
                                <div
                                    key={achievement.id}
                                    className={`p-5 border-r border-b border-slate-200 ${
                                        achievement.earned ? 'bg-white' : 'bg-slate-50 opacity-60'
                                    }`}
                                >
                                    <div className="flex items-center justify-between mb-1.5">
                                        <h3 className="text-base font-medium text-slate-900">{achievement.title}</h3>
                                        {achievement.earned && <Badge variant="success" size="sm">Tercapai</Badge>}
                                    </div>
                                    <p className="text-base text-slate-600">{achievement.description}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
};

export default ProfilePage;
