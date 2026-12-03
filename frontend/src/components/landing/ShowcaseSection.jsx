import { Link } from "react-router";
import { DownloadIcon, ChatRoundIcon } from "@solar-icons/react/linear";

const ShowcaseSection = () => {
  return (
    <section id="showcase" className="py-16 bg-white border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end mb-12">
          <h2 className="md:col-span-7 text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 leading-tight">
            Catatan & diskusi pilihan komunitas
          </h2>
          <div className="md:col-span-5 md:text-right">
            <p className="text-base text-slate-600 mb-3">
              Kumpulan materi kuliah dari berbagai jurusan siap diunduh kapan saja.
            </p>
            <Link
              to="/notes"
              className="inline-block px-4 py-2 bg-slate-900 text-white text-base font-medium rounded-sm hover:bg-slate-800 transition-colors"
            >
              Jelajahi Semua
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-5 space-y-6">
            <Link to="/notes?subject=Komputer" className="block group">
              <div className="bg-[#F4F5F7] p-6 h-56 flex flex-col justify-between mb-3">
                <div className="flex items-center justify-between text-base text-slate-500">
                  <span>PDF · Contoh Format</span>
                  <span>Komputer</span>
                </div>
                <div className="bg-white p-4 border border-slate-200">
                  <p className="text-base font-medium text-slate-900">
                    Algoritma Graph & Dynamic Programming
                  </p>
                  <p className="text-base text-slate-500 mt-1">
                    Ringkasan materi & contoh implementasi
                  </p>
                </div>
              </div>
              <p className="text-base font-medium text-slate-900 group-hover:text-blue-600 transition-colors">
                Ringkasan Algoritma membantu persiapan UAS Informatika
              </p>
              <p className="text-base text-slate-500 mt-1">Komputer</p>
            </Link>

            <Link to="/notes?subject=Matematika" className="block group">
              <div className="bg-[#F4F5F7] p-6 h-64 flex flex-col justify-between mb-3">
                <div className="flex items-center justify-between text-base text-slate-500">
                  <span>PDF · Contoh Format</span>
                  <span>Matematika</span>
                </div>
                <div className="bg-white p-4 border border-slate-200 space-y-2">
                  <div className="flex justify-between text-base">
                    <span className="font-medium text-slate-900">Kalkulus Peubah Banyak</span>
                    <span className="text-slate-500">Gratis</span>
                  </div>
                  <p className="text-base text-slate-500">
                    Dilengkapi contoh soal & pembahasan lengkap.
                  </p>
                </div>
              </div>
              <p className="text-base font-medium text-slate-900 group-hover:text-blue-600 transition-colors">
                Modul Kalkulus Lanjut dengan latihan soal terstruktur
              </p>
              <p className="text-base text-slate-500 mt-1">Matematika</p>
            </Link>
          </div>

          <div className="md:col-span-7 space-y-6">
            <Link to="/notes?subject=Ekonomi" className="block group">
              <div className="bg-[#F5EFA8] p-6 sm:p-8 h-72 flex flex-col justify-between mb-3">
                <div className="flex items-center justify-between text-base text-slate-800">
                  <span>Contoh Koleksi</span>
                  <DownloadIcon className="w-5 h-5" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-white p-4">
                    <p className="text-base font-medium text-slate-900">Makroekonomi Lanjutan</p>
                    <p className="text-base text-slate-500 mt-1">Ringkasan teori & kurva</p>
                  </div>
                  <div className="bg-white p-4">
                    <p className="text-base font-medium text-slate-900">Ekonometrika Dasar</p>
                    <p className="text-base text-slate-500 mt-1">Catatan rumus & studi kasus</p>
                  </div>
                </div>
              </div>
              <p className="text-base font-medium text-slate-900 group-hover:text-blue-600 transition-colors">
                Konsolidasi catatan Ekonomi & Bisnis lintas semester
              </p>
              <p className="text-base text-slate-500 mt-1">Ekonomi & Bisnis</p>
            </Link>

            <Link to="/forum" className="block group">
              <div className="bg-[#8FD3FE] p-6 h-48 flex items-center justify-between gap-4 mb-3">
                <div>
                  <p className="text-base font-medium text-slate-800 mb-1">
                    Diskusi Komunitas
                  </p>
                  <p className="text-xl font-medium text-slate-900">
                    Tanya jawab soal sulit dan bahas konsep kuliah bersama
                  </p>
                </div>
                <ChatRoundIcon className="w-10 h-10 text-slate-900 shrink-0" />
              </div>
              <p className="text-base font-medium text-slate-900 group-hover:text-blue-600 transition-colors">
                Forum PeerNote membantu mahasiswa menyelesaikan soal sulit bersama
              </p>
              <p className="text-base text-slate-500 mt-1">Forum Diskusi</p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShowcaseSection;

