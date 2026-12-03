import { useState } from 'react';
import Layout from '@components/layout/Layout';
import { Button, Input, ConfirmationModal } from '@components/ui';
import { useAuth } from '@contexts/AuthContext';
import { showSuccessToast } from '@utils/toastUtils';

const SettingsPage = () => {
    const { user, updateUser } = useAuth();
    const [activeTab, setActiveTab] = useState('profile');

    const [profileData, setProfileData] = useState({
        name: user?.name || 'John Doe',
        email: user?.email || 'john.doe@example.com',
        phone: user?.phone || '+62 812 3456 7890',
        location: user?.location || 'Jakarta, Indonesia',
        bio: user?.bio || '',
        website: user?.website || ''
    });

    const [privacySettings, setPrivacySettings] = useState({
        profileVisibility: 'public',
        showEmail: false,
        showPhone: false,
        showLocation: true,
        allowMessages: true,
        showActivity: true
    });

    const [notificationSettings, setNotificationSettings] = useState({
        emailNotifications: true,
        pushNotifications: true,
        newDownloads: true,
        newComments: true,
        newFollowers: true,
        systemUpdates: true,
        weeklyDigest: false
    });

    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [show2FAModal, setShow2FAModal] = useState(false);
    const [showRevokeModal, setShowRevokeModal] = useState(false);
    const [showExportModal, setShowExportModal] = useState(false);
    const [showDeactivateModal, setShowDeactivateModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [modalLoading, setModalLoading] = useState(false);

    const handleProfileSubmit = (e) => {
        e.preventDefault();
        if (updateUser) updateUser(profileData);
        showSuccessToast('Profil berhasil diperbarui.');
    };

    const handlePasswordSubmit = (e) => {
        e.preventDefault();
        setShowPasswordModal(true);
    };

    const runSimulatedAction = (closeModal, message, delay = 1000) => {
        setModalLoading(true);
        setTimeout(() => {
            setModalLoading(false);
            closeModal(false);
            showSuccessToast(message);
        }, delay);
    };

    const tabs = [
        { id: 'profile', label: 'Profil' },
        { id: 'security', label: 'Keamanan' },
        { id: 'notifications', label: 'Notifikasi' },
        { id: 'privacy', label: 'Privasi' },
        { id: 'account', label: 'Akun' }
    ];

    return (
        <Layout>
            <div className="bg-white min-h-[calc(100vh-4rem)] font-['Hanken_Grotesk'] text-base">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
                    <div className="pb-6 border-b border-slate-200 mb-8">
                        <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-slate-900">
                            Pengaturan Akun
                        </h1>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                        <aside className="lg:col-span-3">
                            <nav className="flex lg:flex-col gap-1 overflow-x-auto pb-2 lg:pb-0">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`px-3.5 py-2 text-left text-base font-medium rounded-sm whitespace-nowrap transition-colors ${
                                            activeTab === tab.id
                                                ? 'bg-slate-900 text-white'
                                                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                                        }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </nav>
                        </aside>

                        <div className="lg:col-span-9 min-w-0">
                            {activeTab === 'profile' && (
                                <div>
                                    <h2 className="text-lg font-medium text-slate-900 mb-5">Informasi Profil</h2>
                                    <form onSubmit={handleProfileSubmit} className="space-y-5 max-w-2xl">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <Input
                                                label="Nama Lengkap"
                                                value={profileData.name}
                                                onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                                                className="rounded-sm"
                                            />
                                            <Input
                                                label="Alamat Email"
                                                type="email"
                                                value={profileData.email}
                                                onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                                                className="rounded-sm"
                                            />
                                            <Input
                                                label="Nomor Telepon"
                                                type="tel"
                                                value={profileData.phone}
                                                onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                                                className="rounded-sm"
                                            />
                                            <Input
                                                label="Lokasi"
                                                value={profileData.location}
                                                onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                                                className="rounded-sm"
                                            />
                                            <div className="md:col-span-2">
                                                <Input
                                                    label="Situs Web"
                                                    type="url"
                                                    value={profileData.website}
                                                    onChange={(e) => setProfileData({ ...profileData, website: e.target.value })}
                                                    className="rounded-sm"
                                                />
                                            </div>
                                            <div className="md:col-span-2">
                                                <label className="block text-base font-medium text-slate-700 mb-1.5">Bio</label>
                                                <textarea
                                                    rows={3}
                                                    value={profileData.bio}
                                                    onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                                                    className="w-full px-3 py-2 text-base border border-slate-300 rounded-sm focus:outline-none focus:border-slate-900"
                                                    placeholder="Ceritakan tentang diri Anda..."
                                                />
                                            </div>
                                        </div>
                                        <div className="pt-4 border-t border-slate-200">
                                            <Button type="submit" className="bg-slate-900 hover:bg-slate-800 rounded-sm">
                                                Simpan Perubahan
                                            </Button>
                                        </div>
                                    </form>
                                </div>
                            )}

                            {activeTab === 'security' && (
                                <div className="space-y-8 max-w-2xl">
                                    <div>
                                        <h2 className="text-lg font-medium text-slate-900 mb-4">Ubah Kata Sandi</h2>
                                        <form onSubmit={handlePasswordSubmit} className="space-y-4 max-w-md">
                                            <Input label="Kata Sandi Saat Ini" type="password" className="rounded-sm" required />
                                            <Input label="Kata Sandi Baru" type="password" className="rounded-sm" required />
                                            <Input label="Konfirmasi Kata Sandi Baru" type="password" className="rounded-sm" required />
                                            <Button type="submit" className="bg-slate-900 hover:bg-slate-800 rounded-sm">
                                                Perbarui Kata Sandi
                                            </Button>
                                        </form>
                                    </div>

                                    <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                        <div>
                                            <h3 className="text-base font-medium text-slate-900">Autentikasi Dua Faktor</h3>
                                            <p className="text-base text-slate-500">Amankan akun dengan verifikasi SMS</p>
                                        </div>
                                        <Button variant="secondary" size="sm" className="rounded-sm" onClick={() => setShow2FAModal(true)}>
                                            Aktifkan
                                        </Button>
                                    </div>

                                    <div className="pt-6 border-t border-slate-200">
                                        <h3 className="text-base font-medium text-slate-900 mb-3">Sesi Aktif</h3>
                                        <div className="border-t border-b border-slate-200 divide-y divide-slate-200">
                                            <div className="flex items-center justify-between py-3.5">
                                                <div>
                                                    <p className="text-base font-medium text-slate-900">Sesi Saat Ini</p>
                                                    <p className="text-base text-slate-500">Chrome on Windows · Jakarta</p>
                                                </div>
                                                <span className="text-base font-medium text-emerald-600">Aktif</span>
                                            </div>
                                            <div className="flex items-center justify-between py-3.5">
                                                <div>
                                                    <p className="text-base font-medium text-slate-900">Aplikasi Mobile</p>
                                                    <p className="text-base text-slate-500">Android · 2 jam lalu</p>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => setShowRevokeModal(true)}
                                                    className="text-base font-medium text-red-600 hover:underline"
                                                >
                                                    Cabut
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'notifications' && (
                                <div className="space-y-6 max-w-2xl">
                                    <h2 className="text-lg font-medium text-slate-900">Preferensi Notifikasi</h2>
                                    <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                                        {[
                                            { key: 'emailNotifications', label: 'Notifikasi Email', desc: 'Terima notifikasi melalui email' },
                                            { key: 'pushNotifications', label: 'Notifikasi Push', desc: 'Terima notifikasi di browser' },
                                            { key: 'newDownloads', label: 'Unduhan Baru', desc: 'Ketika seseorang mengunduh catatan Anda' },
                                            { key: 'newComments', label: 'Komentar Baru', desc: 'Ketika ada komentar pada konten Anda' },
                                            { key: 'systemUpdates', label: 'Update Sistem', desc: 'Pengumuman penting platform' },
                                            { key: 'weeklyDigest', label: 'Ringkasan Mingguan', desc: 'Ringkasan aktivitas mingguan' }
                                        ].map((item) => (
                                            <label key={item.key} className="flex items-center justify-between py-3.5 cursor-pointer gap-4">
                                                <div>
                                                    <p className="text-base font-medium text-slate-900">{item.label}</p>
                                                    <p className="text-base text-slate-500">{item.desc}</p>
                                                </div>
                                                <input
                                                    type="checkbox"
                                                    checked={notificationSettings[item.key]}
                                                    onChange={(e) => setNotificationSettings({ ...notificationSettings, [item.key]: e.target.checked })}
                                                    className="w-4 h-4 text-slate-900 border-slate-300 rounded-sm"
                                                />
                                            </label>
                                        ))}
                                    </div>
                                    <div>
                                        <Button
                                            className="bg-slate-900 hover:bg-slate-800 rounded-sm"
                                            onClick={() => showSuccessToast('Preferensi notifikasi disimpan.')}
                                        >
                                            Simpan Preferensi
                                        </Button>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'privacy' && (
                                <div className="space-y-6 max-w-2xl">
                                    <h2 className="text-lg font-medium text-slate-900">Pengaturan Privasi</h2>
                                    <div className="space-y-3">
                                        <p className="text-base font-medium text-slate-700">Visibilitas Profil</p>
                                        {[
                                            { value: 'public', label: 'Publik', desc: 'Siapa saja dapat melihat profil Anda' },
                                            { value: 'students', label: 'Hanya Mahasiswa', desc: 'Hanya pengguna terdaftar' },
                                            { value: 'private', label: 'Privat', desc: 'Hanya Anda yang dapat melihat' }
                                        ].map((opt) => (
                                            <label key={opt.value} className="flex items-center gap-3 py-1.5 cursor-pointer">
                                                <input
                                                    type="radio"
                                                    name="profileVisibility"
                                                    value={opt.value}
                                                    checked={privacySettings.profileVisibility === opt.value}
                                                    onChange={(e) => setPrivacySettings({ ...privacySettings, profileVisibility: e.target.value })}
                                                    className="w-4 h-4 text-slate-900 border-slate-300"
                                                />
                                                <div>
                                                    <p className="text-base font-medium text-slate-900">{opt.label}</p>
                                                    <p className="text-base text-slate-500">{opt.desc}</p>
                                                </div>
                                            </label>
                                        ))}
                                    </div>

                                    <div className="pt-4 border-t border-slate-200 divide-y divide-slate-200">
                                        {[
                                            { key: 'showEmail', label: 'Tampilkan Alamat Email' },
                                            { key: 'showPhone', label: 'Tampilkan Nomor Telepon' },
                                            { key: 'showLocation', label: 'Tampilkan Lokasi' },
                                            { key: 'allowMessages', label: 'Izinkan Pesan Langsung' },
                                            { key: 'showActivity', label: 'Tampilkan Status Aktivitas' }
                                        ].map((item) => (
                                            <label key={item.key} className="flex items-center justify-between py-3 cursor-pointer">
                                                <span className="text-base text-slate-800">{item.label}</span>
                                                <input
                                                    type="checkbox"
                                                    checked={privacySettings[item.key]}
                                                    onChange={(e) => setPrivacySettings({ ...privacySettings, [item.key]: e.target.checked })}
                                                    className="w-4 h-4 text-slate-900 border-slate-300 rounded-sm"
                                                />
                                            </label>
                                        ))}
                                    </div>

                                    <div className="pt-4 border-t border-slate-200">
                                        <Button
                                            className="bg-slate-900 hover:bg-slate-800 rounded-sm"
                                            onClick={() => showSuccessToast('Pengaturan privasi disimpan.')}
                                        >
                                            Simpan Pengaturan Privasi
                                        </Button>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'account' && (
                                <div className="max-w-2xl divide-y divide-slate-200 border-t border-b border-slate-200">
                                    <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                        <div>
                                            <h3 className="text-base font-medium text-slate-900">Ekspor Data</h3>
                                            <p className="text-base text-slate-500 mt-0.5">Unduh salinan data akun dan catatan Anda.</p>
                                        </div>
                                        <Button variant="secondary" size="sm" className="rounded-sm" onClick={() => setShowExportModal(true)}>
                                            Minta Ekspor Data
                                        </Button>
                                    </div>

                                    <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                        <div>
                                            <h3 className="text-base font-medium text-slate-900">Nonaktifkan Akun</h3>
                                            <p className="text-base text-slate-500 mt-0.5">Nonaktifkan sementara; dapat diaktifkan kembali kapan saja.</p>
                                        </div>
                                        <Button variant="warning" size="sm" className="rounded-sm" onClick={() => setShowDeactivateModal(true)}>
                                            Nonaktifkan Akun
                                        </Button>
                                    </div>

                                    <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                        <div>
                                            <h3 className="text-base font-medium text-red-700">Hapus Akun Permanen</h3>
                                            <p className="text-base text-slate-500 mt-0.5">Semua data akan dihapus permanen dan tidak dapat dikembalikan.</p>
                                        </div>
                                        <Button variant="danger" size="sm" className="rounded-sm" onClick={() => setShowDeleteModal(true)}>
                                            Hapus Akun
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <ConfirmationModal
                isOpen={showPasswordModal}
                onClose={() => setShowPasswordModal(false)}
                onConfirm={() => runSimulatedAction(setShowPasswordModal, 'Kata sandi berhasil diperbarui.')}
                title="Konfirmasi Ubah Password"
                message="Apakah Anda yakin ingin mengubah password?"
                type="info"
                confirmText="Ya, Ubah"
                loading={modalLoading}
            />
            <ConfirmationModal
                isOpen={show2FAModal}
                onClose={() => setShow2FAModal(false)}
                onConfirm={() => runSimulatedAction(setShow2FAModal, '2FA berhasil diaktifkan.')}
                title="Aktifkan Two-Factor Authentication"
                message="Pastikan nomor telepon yang terdaftar aktif untuk menerima SMS verifikasi."
                type="info"
                confirmText="Aktifkan"
                loading={modalLoading}
            />
            <ConfirmationModal
                isOpen={showRevokeModal}
                onClose={() => setShowRevokeModal(false)}
                onConfirm={() => runSimulatedAction(setShowRevokeModal, 'Sesi berhasil dicabut.')}
                title="Cabut Akses Sesi"
                message="Perangkat tersebut akan logout secara otomatis."
                type="warning"
                confirmText="Cabut Akses"
                loading={modalLoading}
            />
            <ConfirmationModal
                isOpen={showExportModal}
                onClose={() => setShowExportModal(false)}
                onConfirm={() => runSimulatedAction(setShowExportModal, 'Permintaan ekspor data telah dikirim.')}
                title="Ekspor Data"
                message="Kami akan memproses permintaan ekspor data Anda."
                type="info"
                confirmText="Ya, Ekspor"
                loading={modalLoading}
            />
            <ConfirmationModal
                isOpen={showDeactivateModal}
                onClose={() => setShowDeactivateModal(false)}
                onConfirm={() => runSimulatedAction(setShowDeactivateModal, 'Akun dinonaktifkan sementara.')}
                title="Nonaktifkan Akun"
                message="Akun Anda akan dinonaktifkan sementara hingga Anda login kembali."
                type="warning"
                confirmText="Nonaktifkan"
                loading={modalLoading}
            />
            <ConfirmationModal
                isOpen={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                onConfirm={() => runSimulatedAction(setShowDeleteModal, 'Akun dihapus permanen.')}
                title="Hapus Akun Permanen"
                message="Tindakan ini tidak dapat dibatalkan. Semua data Anda akan dihapus permanen."
                type="danger"
                confirmText="Hapus Permanen"
                loading={modalLoading}
            />
        </Layout>
    );
};

export default SettingsPage;
