import React, { useState, useEffect  } from 'react';
import { Menu, X} from 'lucide-react';
import logo from "../../assets/logosocones2.png";
import FR from "../../assets/france.png";
import GB from "../../assets/usa.png";
import {ChevronDown, Globe} from 'lucide-react';
import { useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import i18n from "../../i18n/i18n";

// Navbar Component
const Navbar = ({ activeSection, scrollToSection, mobileMenuOpen, setMobileMenuOpen }) => {

  const { t } = useTranslation();

const menuItems = [
  { id: "accueil", labelKey: "menu.home" },
  { id: "services", labelKey: "menu.service" },
  { id: "produits", labelKey: "menu.products" },
  { id: "apropos", labelKey: "menu.about" },
  { id: "contact", labelKey: "menu.contact" },
];

const [langDropdownOpen, setLangDropdownOpen] = useState(false);

// 🔥 Initialisation propre de la langue
const [currentLang, setCurrentLang] = useState(
  localStorage.getItem("lang") || "EN"
);

const navigate = useNavigate();
const location = useLocation();

const goToSection = (section) => {
  setMobileMenuOpen(false);

  if (location.pathname === "/") {
    scrollToSection(section);
  } else {
    navigate(`/?section=${section}`);
  }
};

const languages = [
  { code: "EN", name: "English", flag: GB },
  { code: "FR", name: "Français", flag: FR },
];

const handleScroll = (section) => {
  scrollToSection(section);
  setMobileMenuOpen(false);
};

// 🔥 Synchronise i18next quand la langue change
useEffect(() => {
  i18n.changeLanguage(currentLang.toLowerCase());
}, [currentLang]);

// 🔥 Lorsque l'utilisateur change la langue
const handleLanguageChange = (lang) => {
  setCurrentLang(lang.code);
  setLangDropdownOpen(false);
  localStorage.setItem("lang", lang.code);
};

const currentLanguage = languages.find((l) => l.code === currentLang);

// 🔥 Resize handler
useEffect(() => {
  const handleResize = () => {
    if (window.innerWidth >= 768) setMobileMenuOpen(false);
  };
  window.addEventListener("resize", handleResize);

  return () => window.removeEventListener("resize", handleResize);
}, []);

  return (
    <nav className="fixed top-0 z-50 w-full shadow-md bg-white/95 backdrop-blur-sm">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <img src={logo} alt="Socones SA" className="h-[100px] w-[100px] object-contain drop-shadow-md" />
            <span className="ml-[-20px] text-2xl font-bold text-[#10a8e9]">Socones</span>
          </div>
          
          <div className="hidden space-x-8 md:flex">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => goToSection(item.id)}
                className={`text-sm font-medium transition-colors ${
                  activeSection === item.id ? 'text-[#10a8e9]' : 'text-slate-600 hover:text-[#10a8e9]'
                }`}
              >
                {t(item.labelKey).charAt(0).toUpperCase() + t(item.labelKey).slice(1)}
              </button>
            ))}
          </div>

            {/* Language Dropdown */}
            <div className="relative hidden md:block">
              <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg border-2 border-slate-200 hover:border-[#10a8e9] transition-colors text-slate-700 font-medium"
              >
                  <Globe className="h-5 w-5 text-[#10a8e9]" />
                  <img 
                    src={currentLanguage?.flag} 
                    alt={currentLanguage?.code}
                    className="object-cover w-6 h-4 rounded"
                  />
                  <span>{currentLang}</span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${langDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {langDropdownOpen && (
              <div className="absolute right-0 w-48 mt-2 overflow-hidden bg-white border rounded-lg shadow-xl border-slate-200">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageChange(lang)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 hover:bg-blue-50 transition-colors ${
                      currentLang === lang.code ? 'bg-blue-100 text-blue-600' : 'text-slate-700'
                    }`}
                  >
                    <img 
                      src={lang.flag} 
                      alt={lang.code}
                      className="object-cover w-8 h-6 rounded shadow-sm"
                    />
                    <span className="font-medium">{lang.name}</span>
                  </button>
                ))}
              </div>
            )}

          </div>
          

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg md:hidden hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X className="h-6 w-6 text-[#10a8e9]" /> : <Menu className="h-6 w-6 text-[#10a8e9]" />}
          </button>
        </div>
      </div>



      {mobileMenuOpen && (
        <div className="bg-white border-t md:hidden">
          <div className="px-4 py-4 space-y-3">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleScroll(item.id)}
                className="block w-full px-4 py-2 text-left rounded-lg text-slate-600 hover:bg-slate-50"
              >
                {t(item.labelKey).charAt(0).toUpperCase() + t(item.labelKey).slice(1)}
              </button>
            ))}
          </div>
          {/* Mobile Language Selector */}
            <div className="pt-3 border-t border-slate-200">
              <div className="flex items-center px-4 mb-2 space-x-2">
                <Globe className="w-4 h-4 text-blue-600" />
                <p className="text-xs text-slate-500">Langue / Language</p>
              </div>
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageChange(lang)}
                  className={`w-full flex items-center space-x-3 px-4 py-2 rounded-lg ${
                    currentLang === lang.code ? 'bg-blue-100 text-blue-600' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <img 
                    src={lang.flag} 
                    alt={lang.code}
                    className="object-cover h-5 rounded shadow-sm w-7"
                  />
                  <span className="font-medium">{lang.name}</span>
                </button>
              ))}
            </div>
        </div>
      )}
    </nav>
  );
};
export default Navbar;