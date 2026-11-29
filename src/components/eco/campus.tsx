import { useState } from "react";
import { Lock, MapPin, Navigation, Megaphone, MoreHorizontal, Clock, Info, PenLine } from "lucide-react";
import { Phone, Mascot, Star, Blob, Title, Btn, Chip, Bar, Linkish, Card, Sheet, Toggle, THEMES, type Theme } from "./ui";
import { useT } from "./i18n";
import { cn } from "@/lib/utils";

function CampusTabs({ active }: { active: number }) {
  const t = useT();
  return <div className="flex gap-2">{[t("Campus", "Campus", "الحرم"), t("Rewards", "Récompenses", "المكافآت"), t("Map", "Carte", "الخريطة")].map((l, i) => <Chip key={l} selected={i === active}>{l}</Chip>)}</div>;
}

export function LivingCampus() {
  const t = useT(); const [zone, setZone] = useState<number | null>(0);
  const zones: { th: Theme; l: string; x: string; y: string; w: string; h: string; locked?: number; n: number }[] = [
    { th: "waste", l: t("Cafeteria", "Cafétéria", "المطعم"), x: "6%", y: "8%", w: "44%", h: "26%", n: 120 },
    { th: "water", l: t("Fountain", "Fontaine", "النافورة"), x: "56%", y: "10%", w: "36%", h: "20%", n: 84 },
    { th: "energy", l: t("Buildings", "Bâtiments", "المباني"), x: "8%", y: "40%", w: "40%", h: "28%", n: 0, locked: 50 },
    { th: "mobility", l: t("Paths", "Allées", "الممرّات"), x: "54%", y: "38%", w: "38%", h: "22%", n: 0, locked: 75 },
    { th: "food", l: t("Garden", "Jardin", "الحديقة"), x: "30%", y: "74%", w: "48%", h: "20%", n: 0, locked: 100 },
  ];
  const z = zone !== null ? zones[zone] : undefined;
  return (
    <Phone label="Living Campus" bg="bg-water" nav="p" navActive={3}>
      <Star className="end-4 top-20" size={80} />
      <div className="flex flex-col gap-3 px-6 pt-2">
        <CampusTabs active={0} />
        <p className="font-display text-[24px] font-extrabold leading-tight">{t("Thanks to you and 56 others, 312 bottles avoided", "Grâce à toi et 56 autres, 312 bouteilles évitées", "بفضلك و56 آخرين، تم تجنّب 312 قارورة")}</p>
        <div className="relative h-[440px] rounded-[32px] bg-cream outline-ink shadow-hard" dir="ltr">
          <svg className="absolute inset-0 size-full" aria-hidden><path d="M20 230 C 120 200, 250 280, 370 220" stroke="var(--mobility)" strokeWidth="16" fill="none" strokeLinecap="round" strokeDasharray="2 22" /></svg>
          {zones.map((zz, i) => (
            <button key={zz.l} onClick={() => setZone(i)} style={{ left: zz.x, top: zz.y, width: zz.w, height: zz.h }}
              className={cn("absolute flex flex-col items-center justify-center rounded-[24px] text-[15px] font-bold outline-ink", zz.locked ? "bg-locked text-ink/50" : cn(THEMES[zz.th].bg, "shadow-[0_0_0_8px_color-mix(in_oklab,white_60%,transparent)]"), zone === i && "shadow-hard")}>
              {zz.locked ? <><Lock size={20} /><span>{zz.locked}%</span></> : <Mascot shape={THEMES[zz.th].shape} fill="white" size={44} arms="none" />}
              <span>{zz.l}</span>
            </button>
          ))}
          {z && !z.locked && <div className="absolute start-1/2 top-[30%] z-10 -translate-x-1/2 rounded-[20px] bg-ink px-4 py-2 text-[15px] font-bold text-cream animate-pop">{t("This zone:", "Cette zone :", "هذه المنطقة:")} {z.n} {t("bottles", "bouteilles", "قارورة")}</div>}
        </div>
        <p className="text-[14px] font-medium">{t("Zones glow with anonymous collective totals only.", "Les zones s'illuminent avec des totaux collectifs anonymes.", "تتوهّج المناطق بمجاميع جماعية مجهولة فقط.")}</p>
      </div>
    </Phone>
  );
}

export function Rewards() {
  const t = useT();
  const items = [{ l: t("Cafeteria coffee", "Café cafétéria", "قهوة المطعم"), p: 300, th: "food" as Theme }, { l: t("Bus ticket", "Ticket de bus", "تذكرة حافلة"), p: 500, th: "mobility" as Theme }];
  return (
    <Phone label="Rewards" nav="p" navActive={3}>
      <div className="flex flex-col gap-4 px-6 pt-2">
        <CampusTabs active={1} />
        <div className="relative rounded-[32px] bg-energy p-6 outline-ink shadow-hard"><Star className="end-6 top-2" size={70} /><p className="text-[16px] font-bold">{t("My points", "Mes points", "نقاطي")}</p><p className="font-display text-[72px] font-extrabold leading-none">240 <span className="text-[28px]">pts</span></p></div>
        {items.map((it) => (
          <div key={it.l} className="relative overflow-hidden rounded-[32px] bg-white p-5 outline-ink shadow-hard">
            <p className="font-display text-[20px] font-extrabold">{it.l} · {it.p} pts</p>
            <Bar value={240} max={it.p} color={THEMES[it.th].bg} className="my-3 max-w-[62%]" />
            <p className="text-[15px] text-ink/60">{it.p - 240} {t("pts to go", "pts restants", "نقطة متبقية")}</p>
            <Btn small full={false} state="disabled" className="mt-3">{t("Use", "Utiliser", "استعمال")}</Btn>
            <span className="absolute -bottom-6 end-0"><Mascot shape={it.th === "food" ? "cup" : "bus"} fill={THEMES[it.th].fill} size={110} /></span>
          </div>
        ))}
        <p className="text-center text-[16px] font-bold">{t("No purchase required", "Aucun achat requis", "لا يلزم أي شراء")}</p>
      </div>
    </Phone>
  );
}

export function MapScreen() {
  const t = useT(); const [pin, setPin] = useState(1);
  const pins: { l: string; c: string; x: string; y: string }[] = [
    { l: t("Plastic", "Plastique", "بلاستيك"), c: "bg-waste", x: "20%", y: "30%" },
    { l: t("Glass", "Verre", "زجاج"), c: "bg-water", x: "58%", y: "22%" },
    { l: t("Batteries", "Piles", "بطاريات"), c: "bg-energy", x: "72%", y: "58%" },
    { l: t("Paper", "Papier", "ورق"), c: "bg-mobility", x: "36%", y: "62%" },
    { l: t("Compost", "Compost", "سماد"), c: "bg-food", x: "14%", y: "78%" },
  ];
  const p = pins[pin];
  return (
    <Phone label="Map" nav="p" navActive={3}>
      <div className="flex flex-col gap-4 px-6 pt-2">
        <CampusTabs active={2} />
        <div className="relative h-[330px] overflow-hidden rounded-[32px] bg-white outline-ink shadow-hard" dir="ltr">
          <svg className="absolute inset-0 size-full" aria-hidden>
            <path d="M260 0 C 300 120, 340 200, 342 340 L 400 340 L 400 0Z" fill="var(--water)" stroke="var(--ink)" strokeWidth="2" />
            <path d="M0 120 L 300 160 M40 0 L 120 340 M0 260 L 320 230 M180 0 L 220 340" stroke="var(--muted)" strokeWidth="14" />
            <text x="290" y="60" className="fill-ink font-display text-[14px] font-bold">Sousse</text>
          </svg>
          {pins.map((pp, i) => <button key={pp.l} onClick={() => setPin(i)} aria-label={pp.l} style={{ left: pp.x, top: pp.y }} className={cn("absolute grid size-12 place-items-center rounded-full outline-ink", pp.c, pin === i && "scale-125 shadow-hard-sm")}><MapPin size={22} /></button>)}
        </div>
        <div className="flex flex-wrap gap-2">{pins.map((pp) => <span key={pp.l} className="flex items-center gap-1.5 text-[14px] font-bold"><span className={cn("size-3.5 rounded-full outline-ink", pp.c)} />{pp.l}</span>)}</div>
        {p && <Card className="animate-pop"><p className="font-display text-[20px] font-extrabold">{p.l} · {t("Bin", "Bac", "حاوية")}</p><p className="mb-3 text-[16px]">Rue Ibn Khaldoun, Sousse 4000</p><Btn small><Navigation size={18} />{t("Directions", "Itinéraire", "الاتجاهات")}</Btn></Card>}
        <Btn variant="white" small><Megaphone size={18} />{t("Report a broken bin or fountain", "Signaler un bac ou une fontaine cassé", "أبلغ عن حاوية أو نافورة معطّلة")}</Btn>
        <p className="-mt-2 text-center text-[14px] text-ink/60">{t("Sent to the municipality", "Envoyé à la municipalité", "يُرسل إلى البلدية")}</p>
      </div>
    </Phone>
  );
}

export function AIAdvice({ menu }: { menu?: "postpone" | "more" }) {
  const t = useT(); const [m, setM] = useState(menu);
  return (
    <Phone label={menu === "postpone" ? "AI advice · Postpone menu" : menu === "more" ? "AI advice · … menu" : "AI advice"} bg="bg-ai">
      <Star className="start-6 top-10" size={110} /><Blob className="end-0 top-56" />
      <div className="flex h-full flex-col px-6 pb-8 pt-2">
        <div className="flex justify-between"><span className="inline-flex h-10 items-center rounded-full bg-white px-4 text-[14px] font-bold outline-ink">{t("1 tip per day", "1 conseil par jour", "نصيحة واحدة يوميًا")}</span>
          <button aria-label="more" onClick={() => setM(m === "more" ? undefined : "more")} className="grid size-12 place-items-center rounded-full bg-white outline-ink"><MoreHorizontal /></button></div>
        <div className="flex justify-center pt-6"><Mascot shape="bubble" fill="white" size={230} arms="wave" mood="joy" /></div>
        <Title className="mt-4 text-center text-[40px]">{t("Try a reusable cup", "Essaie une tasse réutilisable", "جرّب كوبًا قابلًا لإعادة الاستعمال")}</Title>
        <p className="mt-2 text-center text-[16px]">{t("You had 4 takeaway drinks this week.", "4 boissons à emporter cette semaine.", "4 مشروبات سفري هذا الأسبوع.")}</p>
        <div className="mt-auto flex flex-col items-center gap-3">
          <Btn>{t("Accept", "Accepter", "قبول")}</Btn>
          <Btn variant="outline" onClick={() => setM(m === "postpone" ? undefined : "postpone")}><Clock size={18} />{t("Postpone", "Reporter", "تأجيل")}</Btn>
          <Linkish>{t("Why this tip?", "Pourquoi ce conseil ?", "لماذا هذه النصيحة؟")}</Linkish>
        </div>
      </div>
      {m && (
        <div className={cn("absolute z-30 w-[240px] rounded-[24px] bg-white p-2 outline-ink shadow-hard animate-pop", m === "more" ? "end-6 top-16" : "bottom-[150px] start-1/2 -translate-x-1/2 rtl:translate-x-1/2")}>
          {(m === "postpone" ? [t("Tomorrow", "Demain", "غدًا"), t("3 days", "3 jours", "3 أيام"), t("1 week", "1 semaine", "أسبوع")] : [t("Edit", "Modifier", "تعديل"), t("Refuse", "Refuser", "رفض"), t("Never this type of tip", "Plus jamais ce type", "لا أريد هذا النوع أبدًا")]).map((x) => (
            <button key={x} onClick={() => setM(undefined)} className="flex min-h-12 w-full items-center rounded-[16px] px-4 text-start text-[16px] font-bold hover:bg-muted">{x}</button>
          ))}
        </div>
      )}
    </Phone>
  );
}

export function WhySheet() {
  const t = useT();
  const rows = [t("Takeaway drinks logged", "Boissons à emporter", "المشروبات المسجّلة"), t("Habit you chose", "Habitude choisie", "العادة التي اخترتها"), t("Time of day", "Moment de la journée", "وقت اليوم")];
  return (
    <Phone label="Why this tip? sheet" bg="bg-ai">
      <div className="flex justify-center pt-6 opacity-70"><Mascot shape="bubble" fill="white" size={150} /></div>
      <Sheet>
        <Title className="text-[28px]">{t("Why this tip?", "Pourquoi ce conseil ?", "لماذا هذه النصيحة؟")}</Title>
        <div className="mt-4 rounded-[24px] bg-ai p-4 outline-ink"><p className="text-[14px] font-bold uppercase tracking-wide">{t("Reason", "Raison", "السبب")}</p><p className="font-display text-[20px] font-extrabold">{t("4 takeaway drinks this week", "4 boissons à emporter cette semaine", "4 مشروبات سفري هذا الأسبوع")}</p></div>
        <p className="mb-2 mt-4 text-[16px] font-bold">{t("Data used", "Données utilisées", "البيانات المستعملة")}</p>
        <div className="flex flex-col gap-2">{rows.map((r) => <ToggleRow key={r} l={r} />)}</div>
        <div className="mt-4 flex items-center gap-4 rounded-[24px] bg-white p-4 outline-ink">
          <div className="flex-1"><p className="text-[14px] font-bold uppercase">{t("Impact range", "Impact estimé", "مدى الأثر")}</p><p className="text-[16px] font-bold">{t("3 to 5 cups avoided per week", "3 à 5 tasses évitées par semaine", "3 إلى 5 أكواب أسبوعيًا")}</p></div>
          <div className="flex items-end gap-1" aria-label="confidence 2/3">{[16, 24, 32].map((h, i) => <span key={h} className={cn("w-3 rounded-full outline-ink", i < 2 ? "bg-ink" : "bg-white")} style={{ height: h }} />)}</div>
        </div>
        <div className="mt-2 flex justify-between"><Linkish>{t("Sources", "Sources", "المصادر")}</Linkish><Linkish>{t("Report a useless tip", "Signaler un conseil inutile", "أبلغ عن نصيحة غير مفيدة")}</Linkish></div>
      </Sheet>
    </Phone>
  );
}
function ToggleRow({ l }: { l: string }) { const [v, setV] = useState(true); return <div className="flex min-h-14 items-center rounded-[20px] bg-white px-4 outline-ink"><span className="flex-1 text-[16px] font-bold">{l}</span><Toggle on={v} onChange={setV} label={l} /></div>; }

export function AILoading() {
  return (
    <Phone label="AI loading" bg="bg-ai">
      <div className="flex flex-col items-center gap-5 px-6 pt-12">
        <div className="size-[200px] rounded-full skeleton-ai outline-ink" />
        <div className="h-10 w-4/5 rounded-full skeleton-ai" /><div className="h-10 w-3/5 rounded-full skeleton-ai" />
        <div className="h-5 w-2/3 rounded-full skeleton-ai" />
        <div className="mt-24 h-14 w-full rounded-full skeleton-ai outline-ink" /><div className="h-14 w-full rounded-full skeleton-ai outline-ink" />
      </div>
    </Phone>
  );
}
export function AIUnavailable() {
  const t = useT();
  return (
    <Phone label="AI unavailable" bg="bg-ai">
      <div className="flex h-full flex-col items-center px-6 pb-8 pt-12 text-center">
        <Mascot shape="bubble" fill="var(--locked)" size={200} arms="down" mood="calm" />
        <Title className="mt-6">{t("The coach is resting", "Le coach se repose", "المدرّب يرتاح")}</Title>
        <p className="mt-3 text-[16px]">{t("Tips are back soon. You can still log your gestures.", "Les conseils reviennent vite. Tu peux toujours noter tes gestes.", "ستعود النصائح قريبًا. يمكنك تسجيل أفعالك.")}</p>
        <div className="mt-auto flex w-full flex-col gap-3"><Btn><PenLine size={18} />{t("Add a gesture manually", "Ajouter un geste manuellement", "أضف فعلًا يدويًا")}</Btn><Linkish><Info size={16} className="me-1 inline" />{t("Try again later", "Réessayer plus tard", "حاول لاحقًا")}</Linkish></div>
      </div>
    </Phone>
  );
}
