import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { useAuth } from '@contexts/AuthContext';
import { EyeIcon, EyeClosedIcon } from '@solar-icons/react/linear';
import { showErrorToast, showSuccessToast } from '@utils/toastUtils';

const AdminLogin = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const result = await login(formData);
            if (result.success) {
                if (result.user.role === 'admin') {
                    showSuccessToast('Login admin berhasil');
                    navigate('/admin');
                } else {
                    showErrorToast('Akses ditolak. Diperlukan hak akses admin.');
                }
            } else {
                showErrorToast(result.message || 'Login gagal');
            }
        } catch {
            showErrorToast('Terjadi kesalahan saat login');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 font-['Hanken_Grotesk']">
            <div className="max-w-md w-full space-y-6">
                <div className="text-center">
                    <img
                        src="/light peernote logo.svg"
                        alt="PeerNote"
                        className="h-8 w-auto mx-auto mb-3"
                    />
                    <h1 className="text-2xl font-medium text-white">Akses Admin</h1>
                    <p className="mt-1 text-base text-slate-400">
                        Masuk untuk mengakses dashboard admin PeerNote
                    </p>
                </div>

                <div className="bg-slate-900 p-6 rounded-lg border border-slate-800">
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="email" className="block text-base font-medium text-slate-300 mb-1.5">
                                Alamat Email
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-slate-700 rounded-md placeholder-slate-500 focus:outline-none focus:border-blue-500 bg-slate-800 text-white text-base"
                                placeholder="admin@peernote.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-base font-medium text-slate-300 mb-1.5">
                                Kata Sandi
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete="current-password"
                                    required
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 pr-10 border border-slate-700 rounded-md placeholder-slate-500 focus:outline-none focus:border-blue-500 bg-slate-800 text-white text-base"
                                    placeholder="Masukkan kata sandi"
                                />
                                <button
                                    type="button"
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-200"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <EyeClosedIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-2.5 px-4 text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                        >
                            {loading ? 'Masuk...' : 'Masuk ke Panel Admin'}
                        </button>
                    </form>

                    <div className="mt-5 pt-4 border-t border-slate-800">
                        <div className="p-3 bg-slate-800 rounded-md border border-slate-700 text-base text-slate-300 space-y-0.5">
                            <p className="font-medium text-slate-200">Kredensial Demo:</p>
                            <p>Email: <span className="font-mono text-blue-400 select-all">admin@peernote.com</span></p>
                            <p>Password: <span className="font-mono text-blue-400 select-all">admin123</span></p>
                        </div>
                    </div>

                    <div className="mt-4 text-center">
                        <Link to="/login" className="text-base text-blue-400 hover:text-blue-300">
                            Kembali ke login pengguna
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;
