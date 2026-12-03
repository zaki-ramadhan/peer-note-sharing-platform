import { Link } from "react-router";
import { BrandLogo } from "@components/ui";

const Footer = ({ variant = "light" }) => {
  const currentYear = new Date().getFullYear();
  const isDark = variant === "dark";

  return (
    <footer
      className={
        isDark
          ? "bg-slate-950 text-slate-400 py-12 font-['Hanken_Grotesk']"
          : "bg-white border-t border-slate-200 font-['Hanken_Grotesk']"
      }
    >
      <div
        className={`${
          isDark ? "max-w-6xl" : "max-w-7xl py-8"
        } mx-auto px-4 sm:px-6 lg:px-8`}
      >
        <div
          className={`grid grid-cols-1 md:grid-cols-4 gap-${
            isDark ? "8 mb-8" : "6"
          }`}
        >
          <div className="col-span-1 md:col-span-2">
            <div className="mb-3">
              <BrandLogo
                iconVariant={isDark ? "blue" : "dark"}
                textVariant={isDark ? "light" : "dark"}
              />
            </div>
            <p
              className={`text-base leading-relaxed max-w-md ${
                isDark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              Platform berbagi catatan untuk mahasiswa dan pelajar di Indonesia.
              Saling unggah, unduh, dan diskusi materi belajar.
            </p>
          </div>

          <div>
            <h3
              className={`text-base font-medium mb-3 ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              Platform
            </h3>
            <ul
              className={`space-y-2 text-base ${
                isDark ? "" : "text-slate-600"
              }`}
            >
              <li>
                <Link
                  to="/notes"
                  className={isDark ? "hover:text-white" : "hover:text-blue-600"}
                >
                  Jelajahi Catatan
                </Link>
              </li>
              <li>
                <Link
                  to="/upload"
                  className={isDark ? "hover:text-white" : "hover:text-blue-600"}
                >
                  Upload Catatan
                </Link>
              </li>
              <li>
                <Link
                  to="/forum"
                  className={isDark ? "hover:text-white" : "hover:text-blue-600"}
                >
                  Forum
                </Link>
              </li>
              <li>
                <Link
                  to="/leaderboard"
                  className={isDark ? "hover:text-white" : "hover:text-blue-600"}
                >
                  Papan Peringkat
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3
              className={`text-base font-medium mb-3 ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              Dukungan
            </h3>
            <ul
              className={`space-y-2 text-base ${
                isDark ? "" : "text-slate-600"
              }`}
            >
              <li>
                <Link
                  to="/help"
                  className={isDark ? "hover:text-white" : "hover:text-blue-600"}
                >
                  Pusat Bantuan
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy"
                  className={isDark ? "hover:text-white" : "hover:text-blue-600"}
                >
                  Kebijakan Privasi
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className={isDark ? "hover:text-white" : "hover:text-blue-600"}
                >
                  Syarat Layanan
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className={isDark ? "hover:text-white" : "hover:text-blue-600"}
                >
                  Hubungi Kami
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div
          className={`pt-6 border-t flex flex-col sm:flex-row justify-between items-center gap-2 ${
            isDark ? "border-slate-800" : "mt-6 border-slate-200"
          }`}
        >
          <p className="text-base text-slate-500">
            © {currentYear} PeerNote. Hak cipta dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
