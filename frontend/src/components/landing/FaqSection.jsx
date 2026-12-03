import { useState } from "react";
import { AltArrowDownIcon } from "@solar-icons/react/linear";
import { LANDING_FAQS } from "@data/landingData";

const FaqSection = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section id="faq" className="py-16 bg-white border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 leading-tight">
              Pertanyaan umum
            </h2>
          </div>

          <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200">
            {LANDING_FAQS.map((faq, index) => {
              const isExpanded = openFaq === index;
              return (
                <div key={faq.question} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isExpanded ? -1 : index)}
                    className="w-full flex items-center justify-between gap-4 text-left py-1"
                  >
                    <span className="text-base font-medium text-slate-900">
                      {faq.question}
                    </span>
                    <AltArrowDownIcon
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isExpanded && (
                    <p className="text-base text-slate-600 leading-relaxed mt-3 pr-8">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;

