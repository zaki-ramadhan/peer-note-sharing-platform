import { BrandLogo } from "@components/ui";

const AuthLayout = ({
  headline,
  sideContent,
  title,
  subtitle,
  error,
  children,
}) => {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-white font-['Hanken_Grotesk'] text-base text-slate-900">
      <div className="hidden lg:flex lg:col-span-5 relative bg-[#F5F6F8] border-r border-slate-200 p-10 flex-col justify-between overflow-hidden">
        <img
          src="/main_background.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="pointer-events-none absolute inset-0 bg-[#F5F6F8]/15" />

        <div className="relative z-10">
          <BrandLogo />
        </div>

        <div className="relative z-10 space-y-6">
          <h2 className="text-3xl font-medium tracking-tight text-slate-900 leading-snug">
            {headline}
          </h2>
          {sideContent}
        </div>

        <p className="relative z-10 text-base text-slate-500">
          © {new Date().getFullYear()} PeerNote
        </p>
      </div>

      <div className="lg:col-span-7 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8">
            <BrandLogo />
          </div>

          <h1 className="text-3xl font-medium tracking-tight text-slate-900 mb-2">
            {title}
          </h1>
          <p className="text-base text-slate-600 mb-8">{subtitle}</p>

          {error && (
            <div className="mb-5 p-3.5 bg-red-50 rounded-sm">
              <p className="text-red-700 text-base">{error}</p>
            </div>
          )}

          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;

