import { useState } from "react";
import * as Slider from "@radix-ui/react-slider";
import { CalendarDays, MapPin, QrCode, Check, Maximize, FileDown, Loader2, ShieldCheck, TrendingUp, Users, Bell } from "lucide-react";
import { Phone, Mascot, Star, Blob, Title, Btn, Chip, Bar, Ring, Card, Toggle, Stepper, Toast, Progress3, THEMES, type Theme } from "./ui";
import { Confetti } from "./participant";
import { useT } from "./i18n";
import { HelpMeWrite } from "./bulle";
import { cn } from "@/lib/utils";

const ALL: Theme[] = ["water", "waste", "energy", "mobility", "food"];

function DayChips() {
  const t = useT();
  return <div className="flex gap-1.5">{t("Mon,Tue,Wed,Thu,Fri", "Lun,Mar,Mer,Jeu,Ven", "إث,ثل,أر,خم,جم").split(",").map((d, i) => <span key={d} className={cn("grid h-12 flex-1 place-items-center rounded-full text-[14px] font-bold outline-ink", i === 3 ? "bg-ink text-cream" : "bg-white")}>{d}</span>)}</div>;
}

export function CoachHome() {
  const t = useT();
  return (
    <Phone label="Coach · Home" bg="bg-coach" nav="c" navActive={0}>
      <Star className="end-6 top-2" size={80} />
      <div className="flex flex-col gap-4 px-6 pt-2">
        <Title>{t("Hello Ms Hela", "Bonjour Mme Hela", "مرحبا السيدة هالة")}</Title>
        <DayChips />
        <div className="relative h-[220px] overflow-hidden rounded-[32px] bg-waste p-5 outline-ink shadow-hard">
          <p className="max-w-[55%] font-display text-[24px] font-extrabold leading-tight">{t("Zero-plastic campus", "Campus zéro plastique", "حرم بلا بلاستيك")}</p>
          <div className="mt-3"><Ring value={312} max={1000} size={100} color="var(--ink)"><span className="text-[14px] font-extrabold">312/1000</span></Ring></div>
          <span className="absolute -bottom-6 end-0"><Mascot shape="bottle" fill="white" size={170} arms="wave" /></span>
        </div>
        <Card className="flex items-center gap-3 p-4"><CalendarDays /><div className="flex-1"><p className="text-[17px] font-bold">{t("Thursday 12:00 workshop", "Atelier jeudi 12:00", "ورشة الخميس 12:00")}</p><p className="text-[15px]">18/30 {t("signed up", "inscrits", "مسجّل")}</p></div></Card>
        <Btn>{t("Create a challenge", "Créer un défi", "أنشئ تحديًا")}</Btn>
        <Btn variant="outline">{t("Create an action", "Créer une action", "أنشئ نشاطًا")}</Btn>
      </div>
    </Phone>
  );
}

export function CreateTheme() {
  const t = useT(); const [th, setTh] = useState<Theme>("waste");
  const names: Record<Theme, string> = { water: t("Water", "Eau", "الماء"), waste: t("Waste", "Déchets", "النفايات"), energy: t("Energy", "Énergie", "الطاقة"), mobility: t("Mobility", "Mobilité", "التنقّل"), food: t("Food", "Alimentation", "الغذاء"), ai: "AI" };
  return (
    <Phone label="Create 1/3 · Theme" bg={THEMES[th].bg}>
      <div className="flex h-full flex-col gap-4 px-6 pb-8 pt-2">
        <Progress3 step={1} />
        <Title>{t("Which theme?", "Quel thème ?", "أي موضوع؟")}</Title>
        <div className="grid grid-cols-2 gap-3">
          {ALL.map((k, i) => (
            <button key={k} onClick={() => setTh(k)} className={cn("relative flex h-[118px] items-end overflow-hidden rounded-[28px] p-4 outline-ink", THEMES[k].bg, th === k && "shadow-hard ring-4 ring-white", i === 4 && "col-span-2")}>
              <span className="relative z-10 font-display text-[20px] font-extrabold">{names[k]}</span>
              <span className="absolute -top-1 end-[-10px]"><Mascot shape={THEMES[k].shape} fill="white" size={80} arms="none" /></span>
              {th === k && <span className="absolute start-3 top-3 grid size-8 place-items-center rounded-full bg-ink text-cream"><Check size={18} strokeWidth={3} /></span>}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">{[t("Zero plastic", "Zéro plastique", "صفر بلاستيك"), t("Bottle refills", "Recharges gourde", "تعبئة القوارير"), t("Sorting week", "Semaine du tri", "أسبوع الفرز")].map((p, i) => <Chip key={p} selected={i === 0}>{p}</Chip>)}</div>
        <Btn className="mt-auto">{t("Continue", "Continuer", "متابعة")}</Btn>
      </div>
    </Phone>
  );
}

export function CreateGoal() {
  const t = useT(); const [goal, setGoal] = useState([1000]); const [dur, setDur] = useState(1); const [mode, setMode] = useState(1);
  return (
    <Phone label="Create 2/3 · Goal" bg="bg-waste">
      <Star className="end-4 top-20" size={100} />
      <div className="flex h-full flex-col gap-4 px-6 pb-8 pt-2">
        <Progress3 step={2} />
        <Title>{t("Which goal?", "Quel objectif ?", "أي هدف؟")}</Title>
        <div className="rounded-[32px] bg-white p-5 text-center outline-ink shadow-hard">
          <p className="font-display text-[56px] font-extrabold leading-none">{(goal[0] ?? 0).toLocaleString("en-US")}</p><p className="text-[18px] font-bold">{t("bottles", "bouteilles", "قارورة")}</p>
          <Slider.Root value={goal} onValueChange={setGoal} min={100} max={3000} step={50} className="relative mt-4 flex h-12 items-center"><Slider.Track className="relative h-4 grow rounded-full bg-muted outline-ink"><Slider.Range className="absolute h-full rounded-full bg-waste" /></Slider.Track><Slider.Thumb aria-label="goal" className="block size-9 rounded-full bg-ink" /></Slider.Root>
        </div>
        <p className="text-[16px] font-bold">{t("Duration", "Durée", "المدة")}</p>
        <div className="flex gap-2">{[1, 3, 6].map((w, i) => <Chip key={w} selected={dur === i} onClick={() => setDur(i)}>{w} {t(w === 1 ? "week" : "weeks", w === 1 ? "semaine" : "semaines", "أسابيع")}</Chip>)}</div>
        <p className="text-[16px] font-bold">{t("Format", "Format", "الصيغة")}</p>
        <div className="flex rounded-full bg-white p-1 outline-ink">{[t("Individual", "Individuel", "فردي"), t("Collective", "Collectif", "جماعي"), t("Team", "Équipe", "فرق")].map((l, i) => <button key={l} onClick={() => setMode(i)} className={cn("h-12 flex-1 rounded-full text-[15px] font-bold", mode === i && "bg-ink text-cream")}>{l}</button>)}</div>
        <Btn className="mt-auto">{t("Continue", "Continuer", "متابعة")}</Btn>
      </div>
    </Phone>
  );
}

export function CreatePreview({ launched: l0 = false }: { launched?: boolean }) {
  const t = useT(); const [launched, setLaunched] = useState(l0);
  return (
    <Phone label={l0 ? "Create · launched" : "Create 3/3 · Preview"} bg="bg-coach">
      {launched && <Confetti />}
      <div className="flex h-full flex-col gap-4 px-6 pb-8 pt-2">
        <Progress3 step={3} />
        <Title>{t("What participants will see", "Ce que verront les participants", "ما سيراه المشاركون")}</Title>
        <div className="rounded-[40px] bg-background p-4 outline-ink">
          <div className="relative h-[200px] overflow-hidden rounded-[32px] bg-waste p-5 outline-ink shadow-hard">
            <p className="max-w-[55%] font-display text-[24px] font-extrabold leading-tight">{t("Zero-plastic campus", "Campus zéro plastique", "حرم بلا بلاستيك")}</p>
            <p className="text-[15px] font-bold">0/1,000 · {t("3 weeks", "3 semaines", "3 أسابيع")}</p>
            <Bar value={0} max={1} className="mt-3 max-w-[55%]" />
            <span className="absolute -bottom-6 end-0"><Mascot shape="bottle" fill="white" size={160} arms={launched ? "up" : "wave"} mood={launched ? "joy" : "happy"} className={launched ? "animate-jump" : ""} /></span>
          </div>
          <p className="mt-3 flex items-center gap-2 text-[15px] font-bold"><Users size={18} />{t("Collective gauge", "Jauge collective", "مقياس جماعي")}</p>
        </div>
        {!launched && <HelpMeWrite kind="challenge" />}
        {launched ? <div className="rounded-[28px] bg-white p-4 text-center font-display text-[22px] font-extrabold outline-ink shadow-hard animate-pop">{t("Challenge launched!", "Défi lancé !", "تم إطلاق التحدي!")}</div>
          : <Btn className="mt-auto" onClick={() => setLaunched(true)}>{t("Launch challenge", "Lancer le défi", "أطلق التحدي")}</Btn>}
      </div>
    </Phone>
  );
}

export function NewAction({ published: p0 = false }: { published?: boolean }) {
  const t = useT(); const [seats, setSeats] = useState(30); const [wl, setWl] = useState(true); const [pub, setPub] = useState(p0);
  return (
    <Phone label={p0 ? "New action · published" : "New action"} bg="bg-coach">
      <div className="flex flex-col gap-3 px-6 pt-2">
        <Title>{t("New action", "Nouvelle action", "نشاط جديد")}</Title>
        <Card className="flex flex-col gap-3 p-4">
          <label className="text-[15px] font-bold">{t("Title", "Titre", "العنوان")}<input defaultValue={t("Cafeteria sorting", "Tri à la cafétéria", "الفرز في المطعم")} className="mt-1 h-12 w-full rounded-full bg-muted px-4 text-[16px] outline-ink" /></label>
          <label className="text-[15px] font-bold">{t("Date", "Date", "التاريخ")}<input type="datetime-local" defaultValue="2026-12-03T12:00" className="mt-1 h-12 w-full rounded-full bg-muted px-4 text-[16px] outline-ink" /></label>
        </Card>
        <HelpMeWrite kind="action" />
        <div className="relative h-[96px] overflow-hidden rounded-[28px] bg-white outline-ink">
          <svg className="absolute inset-0 size-full" aria-hidden><path d="M0 70 H400 M120 0 V160 M260 0 V160" stroke="var(--muted)" strokeWidth="14" /></svg>
          <div className="absolute start-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-waste outline-ink shadow-hard-sm rtl:translate-x-1/2"><MapPin /></div>
          <span className="absolute bottom-2 start-3 rounded-full bg-white px-3 py-1 text-[14px] font-bold outline-ink">{t("ISSAT cafeteria", "Cafétéria ISSAT", "مطعم ISSAT")}</span>
        </div>
        <div className="flex items-center justify-between rounded-[20px] bg-white px-4 py-2 outline-ink"><span className="text-[16px] font-bold">{t("Seats", "Places", "المقاعد")}</span><Stepper value={seats} onChange={setSeats} /></div>
        <div className="flex min-h-14 items-center rounded-[20px] bg-white px-4 outline-ink"><span className="flex-1 text-[16px] font-bold">{t("Waitlist", "Liste d'attente", "قائمة الانتظار")}</span><Toggle on={wl} onChange={setWl} /></div>
        <Btn onClick={() => setPub(true)}>{t("Publish", "Publier", "نشر")}</Btn>
      </div>
      {pub && <Toast className="absolute inset-x-6 bottom-[116px] z-20"><Bell size={18} />{t("Notification sent to participants", "Notification envoyée", "تم إرسال الإشعار للمشاركين")}</Toast>}
    </Phone>
  );
}

export function Attendance() {
  const t = useT();
  const names = ["Amira", "Youssef", "Salma", "Karim", "Ines"];
  const [checked, setChecked] = useState<string[]>(["Amira", "Salma"]);
  return (
    <Phone label="Attendance" bg="bg-coach" nav="c" navActive={2}>
      <div className="flex flex-col gap-4 px-6 pt-2">
        <Title>{t("Attendance", "Présence", "الحضور")}</Title>
        <div className="rounded-[32px] bg-white p-5 text-center outline-ink shadow-hard"><p className="font-display text-[64px] font-extrabold leading-none">{16 + checked.length} / 30</p><p className="text-[18px] font-bold">{t("present", "présents", "حاضر")}</p></div>
        <div className="flex flex-col gap-2">{names.map((n) => { const on = checked.includes(n); return (
          <button key={n} onClick={() => setChecked((c) => (on ? c.filter((x) => x !== n) : [...c, n]))} className="flex min-h-14 items-center gap-3 rounded-[20px] bg-white px-4 outline-ink">
            <span className={cn("grid size-8 place-items-center rounded-[10px] outline-ink transition-colors", on ? "bg-waste" : "bg-white")}>{on && <Check size={18} strokeWidth={3} />}</span><span className="text-[17px] font-bold">{n}</span>
          </button>); })}</div>
        <Btn><QrCode size={20} />{t("Scan QR at entrance", "Scanner le QR à l'entrée", "امسح QR عند المدخل")}</Btn>
      </div>
    </Phone>
  );
}

export function Report() {
  const t = useT();
  const bars: [Theme, number][] = [["waste", 92], ["water", 64], ["energy", 40], ["mobility", 55], ["food", 30]];
  return (
    <Phone label="Anonymous report" bg="bg-coach" nav="c" navActive={3}>
      <div className="flex flex-col gap-3 px-6 pt-2">
        <div className="relative overflow-hidden rounded-[32px] bg-waste p-5 outline-ink shadow-hard">
          <p className="font-display text-[34px] font-extrabold leading-none">1,000 / 1,000</p><p className="font-display text-[20px] font-extrabold">{t("Goal reached", "Objectif atteint", "تم بلوغ الهدف")}</p>
          <Bar value={1} max={1} color="bg-ink" className="mt-3 max-w-[60%]" />
          <span className="absolute -bottom-6 end-0"><Mascot shape="bottle" fill="white" size={120} arms="up" mood="joy" /></span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4"><Users size={20} /><p className="font-display text-[28px] font-extrabold">57</p><p className="text-[14px] font-bold">{t("active participants", "participants actifs", "مشارك نشط")}</p></Card>
          <Card className="p-4"><TrendingUp size={20} /><p className="font-display text-[28px] font-extrabold">+18%</p><p className="text-[14px] font-bold">{t("vs previous period", "vs période précédente", "مقارنة بالفترة السابقة")}</p></Card>
        </div>
        <Card className="p-4">
          <p className="mb-3 text-[16px] font-bold">{t("By theme", "Par thème", "حسب الموضوع")}</p>
          <div className="flex h-[120px] items-end justify-between gap-3">{bars.map(([k, v]) => <div key={k} className="flex flex-1 flex-col items-center gap-1"><div className={cn("w-full rounded-t-[12px] outline-ink", THEMES[k].bg)} style={{ height: v }} /><Mascot shape={THEMES[k].shape} fill={THEMES[k].fill} size={24} arms="none" /></div>)}</div>
        </Card>
        <p className="flex items-center gap-2 text-[15px] font-bold"><ShieldCheck size={18} />{t("Anonymous data. Groups under 5 hidden", "Données anonymes. Groupes de moins de 5 masqués", "بيانات مجهولة. المجموعات الأقل من 5 مخفية")}</p>
        <Btn>{t("See final report", "Voir le rapport final", "شاهد التقرير النهائي")}</Btn>
      </div>
    </Phone>
  );
}

export function FinalReport() {
  const t = useT(); const [pos, setPos] = useState([50]); const [exp, setExp] = useState<"idle" | "loading" | "done">("idle");
  return (
    <Phone label="Final report" bg="bg-coach">
      <div className="flex h-full flex-col gap-4 px-6 pb-8 pt-2">
        <Title>{t("Final report", "Rapport final", "التقرير النهائي")}</Title>
        <div className="relative h-[380px] overflow-hidden rounded-[32px] outline-ink shadow-hard" dir="ltr">
          <div className="absolute inset-0 grid place-items-center bg-waste"><Mascot shape="bottle" fill="white" size={170} arms="up" mood="joy" /><Star className="start-6 top-6" /></div>
          <div className="absolute inset-y-0 start-0 grid place-items-center overflow-hidden bg-locked" style={{ width: `${pos[0]}%` }}><div className="w-[342px]"><Mascot shape="bottle" fill="var(--muted)" size={170} arms="down" mood="calm" className="mx-auto" /></div></div>
          <div className="absolute inset-y-0 w-1 bg-ink" style={{ left: `${pos[0]}%` }} />
          <span className="absolute start-3 top-3 rounded-full bg-white px-3 py-1 text-[14px] font-bold outline-ink">{t("Before", "Avant", "قبل")}</span>
          <span className="absolute end-3 top-3 rounded-full bg-white px-3 py-1 text-[14px] font-bold outline-ink">{t("After", "Après", "بعد")}</span>
        </div>
        <Slider.Root value={pos} onValueChange={setPos} min={0} max={100} className="relative flex h-12 items-center"><Slider.Track className="relative h-4 grow rounded-full bg-white outline-ink"><Slider.Range className="absolute h-full rounded-full bg-ink" /></Slider.Track><Slider.Thumb aria-label="compare" className="block size-9 rounded-full bg-ink outline-ink" /></Slider.Root>
        <div className="mt-auto flex flex-col gap-3">
          <Btn variant="white"><Maximize size={18} />{t("Project (fullscreen)", "Projeter (plein écran)", "عرض (ملء الشاشة)")}</Btn>
          <Btn onClick={() => { setExp("loading"); setTimeout(() => setExp("done"), 1500); }}>
            {exp === "loading" ? <><Loader2 className="animate-spin" size={18} />{t("Exporting…", "Export…", "جارٍ التصدير…")}</> : exp === "done" ? <>{t("Exported", "Exporté", "تم التصدير")} <Check size={18} strokeWidth={3} /></> : <><FileDown size={18} />{t("Export PDF", "Exporter PDF", "تصدير PDF")}</>}
          </Btn>
        </div>
      </div>
    </Phone>
  );
}

export function Mission() {
  const t = useT();
  return (
    <Phone label="Geolocated mission" bg="bg-coach" nav="c" navActive={1}>
      <div className="flex flex-col gap-4 px-6 pt-2">
        <Title>{t("Geolocated mission", "Mission géolocalisée", "مهمة محدّدة الموقع")}</Title>
        <div className="relative h-[400px] overflow-hidden rounded-[32px] bg-cream outline-ink shadow-hard" dir="ltr">
          <Blob className="start-4 top-4" size={160} />
          <svg className="absolute inset-0 size-full" aria-hidden><path d="M0 200 C 120 160, 220 260, 400 200" stroke="var(--mobility)" strokeWidth="18" fill="none" /><rect x="40" y="40" width="120" height="90" rx="20" fill="var(--locked)" stroke="var(--ink)" strokeWidth="2" /><rect x="210" y="260" width="120" height="90" rx="20" fill="var(--locked)" stroke="var(--ink)" strokeWidth="2" /></svg>
          {([["water", "62%", "18%"], ["waste", "28%", "52%"], ["food", "70%", "70%"]] as const).map(([k, x, y], i) => (
            <div key={k} className={cn("absolute grid size-14 place-items-center rounded-full outline-ink", THEMES[k].bg, i === 1 && "scale-125 shadow-hard-sm")} style={{ left: x, top: y }}><MapPin /></div>
          ))}
        </div>
        <Card className="relative overflow-hidden p-5">
          <p className="font-display text-[20px] font-extrabold">{t("Cafeteria sorting", "Tri à la cafétéria", "الفرز في المطعم")}</p>
          <p className="text-[16px]">{t("Thu 3 Dec · 12:00", "Jeu 3 déc · 12:00", "الخميس 3 ديسمبر · 12:00")}</p>
          <p className="text-[16px] font-bold">12 {t("seats", "places", "مقعدًا")}</p>
          <span className="absolute -bottom-4 end-0"><Mascot shape="bottle" fill="var(--waste)" size={90} arms="none" /></span>
        </Card>
      </div>
    </Phone>
  );
}
