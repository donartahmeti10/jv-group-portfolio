import React, { useMemo, useState } from "react";
import { FormattedMessage } from "react-intl";

const project1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project5 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project6 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

const DATA = [
  {
    title: "KM Group / Kosova Model",
    subtitle: "Ferizaj, Kosovë",
    src: project1,
    city: "Ferizaj",
  },
  {
    title: "ALBAD",
    subtitle: "Prizren, Kosovë",
    src: project5,
    city: "Prizren",
  },
  {
    title: "DIOR",
    subtitle: "Ferizaj, Kosovë",
    src: project6,
    city: "Ferizaj",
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

export default function ProjectsPage() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("Të gjitha");
  const [activeProject, setActiveProject] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DATA.filter((p) => {
      const matchCity = city === "Të gjitha" ? true : p.city === city;
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q);
      return matchCity && matchQuery;
    });
  }, [query, city]);

  return (
    <div
      className={` transition-colors duration-300 flex flex-col ${
        isDarkMode ? "bg-[#050505] text-white" : "bg-[#f1f1ee] text-black"
      }`}
    >
      <main className="px-10 mt-10">
        <div className="m-auto text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold text-[#4B4B4D]">
            <FormattedMessage id="latest-projects" />
          </h1>
        </div>

        <section className="bg-[#f1f1ee]">
          <div className=" mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div
              className="
                grid gap-6 sm:gap-7
                grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
                [@media(min-width:1600px)]:grid-cols-3
              "
            >
              {filtered.map((item) => (
                <article
                  key={item.title}
                  onClick={() => setActiveProject(item)}
                  className="
                    group relative overflow-hidden rounded-[28px] bg-white
                    shadow-[0_8px_30px_rgba(0,0,0,0.08)]
                    ring-1 ring-black/5
                    cursor-pointer
                  "
                >
                  <div className="relative aspect-[16/10]">
                    <img
                      src={item.src}
                      alt={item.title}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                      decoding="async"
                    />

                    <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/10 to-black/65" />

                    <div className="absolute left-5 bottom-5">
                      <h3 className="text-white font-semibold text-[clamp(16px,1.6vw,20px)]">
                        {item.title}
                      </h3>
                      <p className="text-white/85 text-[clamp(12px,1.1vw,14px)]">
                        {item.subtitle}
                      </p>
                    </div>

                    <div className="absolute -bottom-6 -right-6 h-24 w-24 rounded-[28px] bg-white" />

                    <div
                      className="
                        absolute right-3.5 bottom-3 grid place-items-center
                        h-11 w-11 rounded-full
                        bg-[#EE3F3A] text-white shadow-lg
                        transition-transform duration-300
                        group-hover:translate-y-[-2px]
                      "
                    >
                      <Arrow />
                    </div>

                    <div className="pointer-events-none absolute inset-0 ring-1 ring-white/10 rounded-[28px]" />
                  </div>
                </article>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="mt-10 text-center text-gray-600">
                <FormattedMessage id="no-projects-found" />
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
