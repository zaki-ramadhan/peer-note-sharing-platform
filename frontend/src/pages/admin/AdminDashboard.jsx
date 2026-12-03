import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { CalendarIcon, AltArrowDownIcon, ArrowRightUpIcon } from '@solar-icons/react/linear';
import { showSuccessToast, showInfoToast } from '@utils/toastUtils';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [timeRange, setTimeRange] = useState('30 Hari Terakhir');
    const [showTimeRangeDropdown, setShowTimeRangeDropdown] = useState(false);

    const timeRangeOptions = [
        '7 Hari Terakhir',
        '30 Hari Terakhir',
        '90 Hari Terakhir',
        '1 Tahun Terakhir'
    ];

    const [stats] = useState({
        totalUsers: 1250,
        totalNotes: 4830,
        totalPosts: 892,
        activeUsers: 345,
        pendingNotes: 23,
        reportedContent: 7
    });

    const [recentActivity] = useState([
        { id: 1, user: 'Sarah Johnson', timestamp: '2 menit yang lalu', details: 'Pendaftaran pengguna baru' },
        { id: 2, user: 'Mike Chen', timestamp: '5 menit yang lalu', details: 'Mengunggah "Advanced React Patterns"' },
        { id: 3, user: 'Emma Davis', timestamp: '12 menit yang lalu', details: 'Membuat postingan forum tentang JavaScript' },
        { id: 4, user: 'Anonim', timestamp: '25 menit yang lalu', details: 'Melaporkan konten tidak pantas' }
    ]);

    const statCards = [
        { title: 'Total Pengguna', value: stats.totalUsers.toLocaleString(), change: '+12%', positive: true, description: 'Akun terdaftar' },
        { title: 'Catatan Dibagikan', value: stats.totalNotes.toLocaleString(), change: '+8%', positive: true, description: 'Sumber daya edukasi' },
        { title: 'Postingan Forum', value: stats.totalPosts.toLocaleString(), change: '+15%', positive: true, description: 'Diskusi komunitas' },
        { title: 'Pengguna Aktif', value: stats.activeUsers.toLocaleString(), change: '+5%', positive: true, description: '24 jam terakhir' },
        { title: 'Menunggu Tinjauan', value: stats.pendingNotes.toLocaleString(), change: '-3%', positive: false, description: 'Menunggu persetujuan' },
        { title: 'Konten Dilaporkan', value: stats.reportedContent.toLocaleString(), change: '+2%', positive: false, description: 'Perlu perhatian' }
    ];

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (showTimeRangeDropdown && !event.target.closest('.time-range-dropdown')) {
                setShowTimeRangeDropdown(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [showTimeRangeDropdown]);

    const quickActions = [
        { title: 'Kelola Pengguna', desc: 'Tinjau akun tertunda', badge: '23 tertunda', path: '/admin/users' },
        { title: 'Tinjau Konten', desc: 'Moderasi kiriman', badge: '12 item', path: '/admin/content' },
        { title: 'Tangani Laporan', desc: 'Atasi keluhan pengguna', badge: '7 laporan', path: '/admin/content?filter=flagged' },
        { title: 'Lihat Analitik', desc: 'Statistik platform', badge: 'Diperbarui 1j lalu', path: '/admin/analytics' },
    ];

    return (
        <div className="space-y-6 font-['Hanken_Grotesk']">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h2 className="text-2xl font-medium text-white">Ringkasan Dashboard</h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <div className="relative time-range-dropdown">
                        <button
                            onClick={() => setShowTimeRangeDropdown(!showTimeRangeDropdown)}
                            className="inline-flex items-center gap-2 px-3 py-2 border border-slate-700 rounded-md text-base font-medium text-slate-200 bg-slate-900 hover:bg-slate-800"
                        >
                            <CalendarIcon className="h-4 w-4 text-slate-400" />
                            <span>{timeRange}</span>
                            <AltArrowDownIcon className="h-4 w-4 text-slate-400" />
                        </button>

                        {showTimeRangeDropdown && (
                            <div className="absolute right-0 mt-1.5 w-48 bg-slate-900 border border-slate-700 rounded-md z-50 py-1">
                                {timeRangeOptions.map((option) => (
                                    <button
                                        key={option}
                                        onClick={() => {
                                            setTimeRange(option);
                                            setShowTimeRangeDropdown(false);
                                            showInfoToast(`Filter waktu: ${option}`);
                                        }}
                                        className={`w-full text-left px-3 py-2 text-base hover:bg-slate-800 ${
                                            timeRange === option ? 'text-blue-400 font-medium' : 'text-slate-300'
                                        }`}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <button
                        onClick={() => showSuccessToast('Laporan sedang dipersiapkan.')}
                        className="px-3 py-2 bg-blue-600 text-white rounded-md text-base font-medium hover:bg-blue-700"
                    >
                        Ekspor Laporan
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 bg-slate-900 border border-slate-800 rounded-lg divide-y sm:divide-y-0 sm:divide-x divide-slate-800">
                {statCards.map((card, index) => (
                    <div key={index} className="p-4 border-b border-slate-800 last:border-b-0">
                        <div className="flex items-center justify-between mb-1">
                            <span className="text-base font-medium text-slate-400">{card.title}</span>
                            <span className={`text-base font-medium ${card.positive ? 'text-emerald-400' : 'text-red-400'}`}>
                                {card.change}
                            </span>
                        </div>
                        <p className="text-2xl font-medium text-white">{card.value}</p>
                        <p className="text-base text-slate-500 mt-1">{card.description}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-slate-900 rounded-lg border border-slate-800">
                    <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                        <h3 className="text-base font-medium text-white">Aktivitas Terbaru</h3>
                        <button
                            onClick={() => navigate('/admin/notifications')}
                            className="text-base text-blue-400 hover:underline font-medium"
                        >
                            Lihat semua
                        </button>
                    </div>
                    <div className="divide-y divide-slate-800">
                        {recentActivity.map((activity) => (
                            <div key={activity.id} className="px-4 py-3 flex items-center justify-between gap-3">
                                <div className="min-w-0">
                                    <p className="text-base text-slate-200 truncate">
                                        <span className="font-medium text-blue-400">{activity.user}</span> {activity.details}
                                    </p>
                                    <p className="text-base text-slate-500 mt-0.5">{activity.timestamp}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-slate-900 rounded-lg border border-slate-800">
                    <div className="px-4 py-3 border-b border-slate-800">
                        <h3 className="text-base font-medium text-white">Aksi Cepat</h3>
                    </div>
                    <div className="divide-y divide-slate-800">
                        {quickActions.map((action) => (
                            <button
                                key={action.title}
                                onClick={() => navigate(action.path)}
                                className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-slate-800/60 transition-colors"
                            >
                                <div>
                                    <p className="text-base font-medium text-white">{action.title}</p>
                                    <p className="text-base text-slate-400">{action.desc}</p>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                    <span className="text-base text-slate-300 bg-slate-800 px-2 py-0.5 rounded">
                                        {action.badge}
                                    </span>
                                    <ArrowRightUpIcon className="w-4 h-4 text-slate-400" />
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-slate-900 rounded-lg border border-slate-800">
                <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                    <h3 className="text-base font-medium text-white">Status Sistem</h3>
                    <button
                        onClick={() => showInfoToast('Fitur halaman status akan segera tersedia')}
                        className="text-base text-blue-400 hover:underline font-medium"
                    >
                        Detail status
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-800">
                    <div className="p-4">
                        <p className="text-base font-medium text-white">Database</p>
                        <p className="text-base text-emerald-400 mt-0.5">Operasional · 45ms</p>
                    </div>
                    <div className="p-4">
                        <p className="text-base font-medium text-white">Penyimpanan File</p>
                        <p className="text-base text-emerald-400 mt-0.5">Operasional · 99.9% uptime</p>
                    </div>
                    <div className="p-4">
                        <p className="text-base font-medium text-white">Layanan Email</p>
                        <p className="text-base text-amber-400 mt-0.5">Kinerja Menurun · Sedang diperiksa</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
