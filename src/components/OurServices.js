import React, { useEffect, useRef, useState } from "react";
const img1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const img2 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const img3 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const img4 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
import { Link } from "react-router-dom";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { FormattedMessage } from "react-intl";

const buttonIds = [
  "services-btn-solar-panels",
  "services-btn-inverters",
  "services-btn-batteries",
  "services-btn-hybrid-systems",
];

const AboutHero = () => {
  const slides = [img1, img2, img3, img4];

  const [isMobile, setIsMobile] = useState(false);
  const [idx, setIdx] = useState(0);
  const startX = useRef(0);
  const dragging = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    if (!isMobile) return;
    const id = setInterval(() => setIdx((v) => (v + 1) % slides.length), 4500);
    return () => clearInterval(id);
  }, [isMobile, slides.length]);

  const prev = () => setIdx((v) => (v - 1 + slides.length) % slides.length);
  const next = () => setIdx((v) => (v + 1) % slides.length);

  const onTouchStart = (e) => {
    dragging.current = true;
    startX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (!dragging.current) return;
    dragging.current = false;
    const endX = e.changedTouches[0].clientX;
    const dx = endX - startX.current;
    if (Math.abs(dx) < 40) return;
    if (dx > 0) prev();
    else next();
  };

  return (
    <section className="w-full mb-5">
      <div className="w-full py-10 text-center px-6">
        <h1 className="text-3xl md:text-5xl font-extrabold text-white">
          <FormattedMessage id="services-title" />
        </h1>
        <p className="text-white mt-2">
          <FormattedMessage id="services-subtitle" />
        </p>
      </div>

      {!isMobile ? (
        <div className="mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {slides.map((img, index) => (
            <div
              key={index}
              className="flex flex-col items-center border border-red-600 rounded-lg justify-center"
            >
              <img
                src={img}
                alt={`service-${index}`}
                className="max-h-full max-w-full object-contain pt-5"
                loading="lazy"
                decoding="async"
              />

              <Link
                to="/products"
                className="
                  rounded-full my-5 border-2 border-red-600
                  bg-white/15 hover:bg-red-600
                  px-6 py-3 text-sm font-semibold
                  text-white hover:text-white
                  transition-all duration-500 ease-in-out
                "
              >
                <FormattedMessage id={buttonIds[index]} />
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div className="mx-auto px-6">
          <div className="relative overflow-hidden rounded-2xl border border-red-600">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${idx * 100}%)` }}
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              {slides.map((img, index) => (
                <div key={index} className="w-full flex-shrink-0">
                  <div className="flex flex-col items-center justify-center px-6 py-6">
                    <img
                      src={img}
                      alt={`service-${index}`}
                      className="w-full max-h-[220px] object-contain"
                      loading="lazy"
                      decoding="async"
                    />

                    <Link
                      to="/products"
                      className="
                        rounded-full mt-5 border-2 border-red-600
                        bg-white/15 hover:bg-red-600
                        px-6 py-3 text-sm font-semibold
                        text-white hover:text-white
                        transition-all duration-500 ease-in-out
                      "
                    >
                      <FormattedMessage id={buttonIds[index]} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/85 hover:bg-white text-gray-800 shadow-lg grid place-items-center"
              aria-label="Prev"
            >
              <FaChevronLeft />
            </button>

            <button
              type="button"
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/85 hover:bg-white text-gray-800 shadow-lg grid place-items-center"
              aria-label="Next"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default AboutHero;
