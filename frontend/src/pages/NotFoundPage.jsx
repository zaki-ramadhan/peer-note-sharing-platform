import { Link } from 'react-router';
import { Button } from '@components/ui';

const NotFoundPage = () => {
    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-['Hanken_Grotesk']">
            <div className="max-w-lg w-full bg-white border border-slate-200 rounded-lg p-6 sm:p-8 text-center">
                <p className="text-5xl font-medium text-blue-600 mb-2">404</p>
                <h1 className="text-xl sm:text-2xl font-medium text-slate-900 mb-2">
                    Halaman Tidak Ditemukan
                </h1>
                <p className="text-base text-slate-600 mb-6">
                    Halaman yang Anda cari tidak tersedia atau URL yang dimasukkan salah.
                </p>

                <div className="text-left border-t border-b border-slate-200 py-4 mb-6">
                    <h2 className="text-base font-medium  text-slate-500 mb-2">
                        Saran Navigasi
                    </h2>
                    <ul className="space-y-1.5 text-base text-slate-600 list-disc list-inside">
                        <li>Periksa kembali URL yang dimasukkan</li>
                        <li>Kembali ke halaman sebelumnya</li>
                        <li>Cari catatan melalui halaman Jelajahi Catatan</li>
                    </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 justify-center">
                    <Button
                        onClick={() => window.history.back()}
                        variant="secondary"
                        className="w-full sm:w-auto"
                    >
                        Kembali
                    </Button>
                    <Link to="/" className="w-full sm:w-auto">
                        <Button className="w-full">Halaman Utama</Button>
                    </Link>
                    <Link to="/notes" className="w-full sm:w-auto">
                        <Button variant="outline" className="w-full">Cari Catatan</Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default NotFoundPage;
