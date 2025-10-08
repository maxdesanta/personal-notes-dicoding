import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const LocaleContext = createContext(null);

export function LocaleProvider({ children }) {
    const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'id');

    useEffect(() => {
        localStorage.setItem('lang', lang);
    }, [lang]);

    const changeLang = (lang) => {
        setLang(lang);
    }

    const value = useMemo(() => ({
        lang,
        changeLang
    }), [lang]);

    return (
        <LocaleContext.Provider value={value}>
            {children}
        </LocaleContext.Provider>
    );
}

export const useLang = () => useContext(LocaleContext);