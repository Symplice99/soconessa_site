import { useEffect, useState } from "react";
import portImage1 from '../../assets/port.jpg';
import portImage2 from '../../assets/port2.jpg';
import coton from '../../assets/coton1.png';
import {ChevronRight} from 'lucide-react';
import { useTranslation } from "react-i18next";
import {hero} from "../../constants"

const Hero = ({ scrollToSection }) => {
  const { t } = useTranslation();
  const images = [portImage1,portImage2,coton];
  const [index, setIndex] = useState(0);

  // Change image toutes les 5 secondes
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);
  return (
    <section id="accueil" className="relative pt-32 pb-20 px-4 h-screen overflow-hidden">
      {/* --- BACKGROUND SLIDESHOW --- */}
      <div className="absolute inset-0">
        {images.map((img, i) => (
          <div
            key={i}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-[1500ms] 
            ${i === index ? "opacity-100" : "opacity-0"}`}
            style={{ backgroundImage: `url(${img})` }}
          ></div>
        ))}

        {/* Superposition sombre pour lisibilité */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="relative z-10 w-full mx-auto max-w-7xl">
        <div className="text-center">
          <h1 className="mb-6 text-5xl font-bold text-white md:text-6xl drop-shadow-2xl">
            {t(hero.h1title)}
            <span className="block mt-2 text-blue-400 drop-shadow-lg">{t(hero.span)}</span>
          </h1>
          <p className="max-w-3xl mx-auto mb-10 text-xl font-medium text-white drop-shadow-lg">
            {t(hero.description)}
          </p>
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-[#10a8e9] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#0d8bc0] transition-all transform hover:scale-105 shadow-2xl inline-flex items-center"
          >
            {t(hero.bouton)}
            <ChevronRight className="w-5 h-5 ml-2" />
          </button>
        </div>
      </div>
    </section>
  );
};
export default Hero;