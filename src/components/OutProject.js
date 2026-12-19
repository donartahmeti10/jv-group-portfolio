import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FormattedMessage } from "react-intl";

const logoWhite = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const logoRed = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const logoWhite1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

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
  FaTimes,
  FaTiktok,
} from "react-icons/fa";

const projectVideo1 = undefined;

const project1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project2 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project3 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project4 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project5 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project6 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project7 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project8 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project9 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project10 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project11 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project12 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project13 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project14 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project15 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project16 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project17 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project18 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project19 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project20 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project21 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project22 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project23 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project25 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project26 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project27 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project28 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project29 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project30 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const project31 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

import SelectLanguage from "./SelectLanguage/SelectLanguage";
import BlurImage from "./BlurImage";
import { RiTwitterXLine } from "react-icons/ri";

const DATA = [
  {
    id: 1,
    title: "Kosova Model",
    subtitle: "",
    src: project1,
    city: "Ferizaj",
    system: "On Grid",
    capacityKW: "220",
    W: "460",
    inverteri: "2x110kW-3PH",
    category: "komerciale",
  },
  {
    id: 2,
    title: "Banja e Doberçanit",
    subtitle: "",
    src: project2,
    city: "Gjilan",
    system: "On Grid",
    capacityKW: "66",
    W: "550",
    inverteri: "80kW-3PH",
    category: "komerciale",
  },
  {
    id: 3,
    title: "Leomoderna",
    subtitle: "",
    src: project3,
    city: "Barileve",
    system: "On Grid",
    capacityKW: "25",
    W: "550",
    inverteri: "25kW-3PH",
    category: "komerciale",
  },
  {
    id: 4,
    title: "In Market",
    subtitle: "",
    src: project4,
    city: "Ferizaj",
    system: "On Grid",
    capacityKW: "30",
    W: "460",
    inverteri: "30kW-3PH",
    category: "komerciale",
  },
  {
    id: 5,
    title: "Albad",
    subtitle: "",
    src: project5,
    city: "Prizren",
    system: "On Grid",
    capacityKW: "40",
    W: "550",
    inverteri: "50kW-3PH",
    category: "komerciale",
  },
  {
    id: 6,
    title: "Prishtinë",
    subtitle: "",
    src: project6,
    city: "Prishtinë",
    system: "On Grid",
    capacityKW: "18",
    W: "550",
    inverteri: "20kW-3PH",
    category: "residenciale",
  },
  {
    id: 7,
    title: "Prishtinë",
    subtitle: "",
    src: project7,
    city: "Prishtinë",
    system: "On Grid",
    capacityKW: "15",
    W: "460",
    inverteri: "15kW-3PH",
    category: "residenciale",
  },
  {
    id: 8,
    title: "Prishtinë",
    subtitle: "",
    src: project8,
    city: "Prishtinë",
    system: "On Grid",
    capacityKW: "18",
    W: "550",
    inverteri: "20kW-3PH",
    category: "residenciale",
  },
  {
    id: 9,
    title: "Gjakove",
    subtitle: "",
    src: project9,
    city: "Gjakove",
    system: "Hybrid",
    capacityKW: "13",
    W: "550",
    inverteri: "15kW-3PH",
    category: "residenciale",
  },
  {
    id: 10,
    title: "Deçan",
    subtitle: "",
    src: project10,
    city: "Deçan",
    system: "Hybrid",
    capacityKW: "10",
    W: "450",
    inverteri: "10kW-3PH",
    category: "residenciale",
  },
  {
    id: 11,
    title: "Prizren",
    subtitle: "",
    src: project11,
    city: "Prizren",
    system: "On Grid",
    capacityKW: "7",
    W: "450",
    inverteri: "10kW-3PH",
    category: "residenciale",
  },
  {
    id: 12,
    title: "Prizren",
    subtitle: "",
    src: project12,
    city: "Prizren",
    system: "On Grid",
    capacityKW: "7",
    W: "450",
    inverteri: "8kW-3PH",
    category: "residenciale",
  },
  {
    id: 14,
    title: "Ferizaj",
    subtitle: "",
    src: project14,
    city: "Ferizaj",
    system: "On Grid",
    capacityKW: "7",
    W: "450",
    inverteri: "8kW-3PH",
    category: "residenciale",
  },
  {
    id: 15,
    title: "Ferizaj",
    subtitle: "",
    src: project15,
    city: "Ferizaj",
    system: "",
    capacityKW: "",
    W: "",
    inverteri: "7kW-3PH",
    category: "residenciale",
  },
  {
    id: 16,
    title: "Hani i Elezit",
    subtitle: "",
    src: project16,
    city: "Hani i Elezit",
    system: "Hybrid",
    capacityKW: "7",
    W: "550",
    inverteri: "8kW-3PH",
    category: "residenciale",
  },
  {
    id: 17,
    title: "Anës Vneshtes",
    subtitle: "",
    src: project17,
    city: "Rahovec",
    system: "Off Grid",
    capacityKW: "7",
    W: "550",
    inverteri: "8kW-3PH",
    category: "residenciale",
  },
  {
    id: 18,
    title: "Shtime",
    subtitle: "",
    src: project18,
    city: "Shtime",
    system: "On Grid",
    capacityKW: "5",
    W: "450",
    inverteri: "5kW-3PH",
    category: "residenciale",
  },
  {
    id: 19,
    title: "Prishtinë",
    subtitle: "",
    src: project19,
    city: "Prishtinë",
    system: "Hybrid",
    capacityKW: "5",
    W: "450",
    inverteri: "5kW-3PH",
    category: "residenciale",
  },
  {
    id: 20,
    title: "Ferizaj",
    subtitle: "",
    src: project20,
    city: "Ferizaj",
    system: "Hybrid",
    capacityKW: "10",
    W: "450",
    inverteri: "10kW-3PH",
    category: "residenciale",
  },
  {
    id: 21,
    title: "Deçan",
    subtitle: "",
    src: project21,
    city: "Deçan",
    system: "On Grid",
    capacityKW: "7",
    W: "450",
    inverteri: "8kW-3PH",
    category: "residenciale",
  },
  {
    id: 22,
    title: "Gjakovë",
    subtitle: "",
    src: project22,
    city: "Gjakovë",
    system: "On Grid",
    capacityKW: "7",
    W: "450",
    inverteri: "8kW-3PH",
    category: "residenciale",
  },
  {
    id: 23,
    title: "Prizren",
    subtitle: "",
    src: project23,
    city: "Prizren",
    system: "On Grid",
    capacityKW: "7",
    W: "450",
    inverteri: "8kW-3PH",
    category: "residenciale",
  },
  {
    id: 25,
    title: "Karaçeve",
    subtitle: "",
    src: project25,
    city: "Karaçeve",
    system: "Hybrid",
    capacityKW: "7",
    W: "450",
    inverteri: "8kW-3PH",
    category: "residenciale",
  },
  {
    id: 26,
    title: "Ferizaj",
    subtitle: "",
    src: project26,
    city: "Ferizaj",
    system: "On Grid",
    capacityKW: "7",
    W: "450",
    inverteri: "8kW-3PH",
    category: "residenciale",
  },
  {
    id: 27,
    title: "Prishtinë",
    subtitle: "",
    src: project27,
    city: "Prishtinë",
    system: "On Grid",
    capacityKW: "7",
    W: "450",
    inverteri: "8kW-3PH",
    category: "residenciale",
  },
  {
    id: 28,
    title: "Prizren",
    subtitle: "",
    src: project28,
    city: "Prizren",
    system: "On Grid",
    capacityKW: "7",
    W: "550",
    inverteri: "8kW-3PH",
    category: "residenciale",
  },
  {
    id: 29,
    title: "Ferizaj",
    subtitle: "",
    src: project29,
    city: "Ferizaj",
    system: "On Grid",
    capacityKW: "7",
    W: "460",
    inverteri: "8kW-3PH",
    category: "residenciale",
  },
  {
    id: 30,
    title: "Gjilan",
    subtitle: "",
    src: project30,
    city: "Gjilan",
    system: "On Grid",
    capacityKW: "10",
    W: "550",
    inverteri: "10kW-3PH",
    category: "residenciale",
  },
  {
    id: 31,
    title: "Ferizaj",
    subtitle: "",
    src: project31,
    city: "Ferizaj",
    system: "Hybrid",
    capacityKW: "13",
    W: "450",
    inverteri: "15kW-3PH",
    category: "residenciale",
  },
];

const TABS = [
  { key: "all", label: "Të gjitha" },
  { key: "komerciale", label: "Komerciale" },
  { key: "residenciale", label: "Residenciale" },
  { key: "ev-charger", label: "EV Charger" },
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
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showContacts, setShowContacts] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("Të gjitha");
  const [tab, setTab] = useState("all");
  const [activeProject, setActiveProject] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  const PAGE_SIZE = 6;
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const menuItems = [
    { label: <FormattedMessage id="home" />, to: "/" },
    { label: <FormattedMessage id="about-us" />, href: "/aboutus" },
    { label: <FormattedMessage id="products" />, href: "/products" },
    { label: <FormattedMessage id="projects" />, href: "/projects" },
    { label: <FormattedMessage id="lajmet-e-fundit" />, to: "/blog" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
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
    const onKey = (e) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1024px)");
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    const fixLivechatPosition = () => {
      const isSmall = window.matchMedia("(max-width: 640px)").matches;
      const bottom = isSmall ? "92px" : "96px";
      const right = isSmall ? "14px" : "18px";

      const selectors =
        ".o_livechat_button, .o-im-livechat, .o_livechat_widget, .o_livechat";
      const livechatElements = document.querySelectorAll(selectors);

      livechatElements.forEach((el) => {
        el.style.position = "fixed";
        el.style.bottom = bottom;
        el.style.right = right;
        el.style.left = "";
        el.style.top = "";
        el.style.transform = "";
        el.style.zIndex = "60";

        // Find possible header
        const header = el.querySelector('[class*="header"]'); // Adjust selector if needed
        if (header) {
          header.style.cursor = "default";
          header.addEventListener(
            "mousedown",
            (e) => {
              e.preventDefault();
              e.stopPropagation();
            },
            { capture: true, passive: false },
          );
        }
      });
    };

    const observer = new MutationObserver(fixLivechatPosition);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["style"],
    });

    const handleResize = () => {
      fixLivechatPosition();
    };

    window.addEventListener("resize", handleResize);

    // Initial call
    fixLivechatPosition();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    DATA.slice(0, 6).forEach((p) => {
      const img = new Image();
      img.src = p.src;
    });
  }, []);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [query, city, tab]);

  const cities = useMemo(() => {
    const set = new Set(DATA.map((p) => p.city));
    return ["Të gjitha", ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DATA.filter((p) => {
      const matchTab = tab === "all" || p.category === tab;
      const matchCity = city === "Të gjitha" || p.city === city;
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q);
      return matchTab && matchCity && matchQuery;
    });
  }, [query, city, tab]);

  const visibleProjects = useMemo(() => {
    return filtered.slice(0, visibleCount);
  }, [filtered, visibleCount]);

  const pageBg = isDarkMode
    ? "bg-[#050505] text-white"
    : "bg-[#f1f1ee] text-black";
  const sectionBg = isDarkMode ? "bg-[#050505]" : "bg-[#f1f1ee]";
  const heroText = isDarkMode ? "text-white" : "text-black";
  const heroMuted = isDarkMode ? "text-white/70" : "text-gray-700";
  const cardBg = isDarkMode ? "bg-[#0f0f10]" : "bg-white";
  const cardRing = isDarkMode ? "ring-white/10" : "ring-black/5";
  const cardShadow = isDarkMode
    ? "shadow-[0_10px_40px_rgba(0,0,0,0.55)]"
    : "shadow-[0_8px_30px_rgba(0,0,0,0.08)]";
  const softBorder = isDarkMode ? "border-white/10" : "border-black/10";
  const buttonGhostHover = isDarkMode ? "hover:bg-white/5" : "hover:bg-black/5";
  const modalBg = isDarkMode ? "bg-[#0f0f10]" : "bg-white";
  const modalTitle = isDarkMode ? "text-white" : "text-gray-900";
  const modalText = isDarkMode ? "text-white/70" : "text-gray-700";
  const modalCardBg = isDarkMode ? "bg-white/5" : "bg-black/5";
  const closeBtnBg = isDarkMode
    ? "bg-black/50 hover:bg-black/70"
    : "bg-white/90 hover:bg-white";
  const closeIcon = isDarkMode ? "text-white" : "text-gray-900";
  const inputBg = isDarkMode
    ? "bg-[#0f0f10] text-white placeholder-gray-400"
    : "bg-white text-black placeholder-gray-500";

  return (
    <div
      className={`min-h-screen transition-colors duration-300 flex flex-col ${pageBg}`}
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
                    className={`w-[260px] px-4 py-3 space-y-2 ${isDarkMode ? "text-white" : "text-black"}`}
                  >
                    {menuItems.map((item) =>
                      item.to ? (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => isMobile && setOpen(false)}
                          className={`block rounded-md px-3 py-2 text-sm font-medium ${isDarkMode ? "hover:bg-white/10" : "hover:bg-black/10"}`}
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <a
                          key={item.href}
                          href={item.href}
                          onClick={() => isMobile && setOpen(false)}
                          className={`block rounded-md px-3 py-2 text-sm font-medium ${isDarkMode ? "hover:bg-white/10" : "hover:bg-black/10"}`}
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
                      <FormattedMessage id="contact-us" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 px-10 mt-10">
        <section className={`relative overflow-hidden ${sectionBg}`}>
          <div className="absolute inset-0" />
          <div className="relative mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <h1
                  className={`mt-5 text-4xl md:text-5xl font-extrabold leading-[1.05] ${heroText}`}
                >
                  <FormattedMessage id="projects-hero-title-1" />
                  <span className="block">
                    <FormattedMessage id="projects-hero-title-2" />
                  </span>
                </h1>

                <p
                  className={`mt-4 text-base md:text-lg leading-relaxed max-w-xl ${heroMuted}`}
                >
                  <FormattedMessage id="projects-hero-desc" />
                </p>
              </div>

              <div className="relative">
                <div className="absolute -inset-4 rounded-[32px] blur-2xl" />
                <div className="relative gap-3">
                  <div
                    className={`col-span-7 rounded-[28px] overflow-hidden border shadow-xl ${isDarkMode ? "bg-[#0f0f10]" : "bg-white"} ${softBorder}`}
                  >
                    <video
                      src={projectVideo1}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      className="w-full h-[340px] object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={sectionBg}>
          <div className="mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Kërko..."
                className={`flex-1 p-3 rounded-full border ${inputBg} ${softBorder}`}
              />

              <div className="relative flex-[0.2]">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className={`w-full p-4 rounded-full border ${inputBg} ${softBorder} shadow-md focus:outline-none focus:ring-2 focus:ring-[#EE3F3A] focus:border-[#EE3F3A] transition-all duration-300 hover:border-[#EE3F3A]/50 cursor-pointer text-base font-medium flex items-center justify-between`}
                >
                  {city}

                  <svg
                    className={`w-5 h-5 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {/* DROPDOWN */}
                {isOpen && (
                  <div
                    className={`absolute z-10 w-full mt-2 rounded-2xl border ${cardBg} ${softBorder} shadow-xl max-h-60 overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200`}
                  >
                    {cities.map((c) => (
                      <button
                        key={c}
                        onClick={() => {
                          setCity(c);
                          setIsOpen(false);
                        }}
                        className={`w-full px-4 py-3 text-left text-base font-medium transition-colors ${
                          isDarkMode ? "hover:bg-white/10" : "hover:bg-black/5"
                        } ${
                          c === city ? "bg-[#EE3F3A]/10 text-[#EE3F3A]" : ""
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-2 mb-6">
              {TABS.map((t) => (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  className={`px-5 py-2.5 rounded-full border font-semibold transition ${
                    tab === t.key
                      ? "bg-[#EE3F3A] text-white border-[#EE3F3A]"
                      : isDarkMode
                        ? "border-white/10 text-white hover:bg-white/5"
                        : "border-black/10 text-black hover:bg-black/5"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="grid gap-6 sm:gap-7 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 [@media(min-width:1600px)]:grid-cols-3">
              {visibleProjects.map((item) => (
                <article
                  key={`${item.id}-${item.src}`}
                  onClick={() => setActiveProject(item)}
                  className={`group relative overflow-hidden rounded-[28px] cursor-pointer ring-1 ${cardBg} ${cardRing} ${cardShadow}`}
                >
                  <div className="relative aspect-[16/10]">
                    <BlurImage
                      src={item.src}
                      alt={item.title}
                      blurhash={item.blurhash}
                      className="absolute inset-0 h-full w-full"
                      imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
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

                    <div
                      className={`absolute -bottom-6 -right-6 h-24 w-24 rounded-[28px] ${isDarkMode ? "bg-[#0f0f10]" : "bg-white"}`}
                    />

                    <div className="absolute right-3.5 bottom-3 grid place-items-center h-11 w-11 rounded-full bg-[#EE3F3A] text-white shadow-lg transition-transform duration-300 group-hover:translate-y-[-2px]">
                      <Arrow />
                    </div>

                    <div className="pointer-events-none absolute inset-0 ring-1 ring-white/10 rounded-[28px]" />
                  </div>
                </article>
              ))}
            </div>

            {filtered.length === 0 && (
              <div
                className={`mt-10 text-center ${isDarkMode ? "text-white/60" : "text-gray-600"}`}
              >
                <FormattedMessage id="projects-not-found" />
              </div>
            )}

            {filtered.length > visibleCount && (
              <div className="mt-10 flex justify-center">
                <button
                  onClick={() => setVisibleCount((v) => v + PAGE_SIZE)}
                  className={`group inline-flex items-center gap-3 rounded-full px-7 py-3 ring-1 font-semibold transition ${cardShadow} ${cardBg} ${isDarkMode ? "ring-white/10 text-white" : "ring-black/10 text-black"} ${buttonGhostHover}`}
                >
                  <FormattedMessage id="projects-show-more" />
                  <span className="h-9 w-9 rounded-full bg-[#EE3F3A] text-white grid place-items-center transition group-hover:translate-y-[-1px]">
                    <Arrow />
                  </span>
                </button>
              </div>
            )}

            {filtered.length > 0 && filtered.length <= visibleCount && (
              <div
                className={`mt-8 text-center ${isDarkMode ? "text-white/60" : "text-gray-600"}`}
              >
                <FormattedMessage id="projects-all-shown" />
              </div>
            )}
          </div>
        </section>
      </main>

      {activeProject && (
        <div
          className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            className={`w-full max-w-5xl rounded-[28px] overflow-hidden shadow-2xl border ${modalBg} ${softBorder}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[320px] md:h-[420px]">
              <BlurImage
                src={activeProject.src}
                alt={activeProject.title}
                blurhash={activeProject.blurhash}
                className="absolute inset-0 h-full w-full"
                imgClassName="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/25 to-black/80" />

              <button
                onClick={() => setActiveProject(null)}
                className={`absolute top-4 right-4 h-11 w-11 rounded-full grid place-items-center shadow-lg ${closeBtnBg}`}
                aria-label="Mbyll"
              >
                <FaTimes className={closeIcon} />
              </button>

              <div className="absolute left-6 bottom-6 right-6">
                <h3 className="text-white text-2xl md:text-3xl font-extrabold">
                  {activeProject.title}
                </h3>
                <p className="text-white/85 mt-1">{activeProject.subtitle}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="bg-white/15 text-white text-xs px-3 py-1 rounded-full border border-white/20">
                    {activeProject.city}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-3 md:p-4">
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-2">
                <div
                  className={`rounded-2xl border px-4 py-3 ${modalCardBg} ${softBorder}`}
                >
                  <div className={`text-[13px] font-extrabold ${modalTitle}`}>
                    <FormattedMessage id="project-system" />
                  </div>
                  <div className={`mt-1 text-sm leading-snug ${modalText}`}>
                    {activeProject.system || "—"}
                  </div>
                </div>

                <div
                  className={`rounded-2xl border px-4 py-3 ${modalCardBg} ${softBorder}`}
                >
                  <div className={`text-[13px] font-extrabold ${modalTitle}`}>
                    <FormattedMessage id="project-panel-w" />
                  </div>
                  <div className={`mt-1 text-sm leading-snug ${modalText}`}>
                    {activeProject.W ? `${activeProject.W} W` : "—"}
                  </div>
                </div>

                <div
                  className={`rounded-2xl border px-4 py-3 ${modalCardBg} ${softBorder}`}
                >
                  <div className={`text-[13px] font-extrabold ${modalTitle}`}>
                    <FormattedMessage id="project-capacity-kw" />
                  </div>
                  <div className={`mt-1 text-sm leading-snug ${modalText}`}>
                    {activeProject.capacityKW
                      ? `${activeProject.capacityKW} kW`
                      : "—"}
                  </div>
                </div>

                <div
                  className={`rounded-2xl border px-4 py-3 ${modalCardBg} ${softBorder}`}
                >
                  <div className={`text-[13px] font-extrabold ${modalTitle}`}>
                    <FormattedMessage id="project-inverter" />
                  </div>
                  <div className={`mt-1 text-sm leading-snug ${modalText}`}>
                    {activeProject.inverteri || "—"}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="rounded-full bg-[#EE3F3A] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[#d63732] transition"
                >
                  <FormattedMessage id="contact-for-offer" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer
        className={`py-4 transition-colors duration-300 ${isDarkMode ? "bg-[#1E1E1E] text-white" : "bg-[#4B4B4D] text-white"}`}
      >
        <div className="mx-auto px-6 lg:px-8 grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_2fr_1fr_1fr]">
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
              <FormattedMessage id="quick-links" />
            </h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>
                <Link to="/" className="hover:text-[#EE3F3A]">
                  <FormattedMessage id="home" />
                </Link>
              </li>
              <li>
                <a href="/products" className="hover:text-[#EE3F3A]">
                  <FormattedMessage id="products" />
                </a>
              </li>
              <li>
                <a href="/projects" className="hover:text-[#EE3F3A]">
                  <FormattedMessage id="projects" />
                </a>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#EE3F3A]">
                  <FormattedMessage id="contacts" />
                </Link>
              </li>
            </ul>

            <div className="mt-5">
              <SelectLanguage variant="footer" />
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">
              <FormattedMessage id="contact-title" />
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
                  <FormattedMessage id="contact-address" />
                </a>
              </li>

              <li className="flex items-start gap-3">
                <FaPhoneAlt className="mt-1" />
                <a href="tel:+000000000 000 000" className="hover:text-[#EE3F3A]">
                  <FormattedMessage id="contact-phone" />
                </a>
              </li>

              <li className="flex items-start gap-3">
                <FaEnvelope className="mt-1" />
                <a
                  href="mailto:portfolio@example.invalid"
                  className="hover:text-[#EE3F3A]"
                >
                  <FormattedMessage id="contact-email" />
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
          <FormattedMessage id="all-rights-reserved" />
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
            bottom: 120px !important;
            z-index: 60 !important;
            background-color: #DC2626 !important;
          }
          @media (max-width: 640px) {
            .o_livechat_button, .o-im-livechat, .o_livechat_widget, .o_livechat {
              right: 14px !important;
              bottom: 120px !important;
            }
          }
        `}</style>
      </div>
    </div>
  );
}
