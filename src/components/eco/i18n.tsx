import { createContext, useContext } from "react";

export type Lang = "en" | "fr" | "ar";
export const LangContext = createContext<Lang>("en");

/** t(en, fr, ar) — picks the string for the frame's language. */
export function useT() {
  const lang = useContext(LangContext);
  return (en: string, fr: string, ar: string) => (lang === "fr" ? fr : lang === "ar" ? ar : en);
}
export function useLang() {
  return useContext(LangContext);
}
