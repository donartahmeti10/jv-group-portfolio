
const portfolioFetch = async (..._args) => { throw new Error('Network disabled in this source snapshot.'); };
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const logoWhite = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const logoRed = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const logoWhite1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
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
  FaPhone,
  FaTiktok,
  FaClock,
  FaArrowRight,
} from "react-icons/fa";
import { RiTwitterXLine } from "react-icons/ri";
import SelectLanguage from "./SelectLanguage/SelectLanguage";
import { FormattedMessage } from "react-intl";

const ContactPage = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showContacts, setShowContacts] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [result, setResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const product = params.get("product");

  const menuItems = [
    { id: "nav-home", label: <FormattedMessage id="nav-home" />, to: "/" },
    {
      id: "nav-about",
      label: <FormattedMessage id="nav-about" />,
      href: "/aboutus",
    },
    {
      id: "nav-products",
      label: <FormattedMessage id="nav-products" />,
      href: "/products",
    },
    {
      id: "nav-projects",
      label: <FormattedMessage id="nav-projects" />,
      href: "/projects",
    },
    { id: "nav-blog", label: <FormattedMessage id="nav-blog" />, to: "/blog" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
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
      .catch((error) => {
        console.error("Livechat failed to load:", error);
      });
  }, []);

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    setIsSubmitting(true);
    setResult("Sending...");

    try {
      const formData = new FormData(form);

      const response = await portfolioFetch("https://example.invalid", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult("Form submitted successfully.");
        form.reset();
      } else {
        console.error("Web3Forms error:", data);
        setResult(data.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Submit error:", error);
      setResult("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 flex flex-col ${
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
                className="h-72 w-auto lg:h-80 pt-8 pb-6 xl:h-80 transition-all duration-500"
              />
            </Link>

            <div className="flex items-center gap-3">
              <SelectLanguage variant="navbar" />

              <button
                onClick={() => setIsDarkMode((prev) => !prev)}
                className="inline-flex bg-red-600 text-white items-center gap-2 rounded-full border-2 border-red-600 w-10 h-10 justify-center text-xs uppercase tracking-wide"
              >
                {isDarkMode ? (
                  <FaSun className="text-xl text-white" />
                ) : (
                  <FaMoon className="text-sm text-white" />
                )}
              </button>

              <div
                className="relative flex items-center gap-4"
                onMouseEnter={() => !isMobile && setOpen(true)}
                onMouseLeave={() => !isMobile && setOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setOpen((v) => !v)}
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
                          onClick={() => setOpen(false)}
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
                          key={item.id}
                          href={item.href}
                          onClick={() => setOpen(false)}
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
                      onClick={() => setOpen(false)}
                      className="block rounded-md px-3 py-2 text-sm font-semibold bg-[#EE3F3A] text-white hover:bg-[#d63732]"
                    >
                      <FormattedMessage id="nav-contact-cta" />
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
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 text-center text-white max-w-4xl px-6">
            <h1 className="text-5xl xl:text-6xl font-bold mb-6">
              <FormattedMessage id="contact-hero-title" />
            </h1>
            <p className="text-xl text-gray-200">
              <FormattedMessage id="contact-hero-subtitle" />
            </p>
          </div>
        </section>

        <section
          id="quote"
          className={`py-20 sm:py-22 overflow-hidden transition-colors duration-300 ${
            isDarkMode
              ? "bg-[#050505] text-white"
              : "bg-[#f1f1ee] text-gray-800"
          }`}
        >
          <div className="mx-auto w-full px-5 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-start gap-12">
              <div className="md:w-1/2">
                <p className="uppercase inline-block rounded-full bg-[#EE3F3A]/10 text-[#EE3F3A] px-4 py-2 text-[13px] font-semibold tracking-wider">
                  <FormattedMessage id="contact-badge" />
                </p>

                <h2
                  className={`font-bold text-3xl sm:text-4xl md:text-5xl leading-tight mb-4 mt-3 ${
                    isDarkMode ? "text-white" : "text-[#4B4B4D]"
                  }`}
                >
                  <FormattedMessage id="contact-title" />
                </h2>

                <p
                  className={`mb-8 max-w-md ${
                    isDarkMode ? "text-gray-300" : "text-[#4B4B4D]/75"
                  }`}
                >
                  <FormattedMessage id="contact-desc" />
                </p>

                <div className="space-y-6 mt-10">
                  <div className="flex items-center gap-5">
                    <div className="h-14 w-14 flex items-center justify-center rounded-xl bg-[#EE3F3A]/10 text-[#EE3F3A] text-xl">
                      <FaEnvelope />
                    </div>
                    <div>
                      <p
                        className={`text-sm ${
                          isDarkMode ? "text-gray-400" : "text-[#4B4B4D]/60"
                        }`}
                      >
                        <FormattedMessage id="contact-email-label" />
                      </p>
                      <a
                        href="mailto:portfolio@example.invalid"
                        className={`text-lg font-semibold hover:text-[#EE3F3A] ${
                          isDarkMode ? "text-white" : "text-[#4B4B4D]"
                        }`}
                      >
                        portfolio@example.invalid
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-5">
                    <div className="h-14 w-14 flex items-center justify-center rounded-xl bg-[#EE3F3A]/10 text-[#EE3F3A] text-xl">
                      <FaPhone />
                    </div>
                    <div>
                      <p
                        className={`text-sm ${
                          isDarkMode ? "text-gray-400" : "text-[#4B4B4D]/60"
                        }`}
                      >
                        <FormattedMessage id="contact-phone-label" />
                      </p>
                      <a
                        href="tel:+000000000 000 000"
                        className={`text-lg font-semibold hover:text-[#EE3F3A] ${
                          isDarkMode ? "text-white" : "text-[#4B4B4D]"
                        }`}
                      >
                        +000 000 000
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-5">
                    <div className="h-14 w-14 flex items-center justify-center rounded-xl bg-[#EE3F3A]/10 text-[#EE3F3A] text-xl">
                      <FaMapMarkerAlt />
                    </div>
                    <div>
                      <p
                        className={`text-sm ${
                          isDarkMode ? "text-gray-400" : "text-[#4B4B4D]/60"
                        }`}
                      >
                        <FormattedMessage id="contact-address-label" />
                      </p>
                      <a
                        href="https://example.invalid"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`text-lg font-semibold hover:text-[#EE3F3A] ${
                          isDarkMode ? "text-white" : "text-[#4B4B4D]"
                        }`}
                      >
                        <FormattedMessage id="contact-address-value" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-5">
                    <div className="h-14 w-14 flex items-center justify-center rounded-xl bg-[#EE3F3A]/10 text-[#EE3F3A] text-xl">
                      <FaClock />
                    </div>
                    <div>
                      <p
                        className={`text-sm ${
                          isDarkMode ? "text-gray-400" : "text-[#4B4B4D]/60"
                        }`}
                      >
                        <FormattedMessage id="contact-hours-label" />
                      </p>
                      <p
                        className={`text-lg font-semibold ${
                          isDarkMode ? "text-white" : "text-[#4B4B4D]"
                        }`}
                      >
                        <FormattedMessage id="contact-hours-value" />
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="md:w-1/2 w-full">
                <div
                  className={`rounded-2xl shadow-lg p-8 sm:p-10 transition-colors duration-300 ${
                    isDarkMode
                      ? "bg-[#050505] border border-gray-700"
                      : "bg-white"
                  }`}
                >
                  {product && (
                    <h3 className="text-2xl font-bold mb-6 text-[#EE3F3A]">
                      Ofertë për {decodeURIComponent(product)}
                    </h3>
                  )}

                  <form onSubmit={onSubmit} className="space-y-5">
                    <input
                      type="hidden"
                      name="access_key"
                      value="eac628ea-3b78-458e-a30a-225b561e7223"
                    />
                    <input
                      type="hidden"
                      name="subject"
                      value="New JV Group Contact Form Submission"
                    />
                    <input
                      type="hidden"
                      name="from_name"
                      value="JV Group Website"
                    />
                    <input type="hidden" name="replyto" value="email" />

                    <div className="flex flex-col gap-1">
                      <label
                        className={`text-sm font-medium ${
                          isDarkMode ? "text-gray-200" : "text-[#4B4B4D]"
                        }`}
                      >
                        <FormattedMessage id="contact-form-name-label" />
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        className={`w-full rounded-md border px-4 py-3 text-sm focus:border-[#EE3F3A] focus:outline-none ${
                          isDarkMode
                            ? "border-gray-700 bg-[#050505] text-white placeholder:text-gray-500"
                            : "border-gray-300 text-gray-800"
                        }`}
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label
                        className={`text-sm font-medium ${
                          isDarkMode ? "text-gray-200" : "text-[#4B4B4D]"
                        }`}
                      >
                        <FormattedMessage id="contact-form-email-label" />
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        className={`w-full rounded-md border px-4 py-3 text-sm focus:border-[#EE3F3A] focus:outline-none ${
                          isDarkMode
                            ? "border-gray-700 bg-[#050505] text-white placeholder:text-gray-500"
                            : "border-gray-300 text-gray-800"
                        }`}
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label
                        className={`text-sm font-medium ${
                          isDarkMode ? "text-gray-200" : "text-[#4B4B4D]"
                        }`}
                      >
                        <FormattedMessage id="contact-form-field-label" />
                      </label>
                      <select
                        name="lloji"
                        required
                        className={`w-full rounded-md border px-4 py-3 text-sm focus:border-[#EE3F3A] focus:outline-none ${
                          isDarkMode
                            ? "border-gray-700 bg-[#050505] text-gray-200"
                            : "border-gray-300 text-[#4B4B4D]/70"
                        }`}
                        defaultValue=""
                      >
                        <option value="" disabled>
                          <FormattedMessage id="contact-form-field-placeholder" />
                        </option>
                        <option value="rezidenciale">
                          <FormattedMessage id="contact-form-field-residential" />
                        </option>
                        <option value="komerciale">
                          <FormattedMessage id="contact-form-field-commercial" />
                        </option>
                        <option value="industriale">
                          <FormattedMessage id="contact-form-field-industrial" />
                        </option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label
                        className={`text-sm font-medium ${
                          isDarkMode ? "text-gray-200" : "text-[#4B4B4D]"
                        }`}
                      >
                        <FormattedMessage id="contact-form-phone-label" />
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        className={`w-full rounded-md border px-4 py-3 text-sm focus:border-[#EE3F3A] focus:outline-none ${
                          isDarkMode
                            ? "border-gray-700 bg-[#050505] text-white placeholder:text-gray-500"
                            : "border-gray-300 text-gray-800"
                        }`}
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label
                        className={`text-sm font-medium ${
                          isDarkMode ? "text-gray-200" : "text-[#4B4B4D]"
                        }`}
                      >
                        <FormattedMessage id="contact-form-message-label" />
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        defaultValue={
                          product
                            ? `Interesohem për ${decodeURIComponent(product)}`
                            : ""
                        }
                        className={`w-full rounded-md border px-4 py-3 text-sm resize-none focus:border-[#EE3F3A] focus:outline-none ${
                          isDarkMode
                            ? "border-gray-700 bg-[#050505] text-white placeholder:text-gray-500"
                            : "border-gray-300 text-gray-800"
                        }`}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`mt-2 inline-flex items-center gap-3 justify-center rounded-md px-6 py-3 text-white font-semibold shadow-md transition ${
                        isSubmitting
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-[#EE3F3A] hover:bg-[#d73833]"
                      }`}
                    >
                      <span>
                        {isSubmitting ? (
                          "Sending..."
                        ) : (
                          <FormattedMessage id="contact-form-submit" />
                        )}
                      </span>
                      {!isSubmitting && <FaArrowRight className="text-white" />}
                    </button>

                    <span
                      className={`block text-center mt-2 text-sm ${
                        result === "Form submitted successfully."
                          ? "text-green-500"
                          : result && result !== "Sending..."
                            ? "text-red-500"
                            : isDarkMode
                              ? "text-gray-300"
                              : "text-gray-600"
                      }`}
                    >
                      {result}
                    </span>
                  </form>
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
              <FormattedMessage id="footer-slogan" />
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
              <FormattedMessage id="footer-quicklinks-title" />
            </h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>
                <Link to="/" className="hover:text-[#EE3F3A]">
                  <FormattedMessage id="nav-home" />
                </Link>
              </li>
              <li>
                <a href="/products" className="hover:text-[#EE3F3A]">
                  <FormattedMessage id="nav-products" />
                </a>
              </li>
              <li>
                <a href="/projects" className="hover:text-[#EE3F3A]">
                  <FormattedMessage id="nav-projects" />
                </a>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#EE3F3A]">
                  <FormattedMessage id="nav-contact" />
                </Link>
              </li>
            </ul>

            <div className="mt-5">
              <SelectLanguage variant="footer" />
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">
              <FormattedMessage id="footer-contact-title" />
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
                  <FormattedMessage id="contact-address-value" />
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
          &copy; {new Date().getFullYear()} JV Group.{" "}
          <FormattedMessage id="footer-rights" />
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

export default ContactPage;