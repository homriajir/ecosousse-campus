import { useState } from "react";
import { Undo2 } from "lucide-react";
import { Btn, Chip, Toggle, SelCard, GestureCard, Ring, BadgeTile, Toast, NavBar, Stepper, Mascot, THEMES, type Theme } from "./ui";
import { useLang, useT } from "./i18n";

const STATES = ["default", "pressed", "disabled", "selected"] as const;

function Group({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[32px] bg-white/60 p-6 outline-ink">
      <h3 className="mb-4 font-display text-[22px] font-extrabold">{name}</h3>
      <div className="grid grid-cols-4 gap-5">{children}</div>
    </section>
  );
}
function Cell({ s, children }: { s: string; children: React.ReactNode }) {
  return <div className="flex flex-col items-start gap-2"><span className="text-[13px] font-bold uppercase tracking-wider text-ink/50">{s}</span>{children}</div>;
}

export function ComponentsPage() {
  const t = useT(); const lang = useLang();
  const [step, setStep] = useState(30);
  return (
    <div dir={lang === "ar" ? "rtl" : "ltr"} className="flex w-[1240px] flex-col gap-6 rounded-[52px] bg-background p-8 text-ink outline-ink shadow-hard">
      <header className="flex items-center gap-4"><Mascot shape="drop" fill="var(--water)" size={80} arms="wave" /><div><p className="font-display text-[40px] font-extrabold">{t("Components", "Composants", "المكوّنات")}</p><p className="text-[16px]">{t("8pt grid · radius 32 · 2px outline · shadow 0/6", "Grille 8pt · rayon 32 · contour 2px · ombre 0/6", "شبكة 8 · زوايا 32 · حد 2 · ظل 0/6")}</p></div></header>
      <section className="flex flex-wrap gap-3">
        {(Object.keys(THEMES) as Theme[]).map((k) => (
          <div key={k} className={`flex items-center gap-2 rounded-full ${THEMES[k].bg} py-1 pe-4 ps-1 outline-ink`}><Mascot shape={THEMES[k].shape} fill="white" size={40} arms="none" /><span className="font-bold capitalize">{k}</span></div>
        ))}
      </section>
      <Group name={t("Pill button", "Bouton pilule", "زر")}>{STATES.map((s) => <Cell key={s} s={s}><Btn state={s === "pressed" || s === "disabled" ? s : undefined} variant={s === "selected" ? "white" : "black"}>{t("Continue", "Continuer", "متابعة")}</Btn></Cell>)}</Group>
      <Group name="Chip">{STATES.map((s) => <Cell key={s} s={s}><Chip selected={s === "selected"} state={s === "pressed" || s === "disabled" ? s : undefined}>{t("Today", "Aujourd'hui", "اليوم")}</Chip></Cell>)}</Group>
      <Group name="Toggle">{STATES.map((s) => <Cell key={s} s={s}><Toggle on={s === "selected" || s === "pressed"} disabled={s === "disabled"} /></Cell>)}</Group>
      <Group name={t("Selectable card", "Carte sélectionnable", "بطاقة اختيار")}>{STATES.map((s) => <Cell key={s} s={s}><SelCard className="w-full" title={t("Walk", "Marche", "المشي")} shape="shoe" fill="var(--mobility)" selected={s === "selected"} state={s === "pressed" || s === "disabled" ? s : undefined} /></Cell>)}</Group>
      <Group name={t("Gesture card", "Carte geste", "بطاقة الفعل")}>
        <Cell s="default"><GestureCard className="w-full" theme="waste" title={t("Bottle", "Gourde", "قارورة")} /></Cell>
        <Cell s="pressed"><GestureCard className="w-full translate-y-1.5 shadow-none" theme="mobility" title={t("Walk", "Marche", "المشي")} /></Cell>
        <Cell s="disabled"><GestureCard className="w-full bg-locked opacity-60" theme="water" title={t("Shower", "Douche", "استحمام")} /></Cell>
        <Cell s="selected"><GestureCard className="w-full" theme="water" done title={t("Shower", "Douche", "استحمام")} /></Cell>
      </Group>
      <Group name={t("Progress ring · Badge", "Anneau · Badge", "حلقة · شارة")}>
        <Cell s="ring 31%"><Ring value={312} max={1000}><span className="font-display text-xl font-extrabold">312</span></Ring></Cell>
        <Cell s="ring 100%"><Ring value={1} max={1} color="var(--water)"><span className="font-display text-xl font-extrabold">100%</span></Ring></Cell>
        <Cell s="badge"><BadgeTile label={t("First bottle", "Première gourde", "أول قارورة")} theme="waste" /></Cell>
        <Cell s="locked"><BadgeTile label={t("Team ISSAT", "Équipe ISSAT", "فريق ISSAT")} theme="energy" locked /></Cell>
      </Group>
      <Group name="Toast · Stepper">
        <div className="col-span-2"><Toast>+10 pts <button className="flex min-h-12 items-center gap-1 underline"><Undo2 size={18} />{t("Undo", "Annuler", "تراجع")}</button></Toast></div>
        <Cell s="default"><Stepper value={step} onChange={setStep} /></Cell>
        <Cell s="disabled"><Stepper value={30} disabled /></Cell>
      </Group>
      <section className="grid grid-cols-2 gap-6">
        <div className="relative h-[120px] rounded-[32px] bg-muted outline-ink"><NavBar kind="p" active={0} /></div>
        <div className="relative h-[120px] rounded-[32px] bg-coach outline-ink"><NavBar kind="c" active={1} /></div>
        <div className="col-span-2 rounded-t-[32px] border-x-2 border-t-2 border-ink bg-background p-6"><div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-ink/30" /><p className="font-display text-[24px] font-extrabold">{t("Bottom sheet", "Feuille du bas", "اللوحة السفلية")}</p><p className="text-[16px]">{t("Dimmed background, handle, radius 32 top.", "Fond assombri, poignée, rayon 32.", "خلفية معتمة، مقبض، زوايا 32.")}</p></div>
      </section>
    </div>
  );
}
