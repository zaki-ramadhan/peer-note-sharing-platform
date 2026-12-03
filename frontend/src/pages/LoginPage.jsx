import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Button, Input, PasswordInput } from "@components/ui";
import AuthLayout from "@components/auth/AuthLayout";
import { useAuth } from "@contexts/AuthContext";

const LoginPage = () => {
  const [rememberMe, setRememberMe] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login, loading } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const result = await login({
      email: formData.email.trim(),
      password: formData.password.trim(),
    });
    if (result.success) {
      navigate("/dashboard");
    } else {
      setError(result.message || "Login gagal. Silakan coba lagi.");
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const sideContent = (
    <div className="bg-white border border-slate-200 divide-y divide-slate-200">
      <div className="p-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-base font-medium text-slate-900 truncate">
            Struktur Data & Algoritma
          </p>
          <p className="text-base text-slate-500">Komputer · Ringkasan PDF</p>
        </div>
        <span className="text-base font-medium text-slate-700 shrink-0">Gratis</span>
      </div>
      <div className="p-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-base font-medium text-slate-900 truncate">
            Kalkulus Peubah Banyak
          </p>
          <p className="text-base text-slate-500">Matematika · Pembahasan Soal</p>
        </div>
        <span className="text-base font-medium text-slate-700 shrink-0">Gratis</span>
      </div>
    </div>
  );

  return (
    <AuthLayout
      headline="Lanjutkan belajar dengan catatan yang terkurasi."
      sideContent={sideContent}
      title="Masuk ke akun"
      subtitle="Gunakan email yang terdaftar untuk mengakses dasbor dan catatan Anda."
      error={error}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Email"
          type="email"
          name="email"
          placeholder="nama@universitas.ac.id"
          value={formData.email}
          onChange={handleChange}
          className="rounded-sm"
          required
        />

        <PasswordInput
          label="Kata Sandi"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <div className="flex items-center justify-between text-base pt-1">
          <label className="flex items-center gap-2 cursor-pointer text-slate-600">
            <input
              type="checkbox"
              style={{ colorScheme: "light" }}
              className="w-4 h-4 rounded-sm border border-slate-300 bg-white accent-blue-600 focus:ring-slate-900"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            Ingat saya
          </label>
          <Link to="/forgot-password" className="text-blue-600 hover:underline font-medium">
            Lupa kata sandi?
          </Link>
        </div>

        <Button
          type="submit"
          className="w-full bg-slate-900 hover:bg-slate-800 rounded-sm py-2.5"
          loading={loading}
        >
          {loading ? "Masuk..." : "Masuk"}
        </Button>
      </form>

      <p className="mt-4 text-center text-base text-slate-600">
        Belum punya akun?{" "}
        <Link to="/register" className="text-blue-600 hover:underline font-medium">
          Daftar sekarang
        </Link>
      </p>
    </AuthLayout>
  );
};

export default LoginPage;
