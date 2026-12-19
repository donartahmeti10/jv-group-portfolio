import React, { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
const logoWhite = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const logoRed = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const logoWhite1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaSun,
  FaMoon,
  FaTiktok,
  FaWhatsapp,
  FaViber,
  FaComments,
  FaTimes,
} from "react-icons/fa";
import { RxHamburgerMenu } from "react-icons/rx";
const heroImg = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const img1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const img2 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const img3 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const img4 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const img5 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const img6 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
import SelectLanguage from "./SelectLanguage/SelectLanguage";
import { FormattedMessage } from "react-intl";
import { RiTwitterXLine } from "react-icons/ri";

const posts = [
  {
    image: img1,
    titleId: "blog-post-1-title",
    descId: "blog-post-1-desc",
    dateId: "blog-post-1-date",
    categoryId: "blog-post-1-category",
    featured: true,
    contentId: "blog-post-1-content",
  },
  {
    image: img2,
    titleId: "blog-post-2-title",
    descId: "blog-post-2-desc",
    dateId: "blog-post-2-date",
    categoryId: "blog-post-2-category",
    featured: true,
    contentId: "blog-post-2-content",
  },
  {
    image: img3,
    titleId: "blog-post-3-title",
    descId: "blog-post-3-desc",
    dateId: "blog-post-3-date",
    categoryId: "blog-post-3-category",
    featured: false,
    contentId: "blog-post-3-content",
  },
  {
    image: img4,
    titleId: "blog-post-4-title",
    descId: "blog-post-4-desc",
    dateId: "blog-post-4-date",
    categoryId: "blog-post-4-category",
    featured: false,
    contentId: "blog-post-4-content",
  },
  {
    image: img5,
    titleId: "blog-post-5-title",
    descId: "blog-post-5-desc",
    dateId: "blog-post-5-date",
    categoryId: "blog-post-5-category",
    featured: false,
    contentId: "blog-post-5-content",
  },
  {
    image: img6,
    titleId: "blog-post-6-title",
    descId: "blog-post-6-desc",
    dateId: "blog-post-6-date",
    categoryId: "blog-post-6-category",
    featured: false,
    contentId: "blog-post-6-content",
  },
];

export default function BlogPage() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showContacts, setShowContacts] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const [selectedPost, setSelectedPost] = useState(null);

  const menuItems = [
    { label: "Ballina", to: "/" },
    { label: "Rreth Nesh", href: "/aboutus" },
    { label: "Produktet", href: "/products" },
    { label: "Projektet", href: "/projects" },
    { label: "Lajmet e fundit", to: "/blog" },
  ];

  useEffect(() => {
    document.body.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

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
    const onScroll = () => setScrolled(window.scrollY > 20);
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

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedPost(null);
    };
    if (selectedPost) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedPost]);

  useEffect(() => {
    if (!selectedPost) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [selectedPost]);

  const pageBg = isDarkMode
    ? "bg-[#050505] text-white"
    : "bg-[#f1f1ee] text-black";
  const sectionBg = isDarkMode ? "bg-[#050505]" : "bg-[#f1f1ee]";
  const featuredDesc = isDarkMode ? "text-white/80" : "text-gray-200";

  const featuredPosts = useMemo(() => posts.filter((p) => p.featured), []);
  const normalPosts = useMemo(() => posts.filter((p) => !p.featured), []);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 flex flex-col ${pageBg}`}
    >
      {selectedPost && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/70 overflow-y-auto"
          onMouseDown={() => setSelectedPost(null)}
        >
          <div
            onMouseDown={(e) => e.stopPropagation()}
            className={`relative w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border border-red-600 flex flex-col max-h-[90vh] ${
              isDarkMode ? "bg-[#0f0f10] text-white" : "bg-white text-black"
            }`}
          >
            <button
              onClick={() => setSelectedPost(null)}
              className="absolute right-4 top-4 z-10 h-11 w-11 rounded-full bg-red-600 text-white grid place-items-center hover:bg-red-700 transition shadow-lg"
              aria-label="Close"
            >
              <FaTimes />
            </button>

            <div className="relative aspect-[16/9] min-h-[200px] border-b border-red-600 flex-shrink-0">
              <img
                src={selectedPost.image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />

              <div className="absolute bottom-5 left-5 right-5">
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="bg-white/15 text-white text-[12px] px-3 py-1 rounded-full border border-white/20">
                    <FormattedMessage id={selectedPost.categoryId} />
                  </span>

                  {!!selectedPost.dateId && (
                    <span className="bg-white/15 text-white text-[12px] px-3 py-1 rounded-full border border-white/20">
                      <FormattedMessage id={selectedPost.dateId} />
                    </span>
                  )}
                </div>

                <h2 className="text-white font-bold text-3xl leading-tight">
                  <FormattedMessage id={selectedPost.titleId} />
                </h2>

                <p className={`mt-2 ${featuredDesc}`}>
                  <FormattedMessage id={selectedPost.descId} />
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto flex-grow">
              <h3 className="font-bold text-lg mb-3">
                <FormattedMessage id="blog-details-title" />
              </h3>

              <div
                className={`whitespace-pre-line leading-relaxed text-sm sm:text-[15px] ${
                  isDarkMode ? "text-white/85" : "text-gray-700"
                }`}
              >
                <FormattedMessage
                  id={selectedPost.contentId}
                  values={{ br: <br /> }}
                />
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setSelectedPost(null)}
                  className={`flex-1 rounded-xl py-3 font-semibold transition ${
                    isDarkMode
                      ? "bg-white/10 hover:bg-white/15"
                      : "bg-black/5 hover:bg-black/10"
                  }`}
                >
                  <FormattedMessage id="blog-modal-close" />
                </button>

                <Link
                  to="/contact"
                  className="flex-1 rounded-xl py-3 font-semibold text-center bg-[#EE3F3A] text-white hover:bg-[#d63732] transition"
                >
                  <FormattedMessage id="blog-modal-cta" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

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
                  className={`absolute right-0 top-[40px] origin-top-right rounded-xl ${
                    isDarkMode
                      ? "bg-[#0f0f10] text-white border-white/10"
                      : "bg-[#f1f1ee] text-black border-white/40"
                  } backdrop-blur-md border shadow-lg transition-all duration-200 ease-out ${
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
                      Na Kontaktoni
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-16">
        <section
          className="relative h-[40vh] flex items-center justify-center"
          style={{
            backgroundImage: `url(${heroImg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 text-center text-white max-w-4xl px-6">
            <h1 className="text-5xl xl:text-7xl font-bold mb-6">
              <FormattedMessage id="lajmet-e-fundit" />
            </h1>
            <p className="text-xl text-gray-200">
              <FormattedMessage id="blog-hero-subtitle" />
            </p>
          </div>
        </section>
        <section
          className={`max-w-[3300px] mx-auto px-6 py-6 grid md:grid-cols-2 gap-12 ${sectionBg}`}
        >
          {featuredPosts.map((post, i) => (
            <button
              type="button"
              key={i}
              onClick={() => setSelectedPost(post)}
              className="text-left relative border border-red-600 rounded-3xl overflow-hidden shadow-xl group"
            >
              <img
                src={post.image}
                alt=""
                className="h-[500px] w-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40" />
              <div className="absolute bottom-8 left-8 text-white max-w-xl">
                <span className="uppercase text-sm opacity-80">
                  <FormattedMessage id={post.categoryId} />
                </span>
                <h2 className="text-3xl font-bold mt-2">
                  <FormattedMessage id={post.titleId} />
                </h2>
                <p className={`mt-2 ${featuredDesc}`}>
                  <FormattedMessage id={post.descId} />
                </p>
              </div>
            </button>
          ))}
        </section>
        <section
          className={`max-w-[3300px] mx-auto px-6 pb-32 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 3xl:grid-cols-5 gap-10 ${sectionBg}`}
        >
          {normalPosts.map((post, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSelectedPost(post)}
              className="block text-left relative rounded-3xl overflow-hidden shadow-xl group"
            >
              <div className="relative h-[500px] w-full overflow-hidden">
                <img
                  src={post.image}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40" />
              <div className="absolute bottom-8 left-8 text-white max-w-xl">
                <span className="uppercase text-sm opacity-80">
                  <FormattedMessage id={post.categoryId} />
                </span>
                <h2 className="text-3xl font-bold mt-2">
                  <FormattedMessage id={post.titleId} />
                </h2>
                <p className={`mt-2 ${featuredDesc}`}>
                  <FormattedMessage id={post.descId} />
                </p>
              </div>
            </button>
          ))}
        </section>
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
        ={" "}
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
      </main>
    </div>
  );
}
