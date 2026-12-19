import React, { useEffect, useState } from "react";

const newsImage1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const newsImage2 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const newsImage3 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const newsImage4 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const newsImage5 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const newsImage6 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
import { FormattedMessage } from "react-intl";

const newsData = [
  {
    image: newsImage1,
    title:
      "JV Group përfundon instalimin e sistemit solar 62kW për biznes në Ferizaj",
    desc:
      "Ekipi ynë ka realizuar me sukses një instalim 62kW për një kompleks biznesor në Ferizaj. Sistemi përfshin invertorë hibridë, monitorim 24/7 dhe panele me efikasitet të lartë, duke siguruar kursime afatgjata në faturat e energjisë.",
    date: "2025-01-12",
  },
  {
    image: newsImage2,
    title: "Sistem solar 12kW për shtëpi familjare me bateri LiFePO4",
    desc:
      "Në një shtëpi familjare në Prishtinë, JV Group instaloi sistem 12kW me bateri LiFePO4 dhe inverter hibrid, duke mundësuar vetë-furnizim me energji gjatë gjithë vitit dhe rezervë në raste ndërprerjesh.",
    date: "2025-01-20",
  },
  {
    image: newsImage3,
    title: "JV Group prezanton inverterët e gjeneratës së re me bateri të integruar",
    desc:
      "Linia e re e inverterëve hibridë me bateri të integruar ofron efikasitet deri në 97.5% dhe menaxhim inteligjent të ngarkesës, të përshtatshëm për sisteme rezidenciale dhe komerciale.",
    date: "2025-02-01",
  },
  {
    image: newsImage4,
    title: "Rritet kërkesa për panele solare në Kosovë – JV Group zgjeron ekipet",
    desc:
      "Kërkesa për sisteme fotovoltaike është rritur ndjeshëm në vitin 2025. JV Group po zgjeron ekipet e instalimit dhe mbështetjes teknike për të përmbushur projektet në të gjithë Kosovën.",
    date: "2025-02-15",
  },
  {
    image: newsImage5,
    title: "Projekte të reja solare për depo dhe fabrika industriale",
    desc:
      "JV Group ka nisur disa projekte solare për depo logjistike dhe fabrika, duke integruar sisteme çatie dhe struktura metalike për të shfrytëzuar maksimalisht sipërfaqet ekzistuese.",
    date: "2025-03-02",
  },
  {
    image: newsImage6,
    title: "Workshop informues për energjinë diellore me biznese lokale",
    desc:
      "Gjatë një workshop-i në Ferizaj, JV Group prezantoi benefitet e investimit në energji diellore për biznese dhe mënyrën se si mund të optimizohen kostot e energjisë në plan afatgjatë.",
    date: "2025-03-18",
  },
];

function makeSlides(items, perSlide = 3) {
  const slides = [];
  for (let i = 0; i < items.length; i += perSlide) {
    slides.push(items.slice(i, i + perSlide));
  }
  return slides;
}

const News = () => {
  const slides = makeSlides(newsData, 3);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;

    const id = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(id);
  }, [slides.length]);

  return (
    <section className="bg-[#f1f1ee] w-full py-20 text-gray-800">
      <div className="mx-auto  px-6">
        <div className="m-auto mb-12">
       
               <h2 className="font-bold text-[#4B4B4D] text-3xl sm:text-4xl md:text-5xl leading-tight text-center">
                        <FormattedMessage id="lajmet-e-fundit" defaultMessage="Lajmet e Fundit" />
            </h2>
        </div>

        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {slides.map((group, slideIndex) => (
              <div
                key={slideIndex}
                className="w-full flex-shrink-0 grid grid-cols-1 md:grid-cols-3 gap-10"
              >
                {group.map((news, index) => (
                  <div
                    key={index}
                    className="bg-white shadow-sm hover:shadow-md transition rounded-md overflow-hidden"
                  >
                    <img
                      src={news.image}
                      alt={news.title}
                      className="w-full h-[260px] md:h-[280px] object-cover"
                    />
                    <div className="p-5">
                      <h3 className="text-[18px] md:text-[20px] font-medium leading-snug mb-3">
                        {news.title}
                      </h3>
                      <p className="text-sm text-gray-500 mb-4">
                        {news.desc}
                      </p>
                      <p className="text-[13px] text-gray-400">{news.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default News;
