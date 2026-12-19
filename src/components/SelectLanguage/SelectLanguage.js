import React, { useMemo } from "react";
import "./SelectLanguage.css";
import SingleLanguage from "./SingleLanguage";
import { dataLocalStorage } from "./dataLocalStorage";
const england = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const albania = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const german = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
import { useDispatch, useSelector } from "react-redux";
import { chooseLanguage } from "../../store/actions/languageAction";
import { MdKeyboardArrowDown } from "react-icons/md";

function SelectLanguage({ variant = "navbar" }) {
  const dispatch = useDispatch();
  const language = useSelector((state) => state.language.language);

  const languages = useMemo(
    () => [
      { value: "en-GB", lang: "EN", flag: england },
      { value: "de-DE", lang: "GE", flag: german },
      { value: "sq-AL", lang: "SQ", flag: albania },
    ],
    []
  );

  const handleLanguageChange = (lang, locale) => {
    dispatch(chooseLanguage(locale));
    dataLocalStorage.setLanguage(lang);
    dataLocalStorage.setLocale(locale);
  };

  const currentLocale = dataLocalStorage.getLocale() || "sq-AL";

  const currentFlag = useMemo(() => {
    if (currentLocale === "sq-AL") return albania;
    if (currentLocale === "en-GB") return england;
    if (currentLocale === "de-DE") return german;
    return england;
  }, [currentLocale]);

  return (
    <div className={`lang-select ${variant}`}>
      <div className="lang-trigger">
        <img src={currentFlag} alt="selected flag" />
        <MdKeyboardArrowDown className="arrow" />
      </div>

      <div className="lang-dropdown">
        {languages
          .slice()
          .sort((a, b) => a.lang.localeCompare(b.lang))
          .map((thisLang, i) => (
            <SingleLanguage
              value={thisLang.value}
              key={i}
              handleLanguageChange={() =>
                handleLanguageChange(thisLang.lang, thisLang.value)
              }
              styles={thisLang.value === language ? "selected" : ""}
              language={thisLang.lang}
              flag={thisLang.flag}
            />
          ))}
      </div>
    </div>
  );
}

export default SelectLanguage;
