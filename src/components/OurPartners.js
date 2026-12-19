import React from "react";
const dahSolar = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const solis = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const growatt = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const tesla = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
import { FormattedMessage } from "react-intl";

const partners = [
  { name: "DAH Solar", logo: dahSolar },
  { name: "Solis", logo: solis },
  { name: "Growatt", logo: growatt },
  { name: "Tesla", logo: tesla },
];

const baseLogos = [...partners, ...partners, ...partners];
const scrollingLogos = [...baseLogos, ...baseLogos];

const OurPartners = ({ isDarkMode }) => {
  return (
    <section
      className={`py-12 md:py-20 transition-colors duration-300 ${
        isDarkMode
          ? "bg-[#050505] text-white"
          : "bg-[#f1f1ee] text-gray-800"
      }`}
      data-aos="fade-up"
      data-aos-duration="900"
    >
      <style>{`
        @keyframes partners-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .partners-track {
          animation: partners-scroll 60s linear infinite;
        }
      `}</style>

      <div
        className="mx-auto w-full px-5 sm:px-6 lg:px-8"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <div
          className="md:flex md:items-end md:justify-between gap-6"
          data-aos="zoom-in"
          data-aos-delay="200"
        >
          <div className="flex items-center flex-col m-auto text-center">
            <h2 className="font-bold text-[#4B4B4D] text-3xl sm:text-4xl md:text-5xl mb-5 leading-tight text-center">
              <FormattedMessage id="partners-title" />
            </h2>
          </div>
        </div>

        <div
          className="relative mt-10 overflow-hidden"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <div className="partners-track flex gap-16 md:gap-32 items-center w-max">
            {scrollingLogos.map((partner, index) => (
              <div
                key={index}
                className="flex items-center justify-center h-16 md:h-20 w-40 md:w-52"
                data-aos="zoom-in"
                data-aos-delay={100 + (index % partners.length) * 120}
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-12 md:h-16 object-contain opacity-80 hover:opacity-100 transition-opacity"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurPartners;
