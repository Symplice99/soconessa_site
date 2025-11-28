// Services Component
import {services} from '../../constants'
import { useTranslation } from "react-i18next";

const Service = () => {
const { t } = useTranslation();

  return (
    <section id="services" className="py-20 bg-[#eceef0]">
      <div className="px-4 mx-auto max-w-7xl">
        <h2 className="mb-4 text-4xl font-bold text-center text-slate-900">{t(services.h2title)}</h2>
        <p className="max-w-2xl mx-auto mb-16 text-center text-slate-600">
          {t(services.description)}
        </p>
        
        <div className="grid gap-8 md:grid-cols-3">
          {services.donnee.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index}
                className={`bg-gradient-to-br ${service.bgColor} p-8 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2`}
              >
                <div className={`${service.iconBg} w-16 h-16 rounded-lg flex items-center justify-center mb-6`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-4 text-2xl font-bold text-slate-900">{t(service.title)}</h3>
                <p className="text-slate-700">{t(service.description)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
export default Service;