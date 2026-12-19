import React from "react";
import RotatingText from "./RotatingText";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import { FormattedMessage, useIntl } from "react-intl";

const HeroSection = React.memo(function HeroSection({
  slides,
  activeIndex,
  handlePrev,
  handleNext,
}) {
  const intl = useIntl();

  const rotatingTextIds = [
    "inovacion",
    "risi",
    "vizion",
    "e-ardhmja",
    "energji",
    "e-gjelbert",
    "panele",
    "inverter",
    "bateri",
    "ruajtje",
    "inteligjence",
    "efikasitet",
    "kursim",
    "teknologji",
    "zhvillim",
    "specialiste",
    "optimizues",
    "digjitalizim",
    "ai",
    "perfitim",
    "qendrueshmeri",
    "drite",
    "diell",
    "automatizim",
    "monitorim",
    "reduktim",
    "investim",
  ];

  const rotatingTexts = rotatingTextIds.map((id) => intl.formatMessage({ id }));

  return (
    <section className="relative isolate h-screen overflow-hidden">
      <div className="absolute inset-0 z-0">
        {slides[activeIndex]?.type === "video" ? (
          <video
            src={slides[activeIndex].src}
            autoPlay
            muted
            loop
            playsInline
            controls={false}
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : (
          <img
            src={slides[activeIndex]?.src}
            alt="JV Group hero"
            loading="eager"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/60" />
      </div>

      {slides[activeIndex]?.type === "video" && (
        <div className="relative z-10 mx-auto max-w-[1200px] lg:max-w-[1600px] xl:max-w-[1900px] 2xl:max-w-[2800px] h-full px-4 sm:px-6 lg:px-8 flex items-end pb-20 lg:pb-24 xl:pb-28">
          <div className="w-full flex lg:flex-row flex-col gap-10 md:gap-12 lg:gap-16">
            <div className="lg:w-1/2">
              <h1 className="font-semibold leading-[1.04] text-[clamp(40px,7vw,105px)] xl:text-[clamp(60px,7vw,95px)] [@media(min-width:2200px)]:text-[100px] text-red-600">
                JV Group
              </h1>

              <div className="mt-2 flex items-baseline gap-4 flex-wrap">
                <span className="text-white text-[clamp(40px,6vw,75px)] leading-none">
                  <FormattedMessage id="eshte" />
                </span>

                <RotatingText
                  texts={rotatingTexts}
                  mainClassName="px-0 rounded-lg"
                  staggerFrom="last"
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-120%", opacity: 0 }}
                  staggerDuration={0.03}
                  splitLevelClassName="overflow-hidden pb-1"
                  elementLevelClassName="text-white text-[clamp(40px,6vw,75px)]"
                  transition={{ type: "spring", damping: 30, stiffness: 400 }}
                  rotationInterval={2200}
                />
              </div>
            </div>

            <div className="lg:w-1/2">
              <div className="md:max-w-xl lg:ml-auto">
                <p className="font-roboto text-[clamp(70px,7vw,110px)] text-white">
                  <FormattedMessage id="drite-dhe-diell" />
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#procesi"
                    className="rounded-full border-2 border-red-600 bg-white/15 hover:bg-red-600 transition-all duration-500 ease-in-out px-6 py-3 text-sm font-semibold text-white"
                  >
                    <FormattedMessage id="merr-oferte" />
                  </a>

                  <a
                    href="/projects"
                    className="rounded-full border-2 border-red-600 bg-white/15 hover:bg-red-600 transition-all duration-500 ease-in-out px-6 py-3 text-sm font-semibold text-white"
                  >
                    <FormattedMessage id="projektet-tona" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
});

export default HeroSection;
