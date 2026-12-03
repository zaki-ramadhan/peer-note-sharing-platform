import { QUALITY_STANDARDS } from "@data/landingData";

const QualityStandardsSection = () => {
  return (
    <section id="standards" className="py-16 bg-[#F5F6F8] border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 leading-tight mb-4">
              Standar kurasi yang menjaga kualitas materi
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Setiap berkas yang masuk melewati mekanisme penilaian komunitas dan moderasi agar tetap akurat dan mudah dipelajari.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-slate-200 bg-white">
            {QUALITY_STANDARDS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="p-6 border-r border-b border-slate-200">
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <Icon className="w-5 h-5 text-blue-600 shrink-0" strokeWidth={2} />
                    <h3 className="text-base font-medium text-slate-900">{item.title}</h3>
                  </div>
                  <p className="text-base text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default QualityStandardsSection;

