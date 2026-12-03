import { useState } from "react";
import { Link } from "react-router";
import { ArrowRightUpIcon } from "@solar-icons/react/linear";
import { OUTCOME_BANDS } from "@data/landingData";

const OutcomeBandsSection = () => {
  const [activeBand, setActiveBand] = useState(0);

  return (
    <section id="outcomes" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 leading-tight max-w-md">
            Hasil belajar yang terukur
          </h2>
          <span className="text-base text-slate-400 hidden sm:block">
            Alur Platform
          </span>
        </div>

        <div className="space-y-1.5">
          {OUTCOME_BANDS.map((band, index) => {
            const isOpen = activeBand === index;
            return (
              <div
                key={band.code}
                onClick={() => setActiveBand(index)}
                className={`${band.bg} ${band.text} cursor-pointer transition-all duration-200`}
              >
                {isOpen ? (
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center gap-3 text-base font-medium mb-8">
                      <span className="tabular-nums opacity-70">{band.code}</span>
                      <span>{band.title}</span>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                      <div className="lg:col-span-7 space-y-6">
                        <p className="text-base leading-relaxed">{band.description}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-900/15">
                          {band.metrics.map((metric) => (
                            <div key={metric.label}>
                              <p className="text-base opacity-75">{metric.label}</p>
                              <p className="text-base font-medium mt-0.5">{metric.value}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="lg:col-span-5 flex lg:justify-end">
                        <Link
                          to={band.href}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-900 text-white text-base font-medium rounded-sm hover:bg-slate-800 transition-colors"
                        >
                          <span>Buka Fitur</span>
                          <ArrowRightUpIcon className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="px-6 py-4 flex items-center justify-between text-base font-medium">
                    <div className="flex items-center gap-3">
                      <span className="tabular-nums opacity-70">{band.code}</span>
                      <span>{band.title}</span>
                    </div>
                    <span>+</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OutcomeBandsSection;

