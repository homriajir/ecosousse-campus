import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { LangContext, type Lang } from "@/components/eco/i18n";
import { ComponentsPage } from "@/components/eco/components-page";
import { LanguageScreen, Q1, Q2, Q3, ConsentScreen } from "@/components/eco/onboarding";
import { HomeScreen, PlusSheet, WhichGesture, Scanner, Challenges, Workshops, ChallengeDetail } from "@/components/eco/participant";
import { LivingCampus, Rewards, MapScreen, AIAdvice, WhySheet, AILoading, AIUnavailable } from "@/components/eco/campus";
import { ContractScreen, WeeklyRecap, MeScreen, BadgeSheet, Privacy, SettingsScreen } from "@/components/eco/me";
import { CoachHome, CreateTheme, CreateGoal, CreatePreview, NewAction, Attendance, Report, FinalReport, Mission } from "@/components/eco/coach";
import { Mascot } from "@/components/eco/ui";
import { BulleCtx, BulleScreen, WorkshopDetail } from "@/components/eco/bulle";
import { cn } from "@/lib/utils";

const SECTIONS = ["components", "onboarding", "daily", "campus", "me", "coach", "bulle", "states"] as const;
type Section = (typeof SECTIONS)[number];

export const Route = createFileRoute("/")({
  validateSearch: (s: Record<string, unknown>): { s?: Section } => {
    const v = s["s"];
    return typeof v === "string" && (SECTIONS as readonly string[]).includes(v) ? { s: v as Section } : {};
  },
  head: () => ({
    meta: [
      { title: "EcoSousse — App design screens" },
      { name: "description", content: "EcoSousse mobile app: components and every screen in English, French and Arabic." },
      { property: "og:title", content: "EcoSousse — App design screens" },
      { property: "og:description", content: "Joyful campus eco-habits app: participant and coach screens in EN, FR and AR." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Board,
});

const LABELS: Record<Section, string> = { components: "Components", onboarding: "Onboarding", daily: "Daily use", campus: "Campus & AI", me: "Contract & Me", coach: "Coach", bulle: "Bulle AI", states: "States" };

function Board() {
  const { s = "onboarding" } = Route.useSearch();
  const [lang, setLang] = useState<Lang>("en");
  const [bulleOn, setBulleOn] = useState(true);
  const screens: Record<Section, ReactNode> = {
    components: <ComponentsPage />,
    onboarding: <><LanguageScreen /><Q1 /><Q2 /><Q3 /><ConsentScreen /></>,
    daily: <><HomeScreen label="Home" /><PlusSheet /><WhichGesture /><Scanner tab="qr" /><Scanner tab="photo" /><HomeScreen label="Home after tap" variant="tapped" /><Challenges /><Workshops /><ChallengeDetail /><ChallengeDetail signed /></>,
    campus: <><LivingCampus /><Rewards /><MapScreen /><AIAdvice /><AIAdvice menu="postpone" /><AIAdvice menu="more" /><WhySheet /><AILoading /><AIUnavailable /></>,
    me: <><ContractScreen /><ContractScreen signed /><WeeklyRecap /><MeScreen /><BadgeSheet /><Privacy /><Privacy dialog /><SettingsScreen onLang={setLang} /><HomeScreen label="Home · dark" dark /><MeScreen label="Me · dark" dark /></>,
    coach: <><CoachHome /><CreateTheme /><CreateGoal /><CreatePreview /><CreatePreview launched /><NewAction /><NewAction published /><Attendance /><Report /><FinalReport /><Mission /></>,
    bulle: <><HomeScreen label="Home · Bulle button" /><ContractScreen /><ChallengeDetail /><WorkshopDetail /><BulleScreen ctx="contract" view="chat" label="Bulle · contract chat" /><BulleScreen ctx="workshop" view="chat" label="Bulle · workshop chat" /><BulleScreen ctx="challenge" view="chat" label="Bulle · challenge chat" /><BulleScreen ctx="contract" view="thinking" label="Bulle · thinking" /><BulleScreen ctx="contract" view="answer" label="Bulle · answer" /><BulleScreen ctx="workshop" view="answer" label="Bulle · answer (workshop)" /><BulleScreen ctx="contract" view="why" label="Bulle · why this answer" /><BulleScreen ctx="contract" view="unavailable" label="Bulle · unavailable" /><BulleScreen ctx="contract" view="offline" label="Bulle · offline" /><BulleScreen ctx="home" view="answer" label="Bulle · dark" dark /><SettingsScreen onLang={setLang} /><CreatePreview /><NewAction /></>,
    states: <><HomeScreen label="Empty" variant="empty" /><HomeScreen label="Offline" variant="offline" /><HomeScreen label="Synced" variant="synced" /><HomeScreen label="Sync error" variant="error" /><HomeScreen label="Paused contract" variant="paused" /><HomeScreen label="Finished challenge" variant="finished" /><HomeScreen label="Full workshop" variant="fullws" /></>,
  };
  return (
    <LangContext.Provider value={lang}>
      <BulleCtx.Provider value={{ on: bulleOn, setOn: setBulleOn }}>
      <div className="min-h-screen text-ink">
        <header className="sticky top-0 z-50 border-b-2 border-ink bg-cream">
          <div className="flex flex-wrap items-center gap-4 px-8 py-4">
            <div className="flex items-center gap-2"><Mascot shape="drop" fill="var(--water)" size={44} arms="wave" /><h1 className="font-display text-[28px] font-extrabold">EcoSousse</h1></div>
            <nav className="flex flex-wrap gap-2">
              {SECTIONS.map((k) => (
                <Link key={k} to="/" search={{ s: k }} className={cn("inline-flex h-12 items-center rounded-full px-4 text-[15px] font-bold outline-ink", s === k ? "bg-ink text-cream" : "bg-white")}>{LABELS[k]}</Link>
              ))}
            </nav>
            <div className="ms-auto flex rounded-full bg-white p-1 outline-ink">
              {([["en", "EN"], ["fr", "FR"], ["ar", "عربي"]] as const).map(([k, l]) => (
                <button key={k} onClick={() => setLang(k)} className={cn("h-11 min-w-14 rounded-full px-3 text-[15px] font-bold", lang === k && "bg-ink text-cream")}>{l}</button>
              ))}
            </div>
          </div>
        </header>
        <main className="flex flex-wrap gap-10 p-8">{screens[s]}</main>
      </div>
      </BulleCtx.Provider>
    </LangContext.Provider>
  );
}
