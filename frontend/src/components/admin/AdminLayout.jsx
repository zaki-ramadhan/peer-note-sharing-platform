import { useState, useEffect, useCallback } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router';
import { useAuth } from '@contexts/AuthContext';
import {
    Home2Icon,
    UsersGroupRoundedIcon,
    DocumentTextIcon,
    Chart2Icon,
    SettingsIcon,
    HamburgerMenuIcon,
    CloseIcon,
    Logout2Icon,
    BellIcon,
    MagnifierIcon,
    AltArrowDownIcon,
    DangerTriangleIcon
} from '@solar-icons/react/linear';
import { showInfoToast } from '@utils/toastUtils';
import AdminSearchDropdown from './AdminSearchDropdown';
import AdminNotificationDropdown from './AdminNotificationDropdown';

const AdminLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const [showUserDropdown, setShowUserDropdown] = useState(false);
    const [showSearchDropdown, setShowSearchDropdown] = useState(false);
    const [showNotificationDropdown, setShowNotificationDropdown] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [unreadNotifications, setUnreadNotifications] = useState(3);
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleUnreadCountChange = useCallback((count) => {
        setUnreadNotifications(count);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (showSearchDropdown && !event.target.closest('.search-container')) {
                setShowSearchDropdown(false);
            }
            if (showNotificationDropdown && !event.target.closest('.notification-container')) {
                setShowNotificationDropdown(false);
            }
            if (showUserDropdown && !event.target.closest('.user-dropdown-container')) {
                setShowUserDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [showSearchDropdown, showNotificationDropdown, showUserDropdown]);

    if (!user || user.role !== 'admin') {
        navigate('/login');
        return null;
    }

    const navigation = [
        { name: 'Dashboard', href: '/admin', icon: Home2Icon },
        { name: 'Pengguna', href: '/admin/users', icon: UsersGroupRoundedIcon },
        { name: 'Konten', href: '/admin/content', icon: DocumentTextIcon },
        { name: 'Laporan', href: '/admin/reports', icon: DangerTriangleIcon },
        { name: 'Analitik', href: '/admin/analytics', icon: Chart2Icon },
        { name: 'Notifikasi', href: '/admin/notifications', icon: BellIcon },
        { name: 'Pengaturan', href: '/admin/settings', icon: SettingsIcon },
    ];

    const handleLogout = async () => {
        const result = await logout();
        if (result.success) {
            showInfoToast('Berhasil keluar');
            navigate('/');
        }
        setShowLogoutModal(false);
    };

    return (
        <div className="h-screen flex bg-slate-900 font-['Hanken_Grotesk']">
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-slate-950/60 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 border-r border-slate-800 flex flex-col transition-transform duration-200 lg:translate-x-0 lg:static ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="flex items-center justify-between h-16 px-4 border-b border-slate-800">
                    <div className="flex items-center gap-2.5">
                        <img
                            src="/light peernote logo.svg"
                            alt="PeerNote"
                            className="h-6 w-auto"
                        />
                        <span className="text-base font-medium text-white">Panel Admin</span>
                    </div>
                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="lg:hidden p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800"
                    >
                        <CloseIcon className="h-5 w-5" />
                    </button>
                </div>

                <nav className="flex-1 overflow-y-auto p-3 space-y-1">
                    {navigation.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.href}
                            end={item.href === '/admin'}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-3 py-2 text-base font-medium rounded-md transition-colors ${
                                    isActive
                                        ? 'bg-blue-600 text-white'
                                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                                }`
                            }
                            onClick={() => setSidebarOpen(false)}
                        >
                            <item.icon className="h-4 w-4 shrink-0" />
                            <span>{item.name}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="p-3 border-t border-slate-800 space-y-2">
                    <div className="flex items-center gap-2.5 px-2 py-1.5">
                        <img
                            className="h-8 w-8 rounded-full object-cover"
                            src={user.avatar}
                            alt={user.name}
                        />
                        <div className="min-w-0 flex-1">
                            <p className="text-base font-medium text-white truncate">{user.name}</p>
                            <p className="text-base text-slate-400 capitalize">{user.role}</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setShowLogoutModal(true)}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-base text-slate-300 hover:bg-slate-800 hover:text-white rounded-md transition-colors"
                    >
                        <Logout2Icon className="h-4 w-4" />
                        Keluar
                    </button>
                </div>
            </aside>

            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="bg-slate-900 border-b border-slate-800 h-16 shrink-0 z-30">
                    <div className="px-4 sm:px-6 h-full flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setSidebarOpen(true)}
                                className="lg:hidden p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800"
                                aria-label="Menu"
                            >
                                <HamburgerMenuIcon className="h-5 w-5" />
                            </button>
                            <h1 className="text-base sm:text-lg font-medium text-white">
                                Dashboard Admin
                            </h1>
                        </div>

                        <div className="flex items-center gap-2 sm:gap-3">
                            <div className="hidden md:block relative search-container">
                                <MagnifierIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                <input
                                    type="text"
                                    placeholder="Cari panel admin..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onFocus={() => setShowSearchDropdown(true)}
                                    onBlur={() => setTimeout(() => setShowSearchDropdown(false), 200)}
                                    className="pl-9 pr-3 py-1.5 border border-slate-700 rounded-md w-60 text-base bg-slate-800 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
                                />
                                <AdminSearchDropdown
                                    isOpen={showSearchDropdown}
                                    searchQuery={searchQuery}
                                    onClose={() => {
                                        setShowSearchDropdown(false);
                                        setSearchQuery('');
                                    }}
                                />
                            </div>

                            <div className="relative notification-container">
                                <button
                                    onClick={() => setShowNotificationDropdown(!showNotificationDropdown)}
                                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md relative"
                                    aria-label="Notifikasi"
                                >
                                    <BellIcon className="h-5 w-5" />
                                    {unreadNotifications > 0 && (
                                        <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-medium text-white">
                                            {unreadNotifications > 9 ? '9+' : unreadNotifications}
                                        </span>
                                    )}
                                </button>
                                <AdminNotificationDropdown
                                    isOpen={showNotificationDropdown}
                                    onClose={() => setShowNotificationDropdown(false)}
                                    onUnreadCountChange={handleUnreadCountChange}
                                />
                            </div>

                            <div className="relative user-dropdown-container">
                                <button
                                    onClick={() => setShowUserDropdown(!showUserDropdown)}
                                    className="flex items-center gap-2 p-1.5 rounded-md hover:bg-slate-800"
                                >
                                    <img
                                        className="h-7 w-7 rounded-full object-cover"
                                        src={user.avatar}
                                        alt={user.name}
                                    />
                                    <span className="hidden sm:block text-base font-medium text-white">
                                        {user.name}
                                    </span>
                                    <AltArrowDownIcon className="h-4 w-4 text-slate-400" />
                                </button>
                                {showUserDropdown && (
                                    <div className="absolute right-0 mt-1.5 w-48 bg-slate-800 rounded-lg border border-slate-700 py-1 z-50">
                                        <div className="px-3 py-2 border-b border-slate-700">
                                            <p className="text-base font-medium text-white truncate">{user.name}</p>
                                            <p className="text-base text-slate-400 truncate">{user.email}</p>
                                        </div>
                                        <button
                                            onClick={() => {
                                                setShowUserDropdown(false);
                                                setShowLogoutModal(true);
                                            }}
                                            className="w-full text-left px-3 py-2 text-base text-red-400 hover:bg-slate-700"
                                        >
                                            Keluar
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto bg-slate-950">
                    <div className="py-6">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                            <Outlet />
                        </div>
                    </div>
                </main>
            </div>

            {showLogoutModal && (
                <div className="fixed inset-0 bg-slate-950/70 flex items-center justify-center z-50 p-4">
                    <div className="bg-slate-800 rounded-lg border border-slate-700 max-w-sm w-full p-5">
                        <h3 className="text-base font-medium text-white mb-2">
                            Konfirmasi Keluar
                        </h3>
                        <p className="text-base text-slate-300 mb-5">
                            Apakah Anda yakin ingin keluar dari panel admin?
                        </p>
                        <div className="flex justify-end gap-2">
                            <button
                                onClick={() => setShowLogoutModal(false)}
                                className="px-3 py-2 text-base text-slate-300 bg-slate-700 rounded-md hover:bg-slate-600"
                            >
                                Batal
                            </button>
                            <button
                                onClick={handleLogout}
                                className="px-3 py-2 text-base bg-red-600 text-white rounded-md hover:bg-red-700"
                            >
                                Ya, Keluar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminLayout;
