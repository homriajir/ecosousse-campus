import { createFileRoute } from "@tanstack/react-router";
import { LanguageScreen, Q1, Q2, Q3, ConsentScreen } from "@/components/eco/onboarding";
import { HomeScreen, PlusSheet, WhichGesture, Scanner, Challenges, Workshops, ChallengeDetail } from "@/components/eco/participant";
import { LivingCampus, Rewards, MapScreen, AIAdvice, WhySheet, AILoading, AIUnavailable } from "@/components/eco/campus";
import { ContractScreen, WeeklyRecap, MeScreen, BadgeSheet, Privacy, SettingsScreen } from "@/components/eco/me";
import { CoachHome, CreateTheme, CreateGoal, CreatePreview, NewAction, Attendance, Report, FinalReport, Mission } from "@/components/eco/coach";
import { BulleScreen, WorkshopDetail } from "@/components/eco/bulle";

export const Route = createFileRoute("/screens")({
  head: () => ({ meta: [{ title: "EcoSousse — All screens" }, { name: "description", content: "Every EcoSousse screen in one vertical column." }] }),
  component: Screens,
});

function Screens() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <main className="mx-auto flex w-[390px] flex-col gap-12 py-12">
        <LanguageScreen /><Q1 /><Q2 /><Q3 /><ConsentScreen />
        <HomeScreen label="Home" /><PlusSheet /><WhichGesture /><Scanner tab="qr" /><Scanner tab="photo" /><HomeScreen label="Home after tap" variant="tapped" /><Challenges /><Workshops /><ChallengeDetail /><ChallengeDetail signed /><WorkshopDetail />
        <LivingCampus /><Rewards /><MapScreen /><AIAdvice /><AIAdvice menu="postpone" /><AIAdvice menu="more" /><WhySheet /><AILoading /><AIUnavailable />
        <ContractScreen /><ContractScreen signed /><WeeklyRecap /><MeScreen /><BadgeSheet /><Privacy /><Privacy dialog /><SettingsScreen /><HomeScreen label="Home · dark" dark /><MeScreen label="Me · dark" dark />
        <CoachHome /><CreateTheme /><CreateGoal /><CreatePreview /><CreatePreview launched /><NewAction /><NewAction published /><Attendance /><Report /><FinalReport /><Mission />
        <BulleScreen ctx="contract" view="chat" label="Bulle · contract chat" /><BulleScreen ctx="workshop" view="chat" label="Bulle · workshop chat" /><BulleScreen ctx="challenge" view="chat" label="Bulle · challenge chat" /><BulleScreen ctx="contract" view="thinking" label="Bulle · thinking" /><BulleScreen ctx="contract" view="answer" label="Bulle · answer" /><BulleScreen ctx="workshop" view="answer" label="Bulle · answer (workshop)" /><BulleScreen ctx="contract" view="why" label="Bulle · why this answer" /><BulleScreen ctx="contract" view="unavailable" label="Bulle · unavailable" /><BulleScreen ctx="contract" view="offline" label="Bulle · offline" /><BulleScreen ctx="home" view="answer" label="Bulle · dark" dark />
        <HomeScreen label="Empty" variant="empty" /><HomeScreen label="Offline" variant="offline" /><HomeScreen label="Synced" variant="synced" /><HomeScreen label="Sync error" variant="error" /><HomeScreen label="Paused contract" variant="paused" /><HomeScreen label="Finished challenge" variant="finished" /><HomeScreen label="Full workshop" variant="fullws" />
      </main>
    </div>
  );
}
