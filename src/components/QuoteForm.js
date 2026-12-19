import React from "react";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaClock,
  FaArrowRight,
} from "react-icons/fa";
import { FormattedMessage } from "react-intl";

export default function QuoteForm({ isDarkMode }) {
  return (
    <section
      id="quote"
      className={`py-20 sm:py-28 overflow-hidden transition-colors duration-300 ${
        isDarkMode ? "bg-[#050505] text-white" : "bg-[#f1f1ee] text-gray-800"
      }`}
      data-aos="fade-up"
      data-aos-duration="900"
    >
      <div
        className="mx-auto w-full px-5 sm:px-6 lg:px-8"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <div className="flex flex-col md:flex-row items-start gap-12">
          <div
            className="md:w-1/2"
            data-aos="fade-right"
            data-aos-delay="150"
          >
            <p className="uppercase inline-block rounded-full bg-[#EE3F3A]/10 text-[#EE3F3A] px-4 py-2 text-[13px] font-semibold tracking-wider">
              <FormattedMessage id="quote-pill" />
            </p>

            <h2
              className={`font-bold text-3xl sm:text-4xl md:text-5xl leading-tight mb-4 mt-3 ${
                isDarkMode ? "text-white" : "text-[#4B4B4D]"
              }`}
            >
              <FormattedMessage id="quote-title" />
            </h2>

            <p
              className={`mb-8 max-w-md ${
                isDarkMode ? "text-gray-300" : "text-[#4B4B4D]/75"
              }`}
            >
              <FormattedMessage id="quote-desc" />
            </p>

            <div className="space-y-6 mt-10">
              <div
                className="flex items-center gap-5"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <div className="h-14 w-14 flex items-center justify-center rounded-xl bg-[#EE3F3A]/10 text-[#EE3F3A] text-xl">
                  <FaEnvelope />
                </div>
                <div>
                  <p
                    className={`text-sm ${
                      isDarkMode ? "text-gray-400" : "text-[#4B4B4D]/60"
                    }`}
                  >
                    <FormattedMessage id="email-label" />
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

              <div
                className="flex items-center gap-5"
                data-aos="fade-up"
                data-aos-delay="250"
              >
                <div className="h-14 w-14 flex items-center justify-center rounded-xl bg-[#EE3F3A]/10 text-[#EE3F3A] text-xl">
                  <FaPhone />
                </div>
                <div>
                  <p
                    className={`text-sm ${
                      isDarkMode ? "text-gray-400" : "text-[#4B4B4D]/60"
                    }`}
                  >
                    <FormattedMessage id="phone-label" />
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

              <div
                className="flex items-center gap-5"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="h-14 w-14 flex items-center justify-center rounded-xl bg-[#EE3F3A]/10 text-[#EE3F3A] text-xl">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <p
                    className={`text-sm ${
                      isDarkMode ? "text-gray-400" : "text-[#4B4B4D]/60"
                    }`}
                  >
                    <FormattedMessage id="address-label" />
                  </p>
                  <a
                    href="https://example.invalid"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-lg font-semibold hover:text-[#EE3F3A] ${
                      isDarkMode ? "text-white" : "text-[#4B4B4D]"
                    }`}
                  >
                    <FormattedMessage id="address-value" />
                  </a>
                </div>
              </div>

              <div
                className="flex items-center gap-5"
                data-aos="fade-up"
                data-aos-delay="350"
              >
                <div className="h-14 w-14 flex items-center justify-center rounded-xl bg-[#EE3F3A]/10 text-[#EE3F3A] text-xl">
                  <FaClock />
                </div>
                <div>
                  <p
                    className={`text-sm ${
                      isDarkMode ? "text-gray-400" : "text-[#4B4B4D]/60"
                    }`}
                  >
                    <FormattedMessage id="hours-label" />
                  </p>
                  <p
                    className={`text-lg font-semibold ${
                      isDarkMode ? "text-white" : "text-[#4B4B4D]"
                    }`}
                  >
                    <FormattedMessage id="hours-value" />
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            className="md:w-1/2 w-full"
            data-aos="fade-left"
            data-aos-delay="200"
          >
            <div
              className={`rounded-2xl shadow-lg p-8 sm:p-10 transition-colors duration-300 ${
                isDarkMode ? "bg-[#050505] border border-gray-700" : "bg-white"
              }`}
              data-aos="zoom-in"
              data-aos-delay="250"
            >
              <form className="space-y-5">
                <div
                  className="flex flex-col gap-1"
                  data-aos="fade-up"
                  data-aos-delay="260"
                >
                  <label
                    className={`text-sm font-medium ${
                      isDarkMode ? "text-gray-200" : "text-[#4B4B4D]"
                    }`}
                  >
                    <FormattedMessage id="full-name" />
                  </label>
                  <input
                    type="text"
                    placeholder={intl.formatMessage({ id: "full-name" })}
                    required
                    className={`w-full rounded-md border px-4 py-3 text-sm focus:border-[#EE3F3A] focus:outline-none ${
                      isDarkMode
                        ? "border-gray-700 bg-[#050505] text-white placeholder:text-gray-500"
                        : "border-gray-300 text-gray-800"
                    }`}
                  />
                </div>

                <div
                  className="flex flex-col gap-1"
                  data-aos="fade-up"
                  data-aos-delay="280"
                >
                  <label
                    className={`text-sm font-medium ${
                      isDarkMode ? "text-gray-200" : "text-[#4B4B4D]"
                    }`}
                  >
                    <FormattedMessage id="email-label" />
                  </label>
                  <input
                    type="email"
                    placeholder={intl.formatMessage({ id: "email-label" })}
                    required
                    className={`w-full rounded-md border px-4 py-3 text-sm focus:border-[#EE3F3A] focus:outline-none ${
                      isDarkMode
                        ? "border-gray-700 bg-[#050505] text-white placeholder:text-gray-500"
                        : "border-gray-300 text-gray-800"
                    }`}
                  />
                </div>

                <div
                  className="flex flex-col gap-1"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <label
                    className={`text-sm font-medium ${
                      isDarkMode ? "text-gray-200" : "text-[#4B4B4D]"
                    }`}
                  >
                    <FormattedMessage id="project-field" />
                  </label>
                  <select
                    required
                    className={`w-full rounded-md border px-4 py-3 text-sm focus:border-[#EE3F3A] focus:outline-none ${
                      isDarkMode
                        ? "border-gray-700 bg-[#050505] text-gray-200"
                        : "border-gray-300 text-[#4B4B4D]/70"
                    }`}
                    defaultValue=""
                  >
                    <option value="" disabled>
                      <FormattedMessage id="choose-field" />
                    </option>
                    <option value="rezidenciale">
                      <FormattedMessage id="residential" />
                    </option>
                    <option value="komerciale">
                      <FormattedMessage id="commercial" />
                    </option>
                    <option value="industriale">
                      <FormattedMessage id="industrial" />
                    </option>
                  </select>
                </div>

                <div
                  className="flex flex-col gap-1"
                  data-aos="fade-up"
                  data-aos-delay="320"
                >
                  <label
                    className={`text-sm font-medium ${
                      isDarkMode ? "text-gray-200" : "text-[#4B4B4D]"
                    }`}
                  >
                    <FormattedMessage id="phone-label" />
                  </label>
                  <input
                    type="tel"
                    placeholder={intl.formatMessage({ id: "phone-label" })}
                    required
                    className={`w-full rounded-md border px-4 py-3 text-sm focus:border-[#EE3F3A] focus:outline-none ${
                      isDarkMode
                        ? "border-gray-700 bg-[#050505] text-white placeholder:text-gray-500"
                        : "border-gray-300 text-gray-800"
                    }`}
                  />
                </div>

                <div
                  className="flex flex-col gap-1"
                  data-aos="fade-up"
                  data-aos-delay="340"
                >
                  <label
                    className={`text-sm font-medium ${
                      isDarkMode ? "text-gray-200" : "text-[#4B4B4D]"
                    }`}
                  >
                    <FormattedMessage id="message" />
                  </label>
                  <textarea
                    placeholder={intl.formatMessage({ id: "describe-request" })}
                    rows={4}
                    className={`w-full rounded-md border px-4 py-3 text-sm resize-none focus:border-[#EE3F3A] focus:outline-none ${
                      isDarkMode
                        ? "border-gray-700 bg-[#050505] text-white placeholder:text-gray-500"
                        : "border-gray-300 text-gray-800"
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex items-center gap-3 justify-center rounded-md bg-[#EE3F3A] px-6 py-3 text-white font-semibold shadow-md hover:bg-[#d73833] transition"
                  data-aos="fade-up"
                  data-aos-delay="380"
                >
                  <span>
                    <FormattedMessage id="get-offer" />
                  </span>
                  <FaArrowRight className="text-white" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
