import React, { createContext, useContext, useMemo } from 'react';

const LanguageContext = createContext({
  lang: 'ES',
  setLang: () => {},
  isEs: true,
  isEn: false,
  isPt: false,
  tx: (es) => es,
});

export function LanguageProvider({ lang = 'ES', setLang, children }) {
  const normalized = lang === 'EN' || lang === 'PT' ? lang : 'ES';

  const value = useMemo(() => {
    const isEn = normalized === 'EN';
    const isPt = normalized === 'PT';
    const isEs = !isEn && !isPt;
    const tx = (es, en, pt) => (isEn ? (en ?? es) : isPt ? (pt ?? es) : es);

    return {
      lang: normalized,
      setLang,
      isEs,
      isEn,
      isPt,
      tx,
    };
  }, [normalized, setLang]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
