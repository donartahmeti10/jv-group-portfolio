import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import { FormattedMessage } from "react-intl";

export default function FaqSection() {
  const faqData = [
    {
      qId: "faq-q-1",
      aId: "faq-a-1",
    },
    {
      qId: "faq-q-2",
      aId: "faq-a-2",
    },
    {
      qId: "faq-q-3",
      aId: "faq-a-3",
    },
    {
      qId: "faq-q-4",
      aId: "faq-a-4",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFaq = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="py-20 sm:py-14 bg-[#f1f1ee] border border-b-[#4B4B4D] text-gray-800"
    >
      <div className="mx-auto w-full px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:pr-8">
            <p className="uppercase inline-block rounded-full bg-[#EE3F3A]/10 text-[#EE3F3A] px-4 py-2 text-[13px] font-semibold tracking-wider">
              <FormattedMessage id="faq-badge" />
            </p>

            <h2 className="font-bold text-[#4B4B4D] text-3xl sm:text-4xl md:text-5xl leading-tight">
              <FormattedMessage id="faq-title" />
            </h2>
          </div>

          <div className="lg:col-span-2">
            {faqData.map((item, index) => (
              <div
                key={item.qId}
                className="border-b last:border-b-0 border-gray-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between py-4 text-left text-[#4B4B4D] font-medium hover:text-[#EE3F3A] focus:outline-none"
                >
                  <span className="text-base sm:text-lg">
                    <FormattedMessage id={item.qId} />
                  </span>

                  <FaChevronDown
                    className={`ml-4 transition-transform duration-300 ${
                      activeIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {activeIndex === index && (
                  <div className="pb-4 pr-8 text-gray-600">
                    <p className="text-sm sm:text-base leading-relaxed">
                      <FormattedMessage id={item.aId} />
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
