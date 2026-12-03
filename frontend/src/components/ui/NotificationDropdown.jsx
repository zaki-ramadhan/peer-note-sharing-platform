import { Link } from 'react-router';
import {
    CloseIcon,
    CheckIcon,
    CheckReadIcon,
    TrashBinTrashIcon,
    BellIcon,
    HeartIcon,
    StarIcon,
    ChatRoundIcon
} from '@solar-icons/react/linear';
import { useNotifications } from '@hooks/useNotifications';
import { formatRelativeTime } from '@utils/formatters';

const NotificationDropdown = ({ isOpen, onClose }) => {
    const {
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        clearNotification,
        clearAllNotifications
    } = useNotifications();

    if (!isOpen) return null;

    const handleMarkAsRead = (e, notificationId) => {
        e.stopPropagation();
        markAsRead(notificationId);
    };

    const handleClearNotification = (e, notificationId) => {
        e.stopPropagation();
        clearNotification(notificationId);
    };

    const formatTime = (timestamp) => formatRelativeTime(timestamp);

    const getNotificationIcon = (type) => {
        switch (type) {
            case 'favorite':
                return <HeartIcon className="h-4 w-4 text-red-500" />;
            case 'rating':
                return <StarIcon className="h-4 w-4 text-amber-500" />;
            case 'comment':
                return <ChatRoundIcon className="h-4 w-4 text-blue-600" />;
            default:
                return <BellIcon className="h-4 w-4 text-slate-500" />;
        }
    };

    return (
        <div className="absolute top-full right-0 mt-2 w-80 sm:w-96 bg-white rounded-lg border border-slate-200 max-h-96 z-50 font-['Hanken_Grotesk']">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">
                <div>
                    <h3 className="text-base font-medium text-slate-900">Notifikasi</h3>
                    {unreadCount > 0 && (
                        <p className="text-base text-slate-500">{unreadCount} belum dibaca</p>
                    )}
                </div>
                <div className="flex items-center gap-2">
                    {unreadCount > 0 && (
                        <button
                            onClick={markAllAsRead}
                            className="text-blue-600 hover:text-blue-700 p-1"
                            title="Tandai semua telah dibaca"
                        >
                            <CheckReadIcon className="h-4 w-4" />
                        </button>
                    )}
                    {notifications.length > 0 && (
                        <button
                            onClick={clearAllNotifications}
                            className="text-slate-400 hover:text-red-600 p-1"
                            title="Hapus semua notifikasi"
                        >
                            <TrashBinTrashIcon className="h-4 w-4" />
                        </button>
                    )}
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-600 p-1"
                        title="Tutup"
                    >
                        <CloseIcon className="h-4 w-4" />
                    </button>
                </div>
            </div>

            <div className="max-h-72 overflow-y-auto">
                {notifications.length === 0 ? (
                    <div className="p-6 text-center">
                        <p className="text-base font-medium text-slate-900 mb-1">Tidak ada notifikasi</p>
                        <p className="text-base text-slate-500">Belum ada notifikasi baru.</p>
                    </div>
                ) : (
                    <div className="divide-y divide-slate-100">
                        {notifications.map((notification) => (
                            <div
                                key={notification.id}
                                className={`flex items-start gap-3 px-4 py-3 hover:bg-slate-50 border-l-2 ${
                                    notification.read ? 'border-transparent' : 'border-blue-600 bg-blue-50/30'
                                }`}
                            >
                                <div className="shrink-0 p-1.5 bg-slate-100 rounded-md">
                                    {getNotificationIcon(notification.type)}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="min-w-0">
                                            <p className={`text-base ${notification.read ? 'text-slate-600' : 'text-slate-900 font-medium'}`}>
                                                {notification.title}
                                            </p>
                                            <p className="text-base text-slate-500 mt-0.5">{notification.message}</p>
                                            <p className="text-base text-slate-400 mt-0.5">{formatTime(notification.timestamp)}</p>
                                        </div>
                                        <div className="flex items-center gap-1 shrink-0">
                                            {!notification.read && (
                                                <button
                                                    onClick={(e) => handleMarkAsRead(e, notification.id)}
                                                    className="text-blue-600 hover:text-blue-700 p-1"
                                                    title="Tandai dibaca"
                                                >
                                                    <CheckIcon className="h-3.5 w-3.5" />
                                                </button>
                                            )}
                                            <button
                                                onClick={(e) => handleClearNotification(e, notification.id)}
                                                className="text-slate-400 hover:text-red-600 p-1"
                                                title="Hapus notifikasi"
                                            >
                                                <CloseIcon className="h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {notifications.length > 0 && (
                <div className="border-t border-slate-200 p-2.5 text-center">
                    <Link
                        to="/notifications"
                        className="text-blue-600 hover:text-blue-700 text-base font-medium"
                        onClick={onClose}
                    >
                        Lihat semua notifikasi
                    </Link>
                </div>
            )}
        </div>
    );
};

export default NotificationDropdown;
