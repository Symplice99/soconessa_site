// About Component
import React from 'react';
import {ChevronRight } from 'lucide-react';
import { abouts} from "../../constants";
import { useTranslation } from "react-i18next";
const About = () => {
  const { t } = useTranslation();
  // const [isHovered, setIsHovered] = useState(false);

  // const handleReadMore = () => {
  //   // Vous pouvez remplacer par votre logique de navigation
  //   // navigate('/about-entreprise') ; // ou utiliser React Router
  //   window.open('/about-entreprise', '_blank'); //pour ouvrir dans un nouvel onglet
  // };

  return (
    <section id="apropos" className="py-20 bg-white">
      <div className="px-4 mx-auto max-w-7xl">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div 
            className="relative cursor-pointer group"
            // onMouseEnter={() => setIsHovered(true)}
            // onMouseLeave={() => setIsHovered(false)}
            // onClick={handleReadMore}
            >
            {/* Overlay avec "Lire plus" */}
            {/* <div className={`absolute inset-0 bg-blue-600/20 rounded-2xl flex items-center justify-center transition-all duration-300 z-10 ${isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
              <div className="text-center">
                <Eye className="h-16 w-16 text-[#0d8bc0] mx-auto mb-4 animate-pulse" />
                <span className="text-3xl font-bold text-[#0d8bc0]">Voir plus</span>
              </div>
            </div> */}

            {/* Contenu original */}
            {/* <div className={`transition-all duration-300 ${isHovered ? 'blur-sm' : ''}`}> */}
            <div className="transition-all duration-300">
              <h2 className="mb-6 text-4xl font-bold text-slate-900">{t(abouts.h2title)}</h2>
              <p className="mb-6 text-lg text-slate-700">
                {t(abouts.desc1)}
              </p>
              <p className="mb-6 text-lg text-slate-700">
                {t(abouts.desc2)}
              </p>
            </div>
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="p-6 text-center rounded-lg bg-blue-50">
                  <div className="mb-2 text-4xl font-bold text-blue-600">{t(abouts.expnum)}</div>
                  <div className="text-slate-700">{t(abouts.exptitle)}</div>
                </div>
                <div className="p-6 text-center rounded-lg bg-green-50">
                  <div className="mb-2 text-4xl font-bold text-green-600">{t(abouts.clientnum)}</div>
                  <div className="text-slate-700">{t(abouts.clientitle)}</div>
                </div>
              </div>
          </div>

          <div className="p-12 shadow-xl bg-gradient-to-br from-blue-100 to-green-100 rounded-2xl">
            <h3 className="mb-6 text-2xl font-bold text-slate-900">{t(abouts.h3title)}</h3>
            <div className="space-y-4">
              {abouts.donnee.map((value, index) => (
                <div key={index} className="flex items-start">
                  <ChevronRight className="flex-shrink-0 w-6 h-6 mt-1 mr-3 text-blue-600" />
                  <div>
                    <h4 className="mb-1 font-bold text-slate-900">{t(value.title)}</h4>
                    <p className="text-slate-700">{t(value.description)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default About;