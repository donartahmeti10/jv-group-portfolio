import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const logoWhite = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const logoRed = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const logoWhite1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const img1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const img2 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const img4 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

const heroImg = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

import { RxHamburgerMenu } from "react-icons/rx";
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
  FaLeaf,
  FaCog,
  FaUsers,
  FaHandshake,
  FaLightbulb,
  FaAward,
  FaBolt,
  FaCertificate,
  FaRocket,
  FaCheck,
} from "react-icons/fa";
import { GiSolarPower } from "react-icons/gi";
import AOS from "aos";
import "aos/dist/aos.css";
import OurPartners from "./OurPartners";
import SelectLanguage from "./SelectLanguage/SelectLanguage";
import { FormattedMessage } from "react-intl";
import { RiTwitterXLine } from "react-icons/ri";

const AboutUs = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showContacts, setShowContacts] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 900, once: true, offset: 50 });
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1024px)");
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const menuItems = [
    { label: "Ballina", to: "/" },
    { label: "Rreth Nesh", href: "/aboutus" },
    { label: "Produktet", href: "/products" },
    { label: "Projektet", href: "/projects" },
    { label: "Lajmet e fundit", to: "/blog" },
  ];

  const stats = [
    { value: "20+", labelId: "about-stat-1", icon: <FaAward /> },
    { value: "100+", labelId: "about-stat-2", icon: <GiSolarPower /> },
    { value: "150k+", labelId: "about-stat-3", icon: <FaBolt /> },
    { value: "10+", labelId: "about-stat-4", icon: <FaUsers /> },
  ];

  const values = [
    {
      icon: <FaCog />,
      titleId: "about-value-1-title",
      descId: "about-value-1-desc",
    },
    {
      icon: <FaLightbulb />,
      titleId: "about-value-2-title",
      descId: "about-value-2-desc",
    },
    {
      icon: <FaLeaf />,
      titleId: "about-value-3-title",
      descId: "about-value-3-desc",
    },
    {
      icon: <GiSolarPower />,
      titleId: "about-value-4-title",
      descId: "about-value-4-desc",
    },
    {
      icon: <FaUsers />,
      titleId: "about-value-5-title",
      descId: "about-value-5-desc",
    },
    {
      icon: <FaHandshake />,
      titleId: "about-value-6-title",
      descId: "about-value-6-desc",
    },
  ];

  const highlights = [
    "about-highlight-1",
    "about-highlight-2",
    "about-highlight-3",
    "about-highlight-4",
  ];

  const timeline = [
    {
      year: "1990",
      titleId: "about-timeline-1990-title",
      descId: "about-timeline-1990-desc",
      icon: <FaRocket />,
    },
    {
      year: "2000",
      titleId: "about-timeline-2000-title",
      descId: "about-timeline-2000-desc",
      icon: <FaHandshake />,
    },
    {
      year: "2010",
      titleId: "about-timeline-2010-title",
      descId: "about-timeline-2010-desc",
      icon: <FaCertificate />,
    },
    {
      year: "2020",
      titleId: "about-timeline-2020-title",
      descId: "about-timeline-2020-desc",
      icon: <FaLightbulb />,
    },
    {
      year: "2023",
      titleId: "about-timeline-2023-title",
      descId: "about-timeline-2023-desc",
      icon: <FaAward />,
    },
  ];

  return (
    <div
      className={`min-h-screen overflow-hidden transition-colors duration-300 flex flex-col ${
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
                          key={item.label}
                          to={item.to}
                          onClick={() => isMobile && setOpen(false)}
                          className={`block rounded-md px-3 py-2 text-sm font-medium ${
                            isDarkMode
                              ? "hover:bg-white/10"
                              : "hover:bg-black/10"
                          }`}
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <a
                          key={item.label}
                          href={item.href}
                          onClick={() => isMobile && setOpen(false)}
                          className={`block rounded-md px-3 py-2 text-sm font-medium ${
                            isDarkMode
                              ? "hover:bg-white/10"
                              : "hover:bg-black/10"
                          }`}
                        >
                          {item.label}
                        </a>
                      ),
                    )}

                    <a
                      href="/contact"
                      onClick={() => isMobile && setOpen(false)}
                      className="block rounded-md px-3 py-2 text-sm font-semibold bg-[#EE3F3A] text-white hover:bg-[#d63732]"
                    >
                      <FormattedMessage id="nav-contact" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 pt-16">
        <section
          className="relative h-[40vh] flex items-center justify-center"
          style={{
            backgroundImage: `url(${heroImg})`,
            backgroundSize: "cover",
            backgroundPosition: "bottom",
          }}
        >
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative z-10 text-center text-white px-6">
            <h1 className="text-5xl xl:text-6xl font-bold mb-6">
              <FormattedMessage id="about-hero-title" />
            </h1>
            <p className="text-xl text-gray-200">
              <FormattedMessage id="about-hero-subtitle" />
            </p>
          </div>
        </section>

        <section className="py-14 lg:py-20 px-4 sm:px-6 lg:px-10">
          <div className="mx-auto space-y-10">
            {/* BLOCK 1 */}
            <div data-aos="fade-up" className="rounded-[28px] p-6 md:p-10">
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5">
                  <div className="relative overflow-hidden rounded-[26px] h-[280px] md:h-[320px]">
                    <img
                      src={img1}
                      alt="Panele diellore dhe sisteme fotovoltaike - JV Group"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <h2 className="text-1xl xl:text-3xl font-bold mb-6 mt-5 max-w-2xl">
                    <FormattedMessage id="about-block1-title" />
                  </h2>

                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      isDarkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    <FormattedMessage id="about-block1-desc" />
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href="/contact"
                      className="px-6 py-3 rounded-full bg-red-600 text-white font-semibold hover:bg-red-700 transition"
                    >
                      <FormattedMessage id="about-cta-contact" />
                    </a>
                    <a
                      href="/projects"
                      className={`px-6 py-3 rounded-full border font-semibold transition ${
                        isDarkMode
                          ? "border-white/15 text-white"
                          : "border-black/10 text-black hover:bg-black/5"
                      }`}
                    >
                      <FormattedMessage id="about-cta-projects" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* BLOCK 2 */}
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div
                data-aos="fade-right"
                className="lg:col-span-7 rounded-[28px] p-6 md:p-10 border shadow-sm"
              >
                <div className="text-xs font-semibold tracking-wide text-gray-500">
                  <FormattedMessage id="about-section-commitment-kicker" />
                </div>

                <h3 className="mt-3 text-3xl font-bold">
                  <FormattedMessage id="about-section-commitment-title" />
                </h3>

                <p
                  className={`mt-4 text-sm leading-relaxed ${
                    isDarkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  <FormattedMessage id="about-section-commitment-desc" />
                </p>

                <div className="mt-6">
                  <a
                    href="/contact"
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${
                      isDarkMode
                        ? "border border-white/10"
                        : "bg-gray-900 text-white hover:bg-black"
                    }`}
                  >
                    <FormattedMessage id="about-cta-contact" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                {[
                  {
                    icon: <FaAward />,
                    titleId: "about-card-quality-title",
                    descId: "about-card-quality-desc",
                  },
                  {
                    icon: <FaUsers />,
                    titleId: "about-card-community-title",
                    descId: "about-card-community-desc",
                  },
                  {
                    icon: <FaLeaf />,
                    titleId: "about-card-sustainability-title",
                    descId: "about-card-sustainability-desc",
                  },
                ].map((it, i) => (
                  <div
                    key={i}
                    data-aos="fade-left"
                    data-aos-delay={i * 80}
                    className={`rounded-[22px] p-5 border shadow-sm ${
                      isDarkMode ? "border-white/10" : "border-gray-200"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="h-10 w-10 rounded-2xl bg-red-600/15 flex items-center justify-center text-red-600">
                        {it.icon}
                      </div>
                      <div>
                        <div className="font-bold">
                          <FormattedMessage id={it.titleId} />
                        </div>
                        <p
                          className={`mt-1 text-sm ${
                            isDarkMode ? "text-gray-300" : "text-gray-700"
                          }`}
                        >
                          <FormattedMessage id={it.descId} />
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* BLOCK 3 */}
            <div data-aos="fade-up" className="rounded-[28px] p-6 md:p-10">
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5">
                  <div className="relative overflow-hidden rounded-[26px] h-[260px] md:h-[300px]">
                    <img
                      src={img4}
                      alt="Instalime solare dhe energji e rinovueshme - JV Group"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="text-xs font-semibold tracking-wide text-gray-500">
                    <FormattedMessage id="about-section-mission-kicker" />
                  </div>

                  <h3 className="mt-3 text-3xl font-bold leading-tight">
                    <FormattedMessage id="about-section-mission-title" />
                  </h3>

                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      isDarkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    <FormattedMessage id="about-section-mission-desc" />
                  </p>

                  <div className="mt-6 grid sm:grid-cols-2 gap-3">
                    {highlights.slice(0, 4).map((id) => (
                      <div
                        key={id}
                        className={`flex items-start gap-3 rounded-2xl p-4 border ${
                          isDarkMode
                            ? "border-white/10"
                            : "bg-gray-50 border-gray-200"
                        }`}
                      >
                        <span className="mt-1 text-red-600">
                          <FaCheck />
                        </span>
                        <p
                          className={`text-sm ${
                            isDarkMode ? "text-gray-200" : "text-gray-700"
                          }`}
                        >
                          <FormattedMessage id={id} />
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <OurPartners isDarkMode={isDarkMode} />
            </div>

            {/* CTA IMAGE */}
            <div
              data-aos="fade-up"
              className="relative max-w-6xl m-auto flex items-center text-center overflow-hidden rounded-[28px] border shadow-sm"
            >
              <div className="absolute inset-0">
                <img
                  src={img2}
                  alt="E ardhme e gjelbër me panele diellore - JV Group"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/55" />
              </div>

              <div className="relative m-auto z-10 p-8 md:p-12">
                <h3 className="text-white text-3xl md:text-4xl font-bold max-w-3xl">
                  <FormattedMessage id="about-cta-banner-title" />
                </h3>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href="/contact"
                    className="px-6 py-3 rounded-full bg-red-600 text-white font-semibold hover:bg-red-700 transition shadow-sm"
                  >
                    <FormattedMessage id="about-cta-contact" />
                  </a>
                  <a
                    href="/projects"
                    className="px-6 py-3 rounded-full border border-white/20 text-white font-semibold transition"
                  >
                    <FormattedMessage id="about-cta-projects" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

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
              Dritë dhe Diell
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
            <h4 className="font-semibold text-lg mb-4">Linke të shpejta</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>
                <Link to="/" className="hover:text-[#EE3F3A]">
                  Ballina
                </Link>
              </li>
              <li>
                <a href="/products" className="hover:text-[#EE3F3A]">
                  Produktet
                </a>
              </li>
              <li>
                <a href="/projects" className="hover:text-[#EE3F3A]">
                  Projektet
                </a>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#EE3F3A]">
                  Kontaktet
                </Link>
              </li>
            </ul>

            <div className="mt-5">
              <SelectLanguage variant="footer" />
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Kontakti</h4>

            <ul className="space-y-4 text-gray-300 text-sm">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1" />
                <a
                  href="https://example.invalid"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#EE3F3A]"
                >
                  Kosovë: Prelez i Muhaxherëve, Ferizaj
                </a>
              </li>

              <li className="flex items-start gap-3">
                <FaPhoneAlt className="mt-1" />
                <a href="tel:+000000000 000 000" className="hover:text-[#EE3F3A]">
                  +000 000 000
                </a>
              </li>

              <li className="flex items-start gap-3">
                <FaEnvelope className="mt-1" />
                <a
                  href="mailto:portfolio@example.invalid"
                  className="hover:text-[#EE3F3A]"
                >
                  portfolio@example.invalid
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
          &copy; {new Date().getFullYear()} JV Group. Të gjitha të drejtat e
          rezervuara.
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
};

export default AboutUs;
