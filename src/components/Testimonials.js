import React, { useState, useEffect, useMemo } from "react";
import {
  FaQuoteLeft,
  FaStar,
  FaChevronLeft,
  FaChevronRight,
  FaTimes,
  FaCalendarAlt,
} from "react-icons/fa";
const bg = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

const img1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const img2 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const img3 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const img4 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const img5 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const img6 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

const project1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project5 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project6 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
import AboutHero from "./OurServices";
import CompareSlider from "./CompareSlider";
import { Link } from "react-router-dom";
import { FormattedMessage, useIntl } from "react-intl";

const PROJECTS_DATA = [
  {
    id: 1,
    title: "Kosova Model",
    subtitle: "Ferizaj, Kosovë",
    src: project1,
    city: "Ferizaj",
    system: "On Grid",
    capacityKW: "85",
    W: "",
    inverteri: "2 × 40kW",
  },
  {
    id: 2,
    title: "ALBAD",
    subtitle: "Prizren, Kosovë",
    src: project5,
    city: "Prizren",
    system: "Hybrid",
    capacityKW: "45",
    W: "",
    inverteri: "50kW",
  },
  {
    id: 3,
    title: "DIOR",
    subtitle: "Ferizaj, Kosovë",
    src: project6,
    city: "Ferizaj",
    system: "Hybrid",
    capacityKW: "62",
    W: "",
    inverteri: "3 × 20kW",
  },
];

const Arrow = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-4 w-4"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M5 12h14" />
    <path d="M13 5l7 7-7 7" />
  </svg>
);

export default function Testimonials({ isDarkMode }) {
  const intl = useIntl();

  const [newsScrollPosition, setNewsScrollPosition] = useState(0);
  const [testimonialScrollPosition, setTestimonialScrollPosition] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [query] = useState("");
  const [city] = useState("Të gjitha");

  const newsData = useMemo(
    () => [
      {
        key: "post-1",
        image: img1,
        title: intl.formatMessage({ id: "news-post-1-title" }),
        desc: intl.formatMessage({ id: "news-post-1-desc" }),
        date: intl.formatMessage({ id: "news-post-1-date" }),
      },
      {
        key: "post-2",
        image: img2,
        title: intl.formatMessage({ id: "news-post-2-title" }),
        desc: intl.formatMessage({ id: "news-post-2-desc" }),
        date: intl.formatMessage({ id: "news-post-2-date" }),
      },
      {
        key: "post-3",
        image: img3,
        title: intl.formatMessage({ id: "news-post-3-title" }),
        desc: intl.formatMessage({ id: "news-post-3-desc" }),
        date: intl.formatMessage({ id: "news-post-3-date" }),
      },
      {
        key: "post-4",
        image: img4,
        title: intl.formatMessage({ id: "news-post-4-title" }),
        desc: intl.formatMessage({ id: "news-post-4-desc" }),
        date: intl.formatMessage({ id: "news-post-4-date" }),
      },
      {
        key: "post-5",
        image: img5,
        title: intl.formatMessage({ id: "news-post-5-title" }),
        desc: intl.formatMessage({ id: "news-post-5-desc" }),
        date: intl.formatMessage({ id: "news-post-5-date" }),
      },
      {
        key: "post-6",
        image: img6,
        title: intl.formatMessage({ id: "news-post-6-title" }),
        desc: intl.formatMessage({ id: "news-post-6-desc" }),
        date: intl.formatMessage({ id: "news-post-6-date" }),
      },
    ],
    [intl]
  );

  const testimonials = useMemo(
    () => [
      {
        quote: intl.formatMessage({ id: "testimonial-1-quote" }),
        name: "DIOR",
        rating: 5,
      },
      {
        quote: intl.formatMessage({ id: "testimonial-2-quote" }),
        name: "ALBAD",
        rating: 5,
      },
      {
        quote: intl.formatMessage({ id: "testimonial-3-quote" }),
        name: "KM GROUP / KOSOVA MODEL",
        rating: 5,
      },
      {
        quote: intl.formatMessage({ id: "testimonial-4-quote" }),
        name: intl.formatMessage({ id: "testimonial-4-name" }),
        rating: 5,
      },
      {
        quote: intl.formatMessage({ id: "testimonial-5-quote" }),
        name: "Leomoderna",
        rating: 5,
      },
      {
        quote: intl.formatMessage({ id: "testimonial-6-quote" }),
        name: "In Market",
        rating: 5,
      },
    ],
    [intl]
  );

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS_DATA.filter((p) => {
      const matchCity = city === "Të gjitha" ? true : p.city === city;
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q);
      return matchCity && matchQuery;
    });
  }, [query, city]);

  const getVisibleItems = (data, scrollPosition, itemsToShow = 3) => {
    const startIndex = scrollPosition % data.length;
    const visibleItems = [];

    for (let i = 0; i < itemsToShow; i++) {
      const actualIndex = (startIndex + i) % data.length;
      visibleItems.push({
        ...data[actualIndex],
        key: `${data[actualIndex].title || data[actualIndex].name}-${scrollPosition + i}`,
      });
    }

    return visibleItems;
  };

  const handleNewsPrev = () => {
    setNewsScrollPosition((prev) => {
      if (prev === 0) return newsData.length - 1;
      return prev - 1;
    });
  };

  const handleNewsNext = () => {
    setNewsScrollPosition((prev) => (prev + 1) % newsData.length);
  };

  const handleTestimonialPrev = () => {
    setTestimonialScrollPosition((prev) => {
      if (prev === 0) return testimonials.length - 1;
      return prev - 1;
    });
  };

  const handleTestimonialNext = () => {
    setTestimonialScrollPosition((prev) => (prev + 1) % testimonials.length);
  };

  const handleProjectClick = (project) => {
    setSelectedProject(project);
  };

  const handleArrowClick = (e) => {
    e.stopPropagation();
    window.location.href = `/projects`;
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  useEffect(() => {
    const id = setInterval(() => {
      setNewsScrollPosition((prev) => (prev + 1) % newsData.length);
    }, 5000);

    return () => clearInterval(id);
  }, [newsData.length]);

  return (
    <section
      id="testimonials"
      className="relative py-20 sm:py-14 text-gray-800 overflow-hidden bg-center bg-cover"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-black/55"></div>

      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70">
          <div
            className={`relative rounded-3xl max-w-6xl w-full max-h-[90vh] overflow-y-auto ${
              isDarkMode ? "bg-gray-900 text-white" : "bg-white text-gray-800"
            }`}
          >
            <button
              onClick={closeModal}
              className="absolute right-4 top-4 z-10 p-3 rounded-full bg-red-600 text-white hover:bg-red-700 transition shadow-lg"
            >
              <FaTimes />
            </button>

            <div className="p-6 md:p-8">
              <div className="relative rounded-2xl overflow-hidden mb-8">
                <img
                  src={selectedProject.src}
                  alt={selectedProject.title}
                  className="w-full h-64 md:h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end">
                  <div className="p-6">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">
                      {selectedProject.title}
                    </h2>
                    <p className="text-xl text-white/90 mt-1">
                      {selectedProject.subtitle}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <FaCalendarAlt className="text-white/80" />
                      <span className="text-white/80">
                        <FormattedMessage id="installed" />:{" "}
                        {selectedProject?.details?.installationDate || "—"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-8"></div>

              <div className="mt-8 pt-8 border-t flex flex-col sm:flex-row gap-4">
                <button
                  onClick={closeModal}
                  className="flex-1 py-3 px-6 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-xl font-medium transition"
                >
                  <FormattedMessage id="close" />
                </button>
                <button
                  onClick={(e) => handleArrowClick(e, selectedProject)}
                  className="flex-1 py-3 px-6 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-xl font-medium transition flex items-center justify-center gap-2 shadow-lg"
                >
                  <FormattedMessage id="see-more" />
                  <Arrow />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="relative z-20">
        <AboutHero />
        <CompareSlider />

        <div className="mb-10 text-center mt-10">
          <h2 className="font-bold text-white text-3xl sm:text-4xl md:text-5xl leading-tight">
            <FormattedMessage id="latest-projects" />
          </h2>
        </div>

        <div className="mt-12 px-9">
          <div className="grid gap-6 sm:gap-7 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((item) => (
              <article
                key={item.id}
                onClick={() => handleProjectClick(item)}
                className="group relative overflow-hidden rounded-[28px] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.08)] ring-1 ring-black/5 cursor-pointer"
              >
                <div className="relative aspect-[16/10]">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/10 to-black/65" />

                  <div className="absolute left-5 bottom-5 right-16">
                    <h3 className="text-white font-semibold text-[clamp(16px,1.6vw,20px)]">
                      {item.title}
                    </h3>

                    <p className="text-white/85 text-[clamp(12px,1.1vw,14px)]">
                      {item.subtitle}
                    </p>

                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className="bg-white/15 text-white text-[11px] px-2.5 py-1 rounded-full border border-white/20">
                        {item.system || "—"}
                      </span>

                      <span className="bg-white/15 text-white text-[11px] px-2.5 py-1 rounded-full border border-white/20">
                        {item.capacityKW ? `${item.capacityKW} kW` : "—"}
                      </span>

                      <span className="bg-white/15 text-white text-[11px] px-2.5 py-1 rounded-full border border-white/20">
                        {item.city || "—"}
                      </span>
                    </div>
                  </div>

                  <div className="absolute -bottom-6 -right-6 h-24 w-24 rounded-[28px] bg-white" />

                  <div
                    onClick={(e) => handleArrowClick(e, item)}
                    className="absolute right-3.5 bottom-3 grid place-items-center h-11 w-11 rounded-full bg-[#EE3F3A] text-white shadow-lg cursor-pointer hover:scale-110 transition-transform"
                  >
                    <Arrow />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mb-10 text-center mt-16">
          <h2 className="font-bold text-white text-3xl sm:text-4xl md:text-5xl leading-tight">
            <FormattedMessage id="latest-news" />
          </h2>
        </div>

        <div className="rounded-3xl p-6 sm:p-8 relative">
          {newsData.length > 3 && (
            <>
              <button
                onClick={handleNewsPrev}
                className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-700 shadow-lg rounded-full w-10 h-10 flex items-center justify-center z-30 transition"
              >
                <FaChevronLeft />
              </button>

              <button
                onClick={handleNewsNext}
                className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-700 shadow-lg rounded-full w-10 h-10 flex items-center justify-center z-30 transition"
              >
                <FaChevronRight />
              </button>
            </>
          )}

          <div className="relative overflow-hidden">
            <div className="flex transition-transform duration-700 ease-out">
              {getVisibleItems(newsData, newsScrollPosition).map((news) => (
                <div key={news.key} className="w-full md:w-1/3 flex-shrink-0 px-4">
                  <div
                    className={`group relative border border-red-500 shadow-sm hover:shadow-md transition rounded-3xl overflow-hidden cursor-pointer flex flex-col h-full ${
                      isDarkMode
                        ? "bg-black/90 text-white"
                        : "bg-[#f1f1ee] text-gray-800"
                    }`}
                  >
                    <div className="h-[230px] md:h-[260px] flex-shrink-0">
                      <img
                        src={news.image}
                        alt={news.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="p-5 flex flex-col flex-grow">
                      <h3 className="text-[17px] md:text-[18px] font-medium leading-snug mb-3 line-clamp-2 min-h-[3.5rem]">
                        {news.title}
                      </h3>

                      <p
                        className={`text-sm mb-4 flex-grow line-clamp-3 ${
                          isDarkMode ? "text-gray-300" : "text-gray-500"
                        }`}
                      >
                        {news.desc}
                      </p>

                      <div className="mt-auto">
                        <p className="text-[13px] text-gray-400 mb-4">
                          {news.date}
                        </p>

                        <Link to="/blog" className="flex justify-end">
                          <div className="grid place-items-center h-11 w-11 rounded-full bg-[#EE3F3A] text-white shadow-lg transition-transform group-hover:scale-110">
                            <Arrow />
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full mt-16">
        <div className="text-center mb-12">
          <h2 className="mt-4 font-bold text-white text-3xl sm:text-4xl md:text-5xl leading-tight">
            <FormattedMessage id="what-clients-say" />
          </h2>
        </div>

        <div className="rounded-3xl p-6 sm:p-8 relative">
          {testimonials.length > 3 && (
            <>
              <button
                onClick={handleTestimonialPrev}
                className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-700 shadow-lg rounded-full w-10 h-10 flex items-center justify-center z-30 transition"
              >
                <FaChevronLeft />
              </button>

              <button
                onClick={handleTestimonialNext}
                className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-700 shadow-lg rounded-full w-10 h-10 flex items-center justify-center z-30 transition"
              >
                <FaChevronRight />
              </button>
            </>
          )}

          <div className="relative overflow-hidden">
            <div className="flex transition-transform duration-700 ease-out">
              {getVisibleItems(testimonials, testimonialScrollPosition, 3).map(
                (item) => (
                  <div key={item.key} className="w-full md:w-1/3 flex-shrink-0 px-4">
                    <div
                      className={`relative border border-red-500 rounded-2xl shadow-xl px-5 py-8 flex flex-col h-full cursor-pointer transition group overflow-visible
                      ${
                        isDarkMode
                          ? "bg-black/90 text-white hover:bg-black"
                          : "bg-[#f1f1ee] text-gray-800 hover:bg-white/90"
                      }`}
                      style={{ minHeight: "300px" }}
                    >
                      <div className="absolute top-3 left-5 h-12 w-12 flex items-center justify-center">
                        <FaQuoteLeft className="text-red-600 text-2xl" />
                      </div>

                      <div className="mt-8 mb-6 flex-grow">
                        <p
                          className={`text-base sm:text-[17px] leading-relaxed line-clamp-4 ${
                            isDarkMode ? "text-gray-200" : "text-gray-700"
                          }`}
                        >
                          {item.quote}
                        </p>
                      </div>

                      <div className="mt-auto">
                        <div className="flex items-center mb-3">
                          {[...Array(item.rating)].map((_, i) => (
                            <FaStar key={i} className="text-[#EE3F3A] mr-1" />
                          ))}
                        </div>

                        <h4
                          className={`font-semibold text-lg mb-1 ${
                            isDarkMode ? "text-white" : "text-[#4B4B4D]"
                          }`}
                        >
                          {item.name}
                        </h4>
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
