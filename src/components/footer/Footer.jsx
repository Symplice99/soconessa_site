// Footer Component
import logo from "../../assets/logosocones2.png";
import { useTranslation } from "react-i18next";
import {footerProduits} from "../../constants"
import {footerSocones} from "../../constants"
import {footerActivity} from "../../constants"
import {footerEntreprise} from "../../constants"
// import {footerProduits} from "../../constants"

// import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
const Footer = ({ scrollToSection }) => {
  const { t } = useTranslation();
    const menuItems = [
      { id: "accueil", labelKey: "menu.home" },
      { id: "services", labelKey: "menu.service" },
      { id: "produits", labelKey: "menu.products" },
      { id: "apropos", labelKey: "menu.about" },
      { id: "contact", labelKey: "menu.contact" },
    ];
  //   const socialLinks = [
  //   {
  //     name: "Facebook",
  //     icon: FaFacebook,
  //     url: "https://facebook.com/socones",
  //     color: "hover:text-blue-500"
  //   },
  //   {
  //     name: "Twitter/X",
  //     icon: FaTwitter,
  //     url: "https://twitter.com/socones",
  //     color: "hover:text-sky-400"
  //   },
  //   {
  //     name: "Instagram",
  //     icon: FaInstagram,
  //     url: "https://instagram.com/socones",
  //     color: "hover:text-pink-500"
  //   },
  //   {
  //     name: "LinkedIn",
  //     icon: FaLinkedin,
  //     url: "https://linkedin.com/company/socones",
  //     color: "hover:text-blue-600"
  //   }
  // ];
  return (
    <footer className="py-12 bg-slate-900 text-slate-300">
      <div className="px-4 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 mb-8 md:grid-cols-5">

  {/* Logo */}
  <div className="md:col-span-1">
    <div className="flex items-center mb-2">
      <img
        src={logo}
        alt="Socones SA"
        className="h-[100px] w-[100px] object-contain drop-shadow-md"
      />
      <span className="ml-[-20px] text-2xl font-bold text-[#10a8e9]">
        {t(footerSocones.name)}
      </span>
    </div>
    <p className="text-wrap text-slate-400">
      {t(footerSocones.description)}
    </p>
  </div>

  {/* Autres sections */}
  <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:col-span-4">

    {/* Menu */}
    <div>
      <h4 className="mb-4 font-bold text-white">{t(footerSocones.menu)}</h4>
      <div className="space-y-2">
        {menuItems.map(
          (item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="block transition-colors text-slate-400 hover:text-blue-400"
            >
              {t(item.labelKey).charAt(0).toUpperCase() + t(item.labelKey).slice(1)}
            </button>
          )
        )}
      </div>
    </div>

    {/* Entreprise */}
    <div>
      <h4 className="mb-4 text-lg font-semibold text-white">{t(footerEntreprise.title)}</h4>
      <ul className="space-y-2 text-slate-400">
        <li className="cursor-pointer hover:text-blue-400">{t(footerEntreprise.li1title)}</li>
        <li className="cursor-pointer hover:text-blue-400">{t(footerEntreprise.li2title)}</li>
        <li className="cursor-pointer hover:text-blue-400">{t(footerEntreprise.li3title)}</li>
        <li className="cursor-pointer hover:text-blue-400">{t(footerEntreprise.li4title)}</li>
      </ul>
    </div>

    {/* Activités */}
    <div>
      <h4 className="mb-4 text-lg font-semibold text-white">{t(footerActivity.title)}</h4>
      <ul className="space-y-2 text-slate-400">
        <li className="cursor-pointer hover:text-blue-400">{t(footerActivity.li1title)}</li>
        <li className="cursor-pointer hover:text-blue-400">{t(footerActivity.li2title)}</li>
        <li className="cursor-pointer hover:text-blue-400">{t(footerActivity.li3title)}</li>
        <li className="cursor-pointer hover:text-blue-400">{t(footerActivity.li4title)}</li>
      </ul>
    </div>

    {/* Produits */}
    <div>
      <h4 className="mb-4 text-lg font-semibold text-white">{t(footerProduits.title)}</h4>
      <ul className="space-y-2 text-slate-400">
        <li className="cursor-pointer hover:text-blue-400">{t(footerProduits.li1title)}</li>
        <li className="cursor-pointer hover:text-blue-400">{t(footerProduits.li2title)}</li>
        <li className="cursor-pointer hover:text-blue-400">{t(footerProduits.li3title)}</li>
        <li className="cursor-pointer hover:text-blue-400">{t(footerProduits.li4title)}</li>
      </ul>
    </div>

  </div>
</div>


        
        <div className="pt-4 text-center border-t border-slate-800">
          <p className="text-slate-400">
            &copy; {new Date().getFullYear()} {t(footerSocones.copyring)}
          </p>
        </div>
      </div>
    </footer>
  );
};
export default Footer;