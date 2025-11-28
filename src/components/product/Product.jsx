// Products Component
import {ChevronRight} from 'lucide-react';
import {products} from "../../constants"
import { useTranslation } from "react-i18next";

const Product = () => {
 const { t } = useTranslation();
 
  return (
    <section id="produits" className="py-20 bg-slate-50">
      <div className="px-4 mx-auto max-w-7xl">
        <h2 className="mb-4 text-4xl font-bold text-center text-slate-900">{t(products.h2title)}</h2>
        <p className="max-w-2xl mx-auto mb-16 text-center text-slate-600">
          {t(products.description)}
        </p>
        
        <div className="grid gap-12 md:grid-cols-2">
          {products.donnee.map((product, index) => {
            return (
              <div key={index} className="overflow-hidden transition-all transform bg-white shadow-xl rounded-xl hover:scale-105">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={t(product.title)}
                    className="object-cover w-full h-full transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
                <div className="p-8">
                  <h3 className="mb-4 text-3xl font-bold text-slate-900">{t(product.title)}</h3>
                  <p className="mb-6 text-slate-600">{t(product.description)}</p>
                  <ul className="space-y-3">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-slate-700">
                        <ChevronRight className={`h-5 w-5 ${product.iconColor} mr-2`} />
                        {t(feature)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
export default Product