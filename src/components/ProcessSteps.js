import React, { useState } from "react";
import { FormattedMessage } from "react-intl";

const tuvLogo = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const iecLogo = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const ceLogo = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const inmetroLogo = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const fideLogo = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const tier1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

export default function ProcessSteps({ isDarkMode }) {
  const certifications = [
    {
      logo: tuvLogo,
      titleId: "cert-tuv-title",
      descriptionId: "cert-tuv-desc",
    },
    {
      logo: iecLogo,
      titleId: "cert-iec-title",
      descriptionId: "cert-iec-desc",
    },
    {
      logo: ceLogo,
      titleId: "cert-ce-title",
      descriptionId: "cert-ce-desc",
    },
    {
      logo: inmetroLogo,
      titleId: "cert-n-title",
      descriptionId: "cert-n-desc",
    },
    {
      logo: fideLogo,
      titleId: "cert-fide-title",
      descriptionId: "cert-fide-desc",
    },
    {
      logo: tier1,
      titleId: "cert-tier1-title",
      descriptionId: "cert-tier1-desc",
    },
  ];

  const [selectedCert, setSelectedCert] = useState(null);

  const openModal = (cert) => setSelectedCert(cert);
  const closeModal = () => setSelectedCert(null);

  return (
    <section
      id="procesi"
      className={`relative w-full py-10 sm:py-14 overflow-hidden transition-colors duration-300 ${
        isDarkMode ? "bg-[#050505] text-white" : "bg-[#f1f1ee] text-gray-800"
      }`}
    >
      <div className="mx-auto w-full px-5 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2
            className={`font-bold mb-4 text-3xl sm:text-4xl md:text-5xl leading-tight ${
              isDarkMode ? "text-white" : "text-[#4B4B4D]"
            }`}
          >
            <FormattedMessage id="certifications-title" />
          </h2>
          <p
            className={`text-xs sm:text-sm md:text-base ${
              isDarkMode ? "text-gray-300" : "text-[#4B4B4D]/80"
            }`}
          >
            <FormattedMessage id="certifications-desc" />
          </p>
        </div>

        <div className="flex justify-between gap-4 sm:gap-6 flex-wrap md:flex-nowrap">
          {certifications.map((item, index) => (
            <button
              key={index}
              type="button"
              onClick={() => openModal(item)}
              className={`group relative border rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 px-4 py-4 sm:px-5 sm:py-5 flex flex-col items-center text-center w-[150px] sm:w-[170px] md:w-[400px] cursor-pointer
              ${
                isDarkMode
                  ? "bg-black/90 border-red-600 text-white"
                  : "bg-white/90 border-red-600 text-[#4B4B4D]"
              }`}
            >
              <div className="h-16 sm:h-20 w-full mb-3 flex items-center justify-center">
                <img
                  src={item.logo}
                  alt={item.titleId}
                  className="max-h-14 sm:max-h-16 max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3
                className={`font-semibold mb-1 text-[11px] sm:text-[20px] ${
                  isDarkMode ? "text-white" : "text-[#4B4B4D]"
                }`}
              >
                <FormattedMessage id={item.titleId} />
              </h3>

              <span
                className={`text-[15px] mt-auto pt-4 transition-colors duration-200 ${
                  isDarkMode
                    ? "text-[#EE3F3A]"
                    : "text-[#EE3F3A]/80 group-hover:text-[#EE3F3A]"
                }`}
              >
                <FormattedMessage id="click-for-more" />
              </span>
            </button>
          ))}
        </div>
      </div>

      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4"
          onClick={closeModal}
        >
          <div
            className={`max-w-md w-full p-6 relative shadow-2xl rounded-2xl border transition-colors duration-300 ${
              isDarkMode
                ? "bg-[#050505] border-gray-700 text-white"
                : "bg-white border-gray-100 text-[#4B4B4D]"
            }`}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              onClick={closeModal}
              className={`absolute top-3 right-3 text-xl leading-none transition-colors ${
                isDarkMode
                  ? "text-gray-400 hover:text-gray-200"
                  : "text-gray-400 hover:text-gray-700"
              }`}
            >
              ×
            </button>

            <div className="w-14 h-1 rounded-full bg-[#EE3F3A] mx-auto mb-4" />

            <div className="flex flex-col items-center text-center">
              <div className="h-24 w-40 mb-4 flex items-center justify-center">
                <img
                  src={selectedCert.logo}
                  alt={selectedCert.titleId}
                  className="max-h-20 max-w-full object-contain"
                />
              </div>
              <h3
                className={`font-semibold text-lg mb-2 ${
                  isDarkMode ? "text-white" : "text-[#4B4B4D]"
                }`}
              >
                <FormattedMessage id={selectedCert.titleId} />
              </h3>
              <p
                className={`text-sm ${
                  isDarkMode ? "text-gray-300" : "text-[#4B4B4D]/80"
                }`}
              >
                <FormattedMessage id={selectedCert.descriptionId} />
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
