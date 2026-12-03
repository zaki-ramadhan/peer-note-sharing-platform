import { Link } from "react-router";
import {
  ArrowRightUpIcon,
  UploadIcon,
  DocumentTextIcon,
  ChatRoundIcon,
  CupStarIcon,
} from "@solar-icons/react/linear";
import { BrandLogo } from "@components/ui";
import { CORE_SUBJECTS } from "@constants/platform";

const LandingHero = () => {
  return (
    <div className="relative bg-[#F5F6F8] overflow-hidden border-b border-slate-200">
      <img
        src="/main_background.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 w-full h-[540px] object-cover opacity-80"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[540px]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(245, 246, 248, 0.25) 0%, rgba(245, 246, 248, 0.75) 75%, #F5F6F8 100%)",
        }}
      />

      <header className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <BrandLogo textClassName="text-base font-medium tracking-tight" />

        <nav className="hidden md:flex items-center gap-7 text-base font-medium text-slate-700">
          <a href="#outcomes" className="hover:text-slate-950 transition-colors">
            Fitur
          </a>
          <a href="#showcase" className="hover:text-slate-950 transition-colors">
            Catatan Unggulan
          </a>
          <a href="#standards" className="hover:text-slate-950 transition-colors">
            Standar
          </a>
          <a href="#faq" className="hover:text-slate-950 transition-colors">
            FAQ
          </a>
          <Link to="/notes" className="hover:text-slate-950 transition-colors">
            Jelajahi
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/login"
            className="px-3.5 py-2 text-base font-medium text-slate-700 hover:text-slate-900"
          >
            Masuk
          </Link>
          <Link
            to="/register"
            className="px-4 py-2 bg-slate-900 text-white text-base font-medium rounded-sm hover:bg-slate-800 transition-colors"
          >
            Mulai Gratis
          </Link>
        </div>
      </header>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-slate-900 leading-[1.08] max-w-2xl mb-10">
          Belajar lebih percaya diri dan terarah
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start pt-6 border-t border-slate-300/70">
          <div className="md:col-span-4 text-base text-slate-600 leading-relaxed">
            Akses catatan kuliah rapi yang ditulis dan dikurasi langsung oleh sesama mahasiswa.
          </div>
          <div className="md:col-span-5 text-base text-slate-600 leading-relaxed">
            Bangun pemahaman lebih cepat melalui diskusi terbuka dan ulasan materi nyata.
          </div>
          <div className="md:col-span-3 md:text-right">
            <Link
              to="/notes"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-900 text-white text-base font-medium rounded-sm hover:bg-slate-800 transition-colors"
            >
              <span>Jelajahi Catatan</span>
              <ArrowRightUpIcon className="w-4 h-4" />
            </Link>
            <p className="text-base text-slate-500 mt-2">
              Akses gratis tanpa biaya langganan
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-center text-base text-slate-500 mb-6">
          Jelajahi catatan berdasarkan bidang studi
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-5 border-t border-l border-slate-200 bg-white/60">
          {CORE_SUBJECTS.map((subject) => (
            <Link
              key={subject}
              to={`/notes?subject=${encodeURIComponent(subject)}`}
              className="h-16 flex items-center justify-center border-r border-b border-slate-200 text-base font-medium text-slate-700 hover:bg-white hover:text-blue-600 transition-colors"
            >
              {subject}
            </Link>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20 text-center">
        <p className="text-2xl sm:text-3xl font-medium tracking-tight text-slate-700 leading-snug">
          Kami membantu mahasiswa{" "}
          <span className="text-indigo-600 inline-flex items-center gap-1">
            berbagi catatan
            <UploadIcon className="w-6 h-6 inline" strokeWidth={2.2} />
          </span>
          ,{" "}
          <span className="text-amber-600 inline-flex items-center gap-1">
            merapikan materi
            <DocumentTextIcon className="w-6 h-6 inline" strokeWidth={2.2} />
          </span>
          , dan{" "}
          <span className="text-sky-600 inline-flex items-center gap-1">
            berdiskusi aktif
            <ChatRoundIcon className="w-6 h-6 inline" strokeWidth={2.2} />
          </span>{" "}
          agar{" "}
          <span className="text-purple-600 inline-flex items-center gap-1">
            siap ujian
            <CupStarIcon className="w-6 h-6 inline" strokeWidth={2.2} />
          </span>{" "}
          tanpa mengorbankan kualitas belajar.
        </p>
      </div>
    </div>
  );
};

export default LandingHero;

