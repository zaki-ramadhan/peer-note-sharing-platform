import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import {
    MagnifierIcon,
    BellIcon,
    HamburgerMenuIcon,
    CloseIcon,
    AltArrowDownIcon
} from '@solar-icons/react/linear';
import { Button, Avatar, ConfirmationModal, SearchDropdown, NotificationDropdown, BrandLogo } from '@ui';
import { useAuth } from '@contexts/AuthContext';
import { useNotifications } from '@hooks/useNotifications';

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isNotificationOpen, setIsNotificationOpen] = useState(false);
    const location = useLocation();
    const { user, logout, loading: authLoading } = useAuth();
    const { unreadCount } = useNotifications();

    const navigationItems = [
        { name: 'Dasbor', href: '/dashboard' },
        { name: 'Jelajahi Catatan', href: '/notes' },
        { name: 'Upload', href: '/upload' },
        { name: 'Forum', href: '/forum' },
        { name: 'Papan Peringkat', href: '/leaderboard' }
    ];

    const isActive = (path) => location.pathname === path;

    const handleLogout = async () => {
        const result = await logout();
        if (result.success) {
            setShowLogoutModal(false);
            setIsProfileMenuOpen(false);
        }
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (isProfileMenuOpen && !event.target.closest('.profile-menu-container')) {
                setIsProfileMenuOpen(false);
            }
            if (isSearchOpen && !event.target.closest('.search-container')) {
                setIsSearchOpen(false);
            }
            if (isNotificationOpen && !event.target.closest('.notification-container')) {
                setIsNotificationOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isProfileMenuOpen, isSearchOpen, isNotificationOpen]);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200 font-['Hanken_Grotesk']">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <BrandLogo iconVariant="blue" textClassName="text-lg font-medium" />

                        <div className="hidden lg:ml-8 lg:flex lg:items-center lg:gap-1">
                            {navigationItems.map((item) => (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    className={`px-3 py-2 text-base font-medium rounded-md transition-colors text-nowrap ${isActive(item.href)
                                        ? 'text-blue-600 bg-blue-50'
                                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                                        }`}
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
                        <div className="hidden md:block relative search-container">
                            <div className="relative">
                                <MagnifierIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                <input
                                    type="text"
                                    placeholder="Cari catatan..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onFocus={() => setIsSearchOpen(true)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && searchQuery.trim()) {
                                            window.location.href = `/notes?search=${encodeURIComponent(searchQuery)}`;
                                        }
                                    }}
                                    className="pl-9 pr-3 py-1.5 w-44 lg:w-52 bg-slate-50 border border-slate-200 rounded-md text-base text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white"
                                />
                            </div>
                            <SearchDropdown
                                isOpen={isSearchOpen}
                                searchQuery={searchQuery}
                                onClose={() => {
                                    setIsSearchOpen(false);
                                    setSearchQuery('');
                                }}
                            />
                        </div>

                        <div className="relative notification-container">
                            <button
                                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                                className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
                                aria-label="Notifikasi"
                            >
                                <BellIcon className="h-5 w-5" />
                                {unreadCount > 0 && (
                                    <span className="absolute top-0.5 right-0.5 min-w-4 h-4 px-1 bg-red-600 text-white text-[10px] rounded-full flex items-center justify-center font-medium">
                                        {unreadCount > 9 ? '9+' : unreadCount}
                                    </span>
                                )}
                            </button>
                            <NotificationDropdown
                                isOpen={isNotificationOpen}
                                onClose={() => setIsNotificationOpen(false)}
                            />
                        </div>

                        {user ? (
                            <div className="relative profile-menu-container">
                                <button
                                    onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                                    className="flex items-center gap-2 p-1.5 rounded-md hover:bg-slate-100 transition-colors"
                                >
                                    <div className="hidden sm:block text-right">
                                        <p className="text-base font-medium text-slate-900 truncate max-w-28">{user.name}</p>
                                        <p className="text-base text-slate-500">{user.points || 0} poin</p>
                                    </div>
                                    <Avatar
                                        src={user.avatar}
                                        alt={user.name}
                                        size="sm"
                                        initials={user.name?.split(' ').map(n => n[0]).join('')}
                                    />
                                    <AltArrowDownIcon className={`h-4 w-4 text-slate-500 hidden lg:block transition-transform ${isProfileMenuOpen ? 'rotate-180' : ''}`} />
                                </button>

                                {isProfileMenuOpen && (
                                    <div className="absolute right-0 mt-1.5 w-52 bg-white rounded-lg border border-slate-200 py-1 z-[100]">
                                        <div className="px-3 py-2 border-b border-slate-200">
                                            <p className="text-base font-medium text-slate-900 truncate">{user.name}</p>
                                            <p className="text-base text-slate-500 truncate">{user.email}</p>
                                        </div>
                                        <Link
                                            to="/profile"
                                            className="block px-3 py-2 text-base text-slate-700 hover:bg-slate-50"
                                            onClick={() => setIsProfileMenuOpen(false)}
                                        >
                                            Profil
                                        </Link>
                                        <Link
                                            to="/settings"
                                            className="block px-3 py-2 text-base text-slate-700 hover:bg-slate-50"
                                            onClick={() => setIsProfileMenuOpen(false)}
                                        >
                                            Pengaturan
                                        </Link>
                                        <Link
                                            to="/favorites"
                                            className="block px-3 py-2 text-base text-slate-700 hover:bg-slate-50"
                                            onClick={() => setIsProfileMenuOpen(false)}
                                        >
                                            Favorit Saya
                                        </Link>
                                        {user?.role === 'admin' && (
                                            <Link
                                                to="/admin"
                                                className="block px-3 py-2 text-base text-blue-600 hover:bg-blue-50 font-medium"
                                                onClick={() => setIsProfileMenuOpen(false)}
                                            >
                                                Panel Admin
                                            </Link>
                                        )}
                                        <div className="border-t border-slate-200 my-1" />
                                        <button
                                            onClick={() => {
                                                setIsProfileMenuOpen(false);
                                                setShowLogoutModal(true);
                                            }}
                                            className="w-full text-left px-3 py-2 text-base text-red-600 hover:bg-red-50"
                                        >
                                            Keluar
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Link to="/login">
                                    <Button variant="ghost" size="sm">Masuk</Button>
                                </Link>
                                <Link to="/register">
                                    <Button size="sm">Daftar</Button>
                                </Link>
                            </div>
                        )}

                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="lg:hidden p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md"
                            aria-label="Menu"
                        >
                            {isMobileMenuOpen ? <CloseIcon className="h-5 w-5" /> : <HamburgerMenuIcon className="h-5 w-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {isMobileMenuOpen && (
                <div className="lg:hidden border-t border-slate-200 bg-white">
                    <div className="px-4 py-3 space-y-1">
                        <div className="mb-3 md:hidden search-container relative">
                            <div className="relative">
                                <MagnifierIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                <input
                                    type="text"
                                    placeholder="Cari catatan..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onFocus={() => setIsSearchOpen(true)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && searchQuery.trim()) {
                                            window.location.href = `/notes?search=${encodeURIComponent(searchQuery)}`;
                                        }
                                    }}
                                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-base focus:outline-none focus:border-blue-600"
                                />
                            </div>
                            <SearchDropdown
                                isOpen={isSearchOpen}
                                searchQuery={searchQuery}
                                onClose={() => {
                                    setIsSearchOpen(false);
                                    setSearchQuery('');
                                }}
                            />
                        </div>

                        {navigationItems.map((item) => (
                            <Link
                                key={item.name}
                                to={item.href}
                                className={`block px-3 py-2 text-base font-medium rounded-md ${isActive(item.href)
                                    ? 'text-blue-600 bg-blue-50'
                                    : 'text-slate-700 hover:bg-slate-50'
                                    }`}
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>
                </div>
            )}

            <ConfirmationModal
                isOpen={showLogoutModal}
                onClose={() => setShowLogoutModal(false)}
                onConfirm={handleLogout}
                title="Konfirmasi Logout"
                message="Apakah Anda yakin ingin keluar dari akun Anda?"
                type="warning"
                confirmText="Ya, Logout"
                cancelText="Batal"
                loading={authLoading}
            />
        </nav>
    );
};

export default Navbar;
