// src/i18n.js (ou .ts)

// Import principal d'i18next (moteur de traduction)
import i18n from "i18next";

// Adaptateur pour intégrer i18next à React (hook useTranslation, <Trans>, etc.)
import { initReactI18next } from "react-i18next";

// Plugin qui détecte automatiquement la langue du navigateur / utilisateur
// (il vérifie localStorage, cookie, querystring, navigator, etc. selon sa configuration)
import LanguageDetector from "i18next-browser-languagedetector";

// Import des fichiers JSON contenant tes traductions
import fr from "./fr.json";
import en from "./en.json";

/*
  Configuration d'i18next :
  - .use(LanguageDetector) : on ajoute le détecteur de langue pour déterminer automatiquement la langue préférée de l'utilisateur
  - .use(initReactI18next) : on branche i18next à React (fournit le Provider et le hook useTranslation)
  - .init({...}) : initialise i18next avec les options fournies
*/
i18n
  .use(LanguageDetector)         // détecte la langue (navigator, localStorage, etc.)
  .use(initReactI18next)        // connecte i18next à React
  .init({
    // Resources : les dictionnaires de traductions synchrones (clé => namespace => contenu)
    resources: {
      fr: { translation: fr },  // namespace "translation" pour le français
      en: { translation: en }   // namespace "translation" pour l'anglais
    },

    // fallbackLng : langue utilisée si la langue détectée n'existe pas dans resources
    // ici on retombe sur le français par défaut
    fallbackLng: "en",

    // interpolation : options pour le remplacement de variables dans les chaînes
    interpolation: {
      // escapeValue false car React échappe déjà le contenu par défaut.
      // Évite le double-échappement (utile quand on insère du HTML via <Trans>).
      escapeValue: false,
    }

    // tu peux ajouter d'autres options ici (ex: ns, defaultNS, debug, detection options...)
  });

export default i18n; // on exporte l'instance i18n pour pouvoir appeler i18n.changeLanguage(...) depuis d'autres fichiers
