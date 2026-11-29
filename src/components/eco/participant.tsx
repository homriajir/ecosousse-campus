import { useState } from "react";
import { Lightbulb, Pencil, Undo2, ArrowLeft, QrCode, Camera, Nfc, Moon, WifiOff, RefreshCw, Check, Pause, Users, CalendarDays, Bell, Sparkles } from "lucide-react";
import { Phone, Mascot, Star, Blob, Title, Btn, Chip, GestureCard, Bar, Toast, Sheet, Ring, Linkish, Card, Toggle, THEMES, type Theme } from "./ui";
import { useT } from "./i18n";
import { BulleFab } from "./bulle";
import { cn } from "@/lib/utils";

function DayChips({ dark }: { dark?: boolean | undefined }) {
  const t = useT();
  const days = t("Mon,Tue,Wed,Thu,Fri,Sat,Sun", "Lun,Mar,Mer,Jeu,Ven,Sam,Dim", "إث,ثل,أر,خم,جم,سب,أح").split(",");
  return <div className="flex gap-1.5">{days.map((d, i) => <span key={d} className={cn("grid h-12 flex-1 place-items-center rounded-full text-[13px] font-bold outline-ink", i === 3 ? "bg-ink text-cream" : dark ? "bg-card text-cream" : "bg-white", i === 3 && dark && "bg-cream text-ink")}>{d}</span>)}</div>;
}

export type HomeVariant = "base" | "tapped" | "empty" | "offline" | "synced" | "error" | "paused" | "finished" | "fullws";

export function HomeScreen({ variant = "base", label, dark }: { variant?: HomeVariant; label: string; dark?: boolean | undefined }) {
  const t = useT();
  const [done, setDone] = useState<number[]>(variant === "tapped" ? [0] : []);
  const gauge = 312 + done.length;
  const cards: { th: Theme; title: string; sub: string }[] = [
    { th: "waste", title: t("Reusable bottle", "Gourde", "قارورة"), sub: "+10 pts" },
    { th: "mobility", title: t("Walk", "Marche", "المشي"), sub: "+15 pts" },
    { th: "water", title: t("Short shower", "Douche courte", "استحمام قصير"), sub: "+10 pts" },
  ];
  const paused = variant === "paused";
  return (
    <Phone label={label} nav="p" navActive={0} dark={dark}>
      <BulleFab ctx="home" nav />
      <Star className="end-20 top-0" size={80} />
      {variant === "finished" && <Confetti />}
      <div className="flex flex-col gap-3 px-6 pt-1">
        {variant === "offline" && <Banner className="bg-energy"><WifiOff size={20} />{t("Offline: synced later", "Hors ligne : synchro plus tard", "غير متصل: ستتم المزامنة لاحقًا")}</Banner>}
        {variant === "synced" && <Banner className="bg-waste"><Check size={20} strokeWidth={3} />{t("Synced", "Synchronisé", "تمت المزامنة")} ✓</Banner>}
        {variant === "error" && <Banner className="bg-food justify-between"><span className="flex items-center gap-2"><RefreshCw size={20} />{t("Sync didn't work", "Synchro non faite", "لم تتم المزامنة")}</span><button className="h-12 rounded-full bg-ink px-4 text-cream">{t("Retry", "Réessayer", "أعد المحاولة")}</button></Banner>}
        <div className="flex items-center justify-between">
          <Title className="text-[32px]">{t("Hello Yassine", "Bonjour Yassine", "مرحبا ياسين")}</Title>
          <button aria-label="tip" className="relative grid size-14 place-items-center rounded-full bg-ai text-ink outline-ink shadow-hard-sm"><Lightbulb size={24} /><span className="absolute -end-1 -top-1 grid size-6 place-items-center rounded-full bg-ink text-[12px] font-bold text-cream">1</span></button>
        </div>
        <DayChips dark={dark} />
        {!["offline", "synced", "error"].includes(variant) && <div className="flex items-center gap-2"><span className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-3 text-[14px] font-bold text-ink outline-ink"><Moon size={16} />{t("Rest day available", "Jour de repos dispo", "يوم راحة متاح")}</span><span className="text-[13px] opacity-70">{t("no streak loss", "série gardée", "دون فقدان السلسلة")}</span></div>}
        <div className="flex items-center justify-between"><p className="font-display text-[22px] font-extrabold">{t("My contract", "Mon contrat", "عقدي")}</p><Linkish className="flex items-center gap-1"><Pencil size={16} />{t("Edit", "Modifier", "تعديل")}</Linkish></div>
        {variant === "empty" ? (
          <div className="flex flex-col items-center gap-3 rounded-[32px] bg-white p-6 text-center text-ink outline-ink shadow-hard">
            <Mascot shape="bottle" fill="var(--waste)" size={140} arms="wave" mood="joy" />
            <p className="font-display text-[24px] font-extrabold">{t("Ready for your first gesture?", "Prêt pour ton premier geste ?", "مستعد لأول فعل؟")}</p>
            <Btn small>{t("First gesture", "Premier geste", "أول فعل")}</Btn>
          </div>
        ) : (
          <div className={cn("flex flex-col", paused && "opacity-50 grayscale")}>
            {paused && <div className="mb-3 flex items-center gap-2 text-[16px] font-bold"><Pause size={18} />{t("Contract paused · see you soon", "Contrat en pause · à bientôt", "العقد متوقّف · نراك قريبًا")}</div>}
            {cards.map((c, i) => (
              <GestureCard key={c.th} mascotSize={104} theme={c.th} title={c.title} sub={c.sub} done={done.includes(i)} className={cn("h-[108px] p-4 [&_p:first-child]:text-[21px]", i > 0 && "-mt-3", i === 0 && "-rotate-1", i === 2 && "rotate-1", done.includes(i) && i === 0 && "[&_svg]:animate-jump")} onClick={() => !paused && setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]))} />
            ))}
            <p className="mt-2 text-center text-[16px] font-medium opacity-70">{t("Tap when done", "Touche quand c'est fait", "اضغط عند الإنجاز")}</p>
          </div>
        )}
        {variant === "fullws" && <div className="flex items-center gap-3 rounded-[24px] bg-white p-3 text-ink outline-ink"><CalendarDays size={22} /><p className="flex-1 text-[15px] font-bold">{t("Thu workshop is full", "Atelier jeudi complet", "ورشة الخميس ممتلئة")}</p><Btn small full={false} variant="white">{t("Waitlist", "Liste d'attente", "قائمة الانتظار")}</Btn></div>}
        {variant === "finished" ? (
          <div className="flex items-center gap-3 rounded-[28px] bg-waste p-4 text-ink outline-ink shadow-hard"><Mascot shape="bottle" fill="white" size={60} arms="up" mood="joy" /><p className="font-display text-[18px] font-extrabold">{t("Zero-plastic campus done! 1000/1000", "Campus zéro plastique réussi ! 1000/1000", "حرم بلا بلاستيك: أُنجز! 1000/1000")}</p></div>
        ) : (
          <div className="rounded-[28px] bg-ink p-4 text-cream outline-ink">
            <div className="flex justify-between text-[16px] font-bold"><span>{t("Zero-plastic campus", "Campus zéro plastique", "حرم بلا بلاستيك")}</span><span>{gauge}/1000{done.length > 0 && <span className="ms-1 text-waste">+1</span>}</span></div>
            <Bar value={gauge} max={1000} className="mt-2 h-3 border-cream" track="bg-ink" />
          </div>
        )}
      </div>
      {done.length > 0 && <Toast className="absolute inset-x-6 bottom-[116px] z-20">+10 pts <button onClick={() => setDone([])} className="flex min-h-12 items-center gap-1 underline"><Undo2 size={18} />{t("Undo", "Annuler", "تراجع")}</button></Toast>}
    </Phone>
  );
}

function Banner({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("flex min-h-12 items-center gap-2 rounded-[20px] px-4 py-1 text-[15px] font-bold text-ink outline-ink", className)}>{children}</div>;
}
export function Confetti() {
  const cols = ["bg-waste", "bg-water", "bg-energy", "bg-mobility", "bg-food", "bg-ai"];
  return <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">{Array.from({ length: 24 }, (_, i) => <span key={i} className={cn("absolute top-0 size-3 rounded-sm outline-ink animate-fall", cols[i % 6])} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 8) * 0.4}s` }} />)}</div>;
}

export function PlusSheet() {
  const t = useT();
  const items: { th: Theme; l: string; s: "bottle" | "bolt" | "bubble"; icon: React.ReactNode }[] = [
    { th: "waste", l: t("Add a gesture", "Ajouter un geste", "أضف فعلًا"), s: "bottle", icon: <Sparkles size={20} /> },
    { th: "energy", l: t("Scan QR/NFC", "Scanner QR/NFC", "امسح QR/NFC"), s: "bolt", icon: <QrCode size={20} /> },
    { th: "ai", l: t("Sort with camera", "Trier avec la caméra", "فرز بالكاميرا"), s: "bubble", icon: <Camera size={20} /> },
  ];
  return (
    <Phone label="Plus sheet">
      <div className="px-6 pt-4 opacity-60"><Title>{t("Hello Yassine", "Bonjour Yassine", "مرحبا ياسين")}</Title></div>
      <Sheet>
        <Title className="mb-5 text-[30px]">{t("What do you want to do?", "Que veux-tu faire ?", "ماذا تريد أن تفعل؟")}</Title>
        <div className="flex flex-col gap-3">
          {items.map((it) => (
            <button key={it.l} className={cn("relative flex h-[104px] items-center overflow-hidden rounded-[32px] px-5 text-ink outline-ink shadow-hard", THEMES[it.th].bg)}>
              <span className="flex items-center gap-2 font-display text-[22px] font-extrabold">{it.icon}{it.l}</span>
              <span className="absolute -bottom-6 end-0"><Mascot shape={it.s} fill="white" size={110} arms="wave" /></span>
            </button>
          ))}
        </div>
      </Sheet>
    </Phone>
  );
}

export function WhichGesture() {
  const t = useT(); const [cat, setCat] = useState<Theme>("waste");
  const cats: Theme[] = ["water", "waste", "energy", "mobility", "food"];
  const tiles = [
    { l: t("Reusable bottle", "Gourde", "قارورة"), s: "bottle" as const },
    { l: t("Reusable cup", "Tasse réutilisable", "كوب قابل لإعادة الاستعمال"), s: "cup" as const },
    { l: t("Waste sorting", "Tri des déchets", "فرز النفايات"), s: "can" as const },
  ];
  return (
    <Phone label="Which gesture">
      <div className="flex flex-col gap-5 px-6 pt-2">
        <button aria-label="back" className="grid size-12 place-items-center rounded-full bg-white outline-ink"><ArrowLeft className="rtl:rotate-180" /></button>
        <Title>{t("Which gesture?", "Quel geste ?", "أي فعل؟")}</Title>
        <div className="flex items-center justify-between">
          {cats.map((c) => <button key={c} onClick={() => setCat(c)} aria-label={c} className={cn("grid place-items-center rounded-full outline-ink transition-all", THEMES[c].bg, cat === c ? "size-[72px] shadow-hard" : "size-14")}><Mascot shape={THEMES[c].shape} fill="white" size={cat === c ? 44 : 32} arms="none" /></button>)}
        </div>
        {tiles.map((x, i) => (
          <div key={x.l} className={cn("relative flex h-[150px] flex-col justify-between overflow-hidden rounded-[32px] p-5 text-ink outline-ink shadow-hard", THEMES[cat].bg)}>
            <Star className="-top-4 end-28" size={60} />
            <p className="relative max-w-[55%] font-display text-[22px] font-extrabold leading-tight">{x.l}</p>
            <div className="relative flex gap-2"><span className="rounded-full bg-ink px-3 py-1.5 text-[15px] font-bold text-cream">+10</span>{i < 2 && <span className="rounded-full bg-white px-3 py-1.5 text-[15px] font-bold outline-ink">x1.5 {t("for you", "pour toi", "لك")}</span>}</div>
            <span className="absolute -bottom-5 end-0"><Mascot shape={x.s} fill="white" size={130} /></span>
          </div>
        ))}
      </div>
    </Phone>
  );
}

export function Scanner({ tab: initTab = "qr", result = true }: { tab?: "qr" | "photo"; result?: boolean | undefined }) {
  const t = useT(); const [tab, setTab] = useState(initTab);
  return (
    <Phone label={initTab === "qr" ? "Scanner · QR/NFC" : "Scanner · Photo sort"}>
      <div className="flex h-full flex-col gap-5 px-6 pb-8 pt-2">
        <div className="flex rounded-full bg-white p-1 outline-ink">
          {(["qr", "photo"] as const).map((k) => <button key={k} onClick={() => setTab(k)} className={cn("flex h-12 flex-1 items-center justify-center gap-2 rounded-full text-[16px] font-bold", tab === k && "bg-ink text-cream")}>{k === "qr" ? <><Nfc size={18} />QR/NFC</> : <><Camera size={18} />{t("Photo sort", "Tri photo", "فرز بالصورة")}</>}</button>)}
        </div>
        <div className="relative grid h-[330px] place-items-center overflow-hidden rounded-[32px] bg-ink text-cream outline-ink">
          {tab === "qr" ? (<><div className="size-48 rounded-[28px] border-4 border-dashed border-water" /><p className="absolute bottom-5 text-[16px] font-bold">{t("Scan the fountain code", "Scanne le code de la fontaine", "امسح رمز النافورة")}</p></>)
            : (<><Mascot shape="can" fill="var(--locked)" size={150} arms="none" mood="calm" /><button aria-label="shutter" className="absolute bottom-5 size-[72px] rounded-full border-4 border-cream bg-cream/20" /></>)}
        </div>
        {result && (tab === "qr" ? (
          <div className="relative flex items-center overflow-hidden rounded-[32px] bg-water p-5 outline-ink shadow-hard animate-pop"><div className="flex-1"><p className="font-display text-[22px] font-extrabold">{t("Reusable bottle", "Gourde", "قارورة")}</p><p className="font-display text-[30px] font-extrabold">+10 pts</p></div><Mascot shape="drop" fill="white" size={100} arms="up" mood="joy" /></div>
        ) : (
          <div className="flex items-center gap-4 rounded-[32px] bg-energy p-5 outline-ink shadow-hard animate-pop"><Mascot shape="can" fill="white" size={80} arms="none" /><p className="font-display text-[24px] font-extrabold">{t("Can → metal bin", "Canette → bac métal", "علبة ← حاوية المعادن")}</p></div>
        ))}
        <div className="mt-auto flex flex-col items-center gap-1"><Btn>{tab === "qr" ? t("Done", "Terminé", "تم") : t("Got it", "Compris", "فهمت")}</Btn>{tab === "photo" && <Linkish>{t("Not right?", "Pas correct ?", "غير صحيح؟")}</Linkish>}</div>
      </div>
    </Phone>
  );
}

export function Challenges() {
  const t = useT(); const [tab, setTab] = useState(0);
  const list: { th: Theme; l: string; v: number; m: number }[] = [
    { th: "waste", l: t("Zero-plastic campus", "Campus zéro plastique", "حرم بلا بلاستيك"), v: 312, m: 1000 },
    { th: "water", l: t("Less water", "Moins d'eau", "ماء أقل"), v: 540, m: 800 },
    { th: "energy", l: t("Amphi energy", "Énergie amphi", "طاقة المدرّج"), v: 120, m: 500 },
    { th: "mobility", l: t("Active mobility", "Mobilité active", "تنقّل نشيط"), v: 260, m: 600 },
  ];
  return (
    <Phone label="Challenges" nav="p" navActive={1}>
      <div className="flex flex-col gap-4 px-6 pt-2">
        <Title>{t("Challenges", "Défis", "التحديات")}</Title>
        <div className="flex gap-2"><Chip selected={tab === 0} onClick={() => setTab(0)}>{t("Challenges", "Défis", "التحديات")}</Chip><Chip selected={tab === 1} onClick={() => setTab(1)}>{t("Workshops", "Ateliers", "الورشات")}</Chip></div>
        <div className="flex flex-col">
          {list.map((c, i) => (
            <div key={c.th} className={cn("relative h-[120px] overflow-hidden rounded-[32px] p-5 outline-ink shadow-hard", THEMES[c.th].bg, i > 0 && "-mt-6")}>
              <p className="max-w-[58%] font-display text-[20px] font-extrabold leading-tight">{c.l}</p>
              <div className="mt-3 max-w-[58%]"><Bar value={c.v} max={c.m} color="bg-ink" className="h-3" /><p className="mt-1 text-[14px] font-bold">{c.v}/{c.m}</p></div>
              <span className="absolute -bottom-8 end-0"><Mascot shape={THEMES[c.th].shape} fill="white" size={130} /></span>
            </div>
          ))}
        </div>
        <div className="rounded-[32px] bg-ink p-5 text-cream outline-ink">
          <p className="font-display text-[20px] font-extrabold">{t("Inter-department: 2,000 gestures together", "Inter-départements : 2 000 gestes ensemble", "بين الأقسام: 2000 فعل معًا")}</p>
          <div className="my-1 flex">{(["water", "waste", "energy", "mobility"] as Theme[]).map((k) => <Mascot key={k} shape={THEMES[k].shape} fill={THEMES[k].fill} size={52} arms="none" className="-me-3" />)}</div>
          <p className="flex items-center gap-2 text-[15px]"><Users size={18} />{t("Team gauge only, no ranking", "Jauge d'équipe uniquement, sans classement", "مقياس جماعي فقط، دون ترتيب")}</p>
        </div>
      </div>
    </Phone>
  );
}

export function Workshops() {
  const t = useT();
  const ws: { th: Theme; l: string; d: string; s: number; m: number }[] = [
    { th: "waste", l: t("Cafeteria sorting", "Tri à la cafétéria", "الفرز في المطعم"), d: t("Thu 12:00", "Jeu 12:00", "الخميس 12:00"), s: 18, m: 30 },
    { th: "food", l: t("Zero-waste cooking", "Cuisine zéro déchet", "طبخ بلا نفايات"), d: t("Sat 10:00", "Sam 10:00", "السبت 10:00"), s: 20, m: 20 },
    { th: "energy", l: t("Bike repair", "Réparation vélo", "تصليح الدراجات"), d: t("Tue 16:00", "Mar 16:00", "الثلاثاء 16:00"), s: 6, m: 15 },
  ];
  return (
    <Phone label="Workshops" nav="p" navActive={1}>
      <div className="flex flex-col gap-4 px-6 pt-2">
        <Title>{t("Workshops", "Ateliers", "الورشات")}</Title>
        <div className="flex gap-2"><Chip>{t("Challenges", "Défis", "التحديات")}</Chip><Chip selected>{t("Workshops", "Ateliers", "الورشات")}</Chip></div>
        {ws.map((w) => { const full = w.s >= w.m; return (
          <div key={w.l} className={cn("relative overflow-hidden rounded-[32px] p-5 outline-ink shadow-hard", THEMES[w.th].bg)}>
            <p className="max-w-[60%] font-display text-[22px] font-extrabold leading-tight">{w.l}</p>
            <p className="mt-1 flex items-center gap-1.5 text-[16px] font-bold"><CalendarDays size={18} />{w.d}</p>
            <p className="text-[16px]">{full ? t("Full", "Complet", "ممتلئ") : `${w.m - w.s} ${t("seats left", "places restantes", "مقاعد متبقية")}`} · {w.s}/{w.m}</p>
            <Btn small full={false} variant={full ? "white" : "black"} className="mt-3">{full ? t("Waitlist", "Liste d'attente", "قائمة الانتظار") : t("Sign up", "S'inscrire", "سجّل")}</Btn>
            <span className="absolute -bottom-6 end-0"><Mascot shape={THEMES[w.th].shape} fill="white" size={120} /></span>
          </div>); })}
      </div>
    </Phone>
  );
}

export function ChallengeDetail({ signed: s0 = false }: { signed?: boolean | undefined }) {
  const t = useT(); const [signed, setSigned] = useState(s0); const [sheet, setSheet] = useState(s0);
  return (
    <Phone label={s0 ? "Challenge detail · signed up" : "Challenge detail"} bg="bg-waste">
      <Star className="start-4 top-24" size={100} /><Blob className="end-0 top-10" />
      {!sheet && <BulleFab ctx="challenge" />}
      <div className="flex flex-col items-center gap-4 px-6 pt-2">
        <button aria-label="back" className="grid size-12 place-items-center self-start rounded-full bg-white outline-ink"><ArrowLeft className="rtl:rotate-180" /></button>
        <Title className="text-center">{t("Zero-plastic campus", "Campus zéro plastique", "حرم بلا بلاستيك")}</Title>
        <Ring value={312} max={1000} size={230} stroke={20} color="var(--ink)"><div className="flex flex-col items-center"><Mascot shape="bottle" fill="var(--waste)" size={90} arms="up" /><span className="font-display text-[26px] font-extrabold">312/1000</span></div></Ring>
        <p className="font-display text-[22px] font-extrabold">{t("12 days left", "12 jours restants", "12 يومًا متبقية")}</p>
        <p className="text-[16px] font-medium">{t("Your contract helped 14 bottles", "Ton contrat a aidé 14 gourdes", "ساهم عقدك في 14 قارورة")}</p>
        <Card className="w-full"><p className="font-display text-[20px] font-extrabold">{t("Cafeteria sorting", "Tri à la cafétéria", "الفرز في المطعم")}</p><p className="text-[16px]">{t("Thu 12:00 · 12 seats", "Jeu 12:00 · 12 places", "الخميس 12:00 · 12 مقعدًا")}</p></Card>
        <Btn onClick={() => { setSigned(true); setSheet(true); }} variant={signed ? "white" : "black"}>{signed ? <>{t("Signed up", "Inscrit", "مسجّل")} <Check size={20} strokeWidth={3} /></> : t("Sign up", "S'inscrire", "سجّل")}</Btn>
      </div>
      <Sheet open={sheet}>
        <Title className="mb-4 text-[28px]">{t("You're in!", "C'est noté !", "تم تسجيلك!")}</Title>
        <div className="flex flex-col gap-3">
          <SheetRow icon={<Bell size={20} />} l={t("Reminders", "Rappels", "التذكيرات")} on />
          <SheetRow icon={<Users size={20} />} l={t("Leaderboard", "Classement", "لوحة الترتيب")} on={false} />
          <Btn onClick={() => setSheet(false)} className="mt-2">{t("Done", "Terminé", "تم")}</Btn>
        </div>
      </Sheet>
    </Phone>
  );
}
function SheetRow({ icon, l, on }: { icon: React.ReactNode; l: string; on: boolean }) {
  const [v, setV] = useState(on);
  return <div className="flex min-h-16 items-center gap-3 rounded-[24px] bg-white px-4 text-ink outline-ink">{icon}<span className="flex-1 text-[17px] font-bold">{l}</span><Toggle on={v} onChange={setV} label={l} /></div>;
}
