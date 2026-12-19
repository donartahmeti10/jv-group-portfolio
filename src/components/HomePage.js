import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
const logoWhite = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const logoRed = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const logoWhite1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
import "../App.css";
import Testimonials from "./Testimonials";
import { RxHamburgerMenu } from "react-icons/rx";
const solarVideo2 = undefined;
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaComments,
  FaViber,
  FaSun,
  FaMoon,
  FaTiktok,
} from "react-icons/fa";
import HeroSection from "./HeroSection";
import ServiceSection from "./ServiceSection";
import SelectLanguage from "./SelectLanguage/SelectLanguage";
import { FormattedMessage } from "react-intl";
import { RiTwitterXLine } from "react-icons/ri";

export default function HomePage(props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showContacts, setShowContacts] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const slides = [{ type: "video", src: solarVideo2 }];

  useEffect(() => {
    AOS.init({ duration: 1250, once: true });
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const inject = (src) =>
      new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) return resolve();
        const s = document.createElement("script");
        s.src = src;
        s.defer = true;
        s.onload = resolve;
        s.onerror = reject;
        document.body.appendChild(s);
      });

    inject("https://example.invalid")
      .then(() =>
        inject("https://example.invalid"),
      )
      .catch(() => {});
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const menuItems = [
    { id: "ballina", to: "/" },
    { id: "rreth-nesh", href: "/aboutus" },
    { id: "produktet", href: "/products" },
    { id: "projektet", href: "/projects" },
    { id: "lajmet-e-fundit", to: "/blog" },
  ];

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDarkMode ? "bg-[#050505] text-white" : "bg-[#f1f1ee] text-black"
      }`}
    >
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? isDarkMode
              ? "backdrop-blur-sm bg-black/30 border-b border-white/10 shadow-lg text-white"
              : "backdrop-blur-sm bg-white/20 border-b border-white/30 shadow-lg text-black"
            : isDarkMode
              ? "text-white"
              : "text-black"
        }`}
      >
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <img
                src={scrolled ? logoRed : logoWhite}
                alt="JV Group"
                className="h-72 w-auto lg:h-80 pt-8 pb-6 xl:h-h-80 transition-all duration-500"
              />
            </Link>

            <div className="flex items-center gap-3">
              <SelectLanguage variant="navbar" />

              <button
                onClick={() => setIsDarkMode((prev) => !prev)}
                className="inline-flex bg-red-600 text-white items-center gap-2 rounded-full border border-2 border-red-600 w-10 h-10 flex items-center justify-center text-xs uppercase tracking-wide"
              >
                {isDarkMode ? (
                  <FaSun className="text-xl" style={{ color: "white" }} />
                ) : (
                  <FaMoon className="text-sm" style={{ color: "white" }} />
                )}
              </button>

              <div
                className="relative flex items-center gap-4"
                onMouseEnter={() => !isMobile && setOpen(true)}
                onMouseLeave={() => !isMobile && setOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => isMobile && setOpen((v) => !v)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-red-600 text-black transition"
                  aria-label="Menu"
                  aria-expanded={open}
                >
                  <RxHamburgerMenu size={28} className="text-[#f1f1ee]" />
                </button>

                <div
                  className={`absolute right-0 top-[40px] origin-top-right rounded-xl
                  ${
                    isDarkMode
                      ? "bg-[#0f0f10] text-white border-white/10"
                      : "bg-[#f1f1ee] text-black border-white/40"
                  }
                  backdrop-blur-md border shadow-lg transition-all duration-200 ease-out
                  ${
                    open
                      ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                      : "opacity-0 -translate-y-2 scale-95 pointer-events-none"
                  }`}
                  onMouseEnter={() => !isMobile && setOpen(true)}
                  onMouseLeave={() => !isMobile && setOpen(false)}
                >
                  <div
                    className={`w-[260px] px-4 py-3 space-y-2 ${
                      isDarkMode ? "text-white" : "text-black"
                    }`}
                  >
                    {menuItems.map((item) =>
                      item.to ? (
                        <Link
                          key={item.id}
                          to={item.to}
                          onClick={() => isMobile && setOpen(false)}
                          className={`block rounded-md px-3 py-2 text-sm font-medium ${
                            isDarkMode
                              ? "hover:bg-white/10"
                              : "hover:bg-black/10"
                          }`}
                        >
                          <FormattedMessage id={item.id} />
                        </Link>
                      ) : (
                        <a
                          key={item.id}
                          href={item.href}
                          onClick={() => isMobile && setOpen(false)}
                          className={`block rounded-md px-3 py-2 text-sm font-medium ${
                            isDarkMode
                              ? "hover:bg-white/10"
                              : "hover:bg-black/10"
                          }`}
                        >
                          <FormattedMessage id={item.id} />
                        </a>
                      ),
                    )}

                    <a
                      href="/contact"
                      onClick={() => isMobile && setOpen(false)}
                      className="block rounded-md px-3 py-2 text-sm font-semibold bg-[#EE3F3A] text-white hover:bg-[#d63732]"
                    >
                      <FormattedMessage id="contact-us" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <HeroSection
        slides={slides}
        activeIndex={activeIndex}
        handlePrev={handlePrev}
        handleNext={handleNext}
      />

      <ServiceSection />
      <Testimonials isDarkMode={isDarkMode} />

      <footer
        className={`py-4 transition-colors duration-300 ${
          isDarkMode ? "bg-[#1E1E1E] text-white" : "bg-[#4B4B4D] text-white"
        }`}
      >
        <div
          className="
          mx-auto px-6 lg:px-8
          grid gap-10
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-[1fr_2fr_1fr_1fr]
        "
        >
          <div className="pl:0 lg:pl-14">
            <img
              src={logoWhite1}
              alt="JV Group"
              className="mb-4 pt-5 w-48 h-auto"
            />
            <p className="font-roboto text-3xl xl:text-4xl leading-tight max-w-xs">
              <FormattedMessage id="drite-dhe-diell" />
            </p>
          </div>

          <div>
            <div className="rounded-2xl overflow-hidden border border-white/10 shadow-lg">
              <iframe
                title="JV Group Location"
                src="https://example.invalid"
                width="100%"
                height="220"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block"
              />
            </div>
          </div>

          <div className="sm:pl-0 pl-0 lg:pl-16">
            <h4 className="font-semibold text-lg mb-4">
              <FormattedMessage id="linke-te-shpejta" />
            </h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>
                <Link to="/" className="hover:text-[#EE3F3A]">
                  <FormattedMessage id="ballina" />
                </Link>
              </li>
              <li>
                <a href="/products" className="hover:text-[#EE3F3A]">
                  <FormattedMessage id="produktet" />
                </a>
              </li>
              <li>
                <a href="/projects" className="hover:text-[#EE3F3A]">
                  <FormattedMessage id="projektet" />
                </a>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#EE3F3A]">
                  <FormattedMessage id="kontaktet" />
                </Link>
              </li>
            </ul>

            <div className="mt-5">
              <SelectLanguage variant="footer" />
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">
              <FormattedMessage id="kontakti" />
            </h4>

            <ul className="space-y-4 text-gray-300 text-sm">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1" />
                <a
                  href="https://example.invalid"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#EE3F3A]"
                >
                  <FormattedMessage id="adresa-kosove" />
                </a>
              </li>

              <li className="flex items-start gap-3">
                <FaPhoneAlt className="mt-1" />
                <a href="tel:+000000000 000 000" className="hover:text-[#EE3F3A]">
                  <FormattedMessage id="telefoni" />: +000 000 000
                </a>
              </li>

              <li className="flex items-start gap-3">
                <FaEnvelope className="mt-1" />
                <a
                  href="mailto:portfolio@example.invalid"
                  className="hover:text-[#EE3F3A]"
                >
                  <FormattedMessage id="email" />: portfolio@example.invalid
                </a>
              </li>
            </ul>
            <div className="mt-6 flex gap-4 text-2xl">
              <a
                href="https://example.invalid"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#EE3F3A]"
              >
                <FaFacebook />
              </a>

              <a
                href="https://example.invalid"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#EE3F3A]"
              >
                <FaInstagram />
              </a>

              <a
                href="https://example.invalid"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#EE3F3A]"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://example.invalid"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#EE3F3A]"
              >
                <FaTiktok />
              </a>
              <a
                href="https://example.invalid"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#EE3F3A]"
              >
                <RiTwitterXLine />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-3 text-center text-xs text-gray-300/80">
          <FormattedMessage
            id="footer-copyright"
            values={{ year: new Date().getFullYear() }}
          />
        </div>
      </footer>

      <div className="fixed left-14 bottom-7 z-50 flex flex-col items-start gap-3">
        {showContacts && (
          <div className="mb-0 flex flex-col gap-2 ml-1">
            <a
              href="https://example.invalid"
              target="_blank"
              rel="noopener noreferrer"
              className="h-12 w-12 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
              aria-label="WhatsApp"
            >
              <FaWhatsapp className="text-white text-2xl" />
            </a>

            <a
              href="viber://chat?number=%2B38344666327"
              className="h-12 w-12 rounded-full bg-[#7360F2] flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
              aria-label="Viber"
            >
              <FaViber className="text-white text-2xl" />
            </a>
          </div>
        )}

        <button
          onClick={() => setShowContacts((v) => !v)}
          className="h-14 w-14 rounded-full bg-[#DC2626] flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
          aria-label="Kontaktet"
        >
          <FaComments className="text-white text-3xl" />
        </button>

        <style>{`
          .o_livechat_button, .o-im-livechat, .o_livechat_widget, .o_livechat {
            right: 18px !important;
            bottom: 96px !important;
            z-index: 60 !important;
          }
          @media (max-width: 640px) {
            .o_livechat_button, .o-im-livechat, .o_livechat_widget, .o_livechat {
              right: 14px !important;
              bottom: 92px !important;
            }
          }
        `}</style>
      </div>
    </div>
  );
}
