import { CheckIcon, TrashBinTrashIcon, ArrowLeftIcon } from '@solar-icons/react/linear';
import { formatRelativeTime } from '@utils/formatters';
import { Link } from 'react-router';
import Layout from '@components/layout/Layout';
import { Button, Badge } from '@components/ui';
import { useNotifications } from '@hooks/useNotifications';
import { useAuth } from '@contexts/AuthContext';

const NotificationsPage = () => {
    const { user } = useAuth();
    const {
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        clearNotification,
        clearAllNotifications
    } = useNotifications();

    const formatTime = (timestamp) => formatRelativeTime(timestamp);

    return (
        <Layout user={user}>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 font-['Hanken_Grotesk']">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                    <div className="flex items-center gap-3">
                        <Link
                            to="/dashboard"
                            className="p-2 border border-slate-200 bg-white rounded-md hover:bg-slate-50"
                            aria-label="Kembali"
                        >
                            <ArrowLeftIcon className="h-4 w-4 text-slate-600" />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-medium text-slate-900">Notifikasi</h1>
                            <p className="text-base text-slate-500">
                                {unreadCount} belum dibaca · {notifications.length} total
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        {unreadCount > 0 && (
                            <Button variant="secondary" size="sm" onClick={markAllAsRead}>
                                Tandai Semua Dibaca
                            </Button>
                        )}
                        {notifications.length > 0 && (
                            <Button variant="ghost" size="sm" onClick={clearAllNotifications} className="text-red-600 hover:bg-red-50">
                                Hapus Semua
                            </Button>
                        )}
                    </div>
                </div>

                {notifications.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-lg p-8 text-center">
                        <h3 className="text-base font-medium text-slate-900 mb-1">
                            Belum Ada Notifikasi
                        </h3>
                        <p className="text-base text-slate-500 mb-4">
                            Aktivitas terbaru terkait catatan dan diskusi Anda akan muncul di sini.
                        </p>
                        <Link to="/notes">
                            <Button size="sm">Jelajahi Catatan</Button>
                        </Link>
                    </div>
                ) : (
                    <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200">
                        {notifications.map((notif) => (
                            <div
                                key={notif.id}
                                className={`flex items-start justify-between gap-3 p-4 ${
                                    notif.read ? 'bg-white' : 'bg-blue-50/40'
                                }`}
                            >
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <p className="text-base font-medium text-slate-900">
                                            {notif.title}
                                        </p>
                                        {!notif.read && (
                                            <Badge variant="primary" size="sm">Baru</Badge>
                                        )}
                                    </div>
                                    <p className="text-base text-slate-600">{notif.message}</p>
                                    <p className="text-base text-slate-400 mt-1">
                                        {formatTime(notif.timestamp)}
                                    </p>
                                </div>
                                <div className="flex items-center gap-1 shrink-0">
                                    {!notif.read && (
                                        <button
                                            type="button"
                                            onClick={() => markAsRead(notif.id)}
                                            className="p-1.5 text-slate-400 hover:text-blue-600 rounded-md hover:bg-slate-100"
                                            title="Tandai dibaca"
                                        >
                                            <CheckIcon className="w-4 h-4" />
                                        </button>
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => clearNotification(notif.id)}
                                        className="p-1.5 text-slate-400 hover:text-red-600 rounded-md hover:bg-slate-100"
                                        title="Hapus"
                                    >
                                        <TrashBinTrashIcon className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default NotificationsPage;
