import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Button, Input, PasswordInput } from "@components/ui";
import AuthLayout from "@components/auth/AuthLayout";
import { useAuth } from "@contexts/AuthContext";
import { POINT_RULES } from "@constants/platform";

const RegisterPage = () => {
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    university: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { register, loading } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!agreeToTerms) {
      setError("Anda harus menyetujui syarat dan ketentuan.");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Password tidak cocok.");
      return;
    }
    if (formData.password.length < 6) {
      setError("Password minimal 6 karakter.");
      return;
    }

    const result = await register({
      name: formData.name,
      email: formData.email,
      university: formData.university,
      password: formData.password,
    });

    if (result.success) {
      navigate("/dashboard");
    } else {
      setError(result.message || "Pendaftaran gagal. Silakan coba lagi.");
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const sideContent = (
    <div className="divide-y divide-slate-200 border-t border-b border-slate-200 bg-white">
      <div className="p-4 flex items-center justify-between">
        <span className="text-base text-slate-700">Akses seluruh catatan</span>
        <span className="text-base font-medium text-slate-900">Gratis</span>
      </div>
      <div className="p-4 flex items-center justify-between">
        <span className="text-base text-slate-700">Unggah catatan baru</span>
        <span className="text-base font-medium text-blue-600">
          +{POINT_RULES.uploadNote} Poin
        </span>
      </div>
      <div className="p-4 flex items-center justify-between">
        <span className="text-base text-slate-700">Forum diskusi</span>
        <span className="text-base font-medium text-slate-900">Terbuka</span>
      </div>
    </div>
  );

  return (
    <AuthLayout
      headline="Mulai berbagi catatan dan kumpulkan poin kontribusi."
      sideContent={sideContent}
      title="Buat akun baru"
      subtitle="Lengkapi data singkat di bawah ini untuk mulai bergabung."
      error={error}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Nama Lengkap"
          type="text"
          name="name"
          placeholder="Nama lengkap Anda"
          value={formData.name}
          onChange={handleChange}
          className="rounded-sm"
          required
        />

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

        <Input
          label="Universitas / Sekolah"
          type="text"
          name="university"
          placeholder="Nama universitas atau sekolah"
          value={formData.university}
          onChange={handleChange}
          className="rounded-sm"
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <PasswordInput
            label="Kata Sandi"
            name="password"
            placeholder="Min. 6 karakter"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <PasswordInput
            label="Konfirmasi"
            name="confirmPassword"
            placeholder="Ulangi sandi"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
        </div>

        <label className="flex items-start gap-2.5 cursor-pointer text-base text-slate-600 pt-1">
          <input
            type="checkbox"
            style={{ colorScheme: "light" }}
            className="mt-1 w-4 h-4 rounded-sm border border-slate-300 bg-white accent-blue-600 focus:ring-slate-900"
            checked={agreeToTerms}
            onChange={(e) => setAgreeToTerms(e.target.checked)}
            required
          />
          <span>
            Saya setuju dengan{" "}
            <Link to="/terms" className="text-blue-600 hover:underline font-medium">
              Syarat & Ketentuan
            </Link>{" "}
            dan{" "}
            <Link to="/privacy" className="text-blue-600 hover:underline font-medium">
              Kebijakan Privasi
            </Link>
            .
          </span>
        </label>

        <Button
          type="submit"
          className="w-full bg-slate-900 hover:bg-slate-800 rounded-sm py-2.5"
          loading={loading}
        >
          {loading ? "Mendaftar..." : "Daftar Sekarang"}
        </Button>
      </form>

      <p className="mt-4 text-center text-base text-slate-600">
        Sudah punya akun?{" "}
        <Link to="/login" className="text-blue-600 hover:underline font-medium">
          Masuk di sini
        </Link>
      </p>
    </AuthLayout>
  );
};

export default RegisterPage;
