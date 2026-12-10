"use client";

import { createContext, useContext } from "react";
import { DEFAULT_LOCALE } from "@/utils/formatDate";

const LocaleContext = createContext(DEFAULT_LOCALE);

/** Supplies the signed-in user's profile language to client components. */
export function LocaleProvider({ locale, children }: { locale: string; children: React.ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale(): string {
  return useContext(LocaleContext);
}
