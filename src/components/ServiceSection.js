import React from "react";
import { FormattedMessage } from "react-intl";

const service1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const service2 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const service3 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const service4 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

const SERVICES_DATA = [
  {
    titleId: "service-1-title",
    descId: "service-1-desc",
    image: service1,
  },
  {
    titleId: "service-2-title",
    descId: "service-2-desc",
    image: service2,
  },
  {
    titleId: "service-3-title",
    descId: "service-3-desc",
    image: service3,
  },
  {
    titleId: "service-4-title",
    descId: "service-4-desc",
    image: service4,
  },
];

const ServiceSection = React.memo(function ServiceSection() {
  return (
    <section id="services" className="relative py-0 overflow-hidden bg-[#f1f1ee]">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
        {SERVICES_DATA.map((item, idx) => (
          <div
            key={idx}
            className="group relative h-64 sm:h-72 md:h-[22rem] cursor-pointer overflow-hidden lg:[perspective:900px]"
          >
            <div
              className="
                relative h-full w-full
                transition-transform duration-[460ms] ease-in-out
                lg:[transform-style:preserve-3d]
                lg:group-hover:[transform:rotateY(180deg)]
              "
            >
              <div className="absolute inset-0 [backface-visibility:hidden]">
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-0 flex items-center justify-center text-white text-center px-4">
                  <h3 className="text-xl md:text-4xl font-semibold">
                    <FormattedMessage id={item.titleId} />
                  </h3>
                </div>
              </div>

              <div className="absolute inset-0 lg:[transform:rotateY(180deg)] [backface-visibility:hidden]">
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gray-950/75" />

                <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center text-white">
                  <h3 className="text-xl md:text-3xl font-semibold mb-3">
                    <FormattedMessage id={item.titleId} />
                  </h3>
                  <p className="text-sm md:text-[17px] leading-relaxed">
                    <FormattedMessage id={item.descId} />
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
});

export default ServiceSection;
