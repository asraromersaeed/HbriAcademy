import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'ti';

interface Translations {
  [key: string]: {
    en: string;
    ti: string;
  };
}

const translations: Translations = {
  // Navigation
  "nav.courses": { en: "Explore Courses", ti: "ኮርሳት ዳህስሱ" },
  "nav.live": { en: "Live Classes", ti: "ቀጥታ ክላሳት" },
  "nav.pricing": { en: "Pricing Plans", ti: "ዋጋታት" },
  "nav.login": { en: "Log In", ti: "እቶ" },
  "nav.signup": { en: "Join for Free", ti: "ብነጻ ተመዝገብ" },
  "nav.dashboard": { en: "Dashboard", ti: "ዳሽቦርድ" },
  "nav.admin": { en: "Instructor Portal", ti: "ኣመሓዳሪ" },
  
  // Home Page
  "home.hero.title": { en: "Learn without limits", ti: "ብዘይ ደረት ተምሃር" },
  "home.hero.subtitle": { en: "Build skills with courses, certificates, and degrees online from world-class instructors.", ti: "ካብ ብሉጻት መምህራን ብኦንላይን ኮርሳትን ሰርቲፊኬታትን ክእለትካ ኣማዕብል።" },
  "home.hero.cta.courses": { en: "Explore Courses", ti: "ኮርሳት ዳህስሱ" },
  "home.hero.cta.live": { en: "Join Live Classes", ti: "ቀጥታ ክላሳት ተጸምበሩ" },
  
  // Dashboard & Admin
  "admin.title": { en: "Instructor Dashboard", ti: "ናይ መምህር ዳሽቦርድ" },
  "admin.add_course": { en: "Add a Course", ti: "ኮርስ ወስኽ" },
};

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  setLang: () => {},
  t: () => '',
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Language>('en');

  const t = (key: string) => {
    return translations[key]?.[lang] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
