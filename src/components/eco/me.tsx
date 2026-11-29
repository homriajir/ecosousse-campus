import { useState } from "react";
import { ChevronRight, Shield, Settings as Cog, CalendarCheck, Trash2, Download, Eye, Repeat, Check } from "lucide-react";
import * as Slider from "@radix-ui/react-slider";
import { Phone, Mascot, Star, Blob, Title, Btn, Chip, Bar, Linkish, Card, Sheet, Toggle, BadgeTile, GestureCard, type Theme } from "./ui";
import { Confetti } from "./participant";
import { useT } from "./i18n";
import { BulleFab, BulleSettings } from "./bulle";
import { cn } from "@/lib/utils";

export function ContractScreen({ signed: s0 = false }: { signed?: boolean | undefined }) {
  const t = useT(); const [lvl, setLvl] = useState(1); const [signed, setSigned] = useState(s0);
  const cards: { th: Theme; l: string }[] = [{ th: "waste", l: t("Bottle", "Gourde", "قارورة") }, { th: "mobility", l: t("Walk", "Marche", "المشي") }, { th: "water", l: t("Short shower", "Douche courte", "استحمام قصير") }];
  return (
    <Phone label={s0 ? "My contract · signed" : "My contract"}>
      {signed && <Confetti />}
      <BulleFab ctx="contract" />
      <div className="flex flex-col gap-4 px-6 pt-2">
        <Title>{t("My weekly contract", "Mon contrat de la semaine", "عقدي الأسبوعي")}</Title>
        <div className="flex gap-2">{[t("Light", "Léger", "خفيف"), t("Medium", "Moyen", "متوسط"), t("Ambitious", "Ambitieux", "طموح")].map((l, i) => <Chip key={l} selected={lvl === i} onClick={() => setLvl(i)}>{l}</Chip>)}</div>
        <div className="flex flex-col">
          {cards.map((c, i) => (
            <GestureCard key={c.th} theme={c.th} title={c.l} done={signed} className={cn("h-[168px]", i > 0 && "-mt-8")}>
              <div className="flex flex-col items-start gap-1">
                <div className="flex gap-2"><span className="inline-flex h-10 items-center gap-1 rounded-full bg-ink px-3 text-[14px] font-bold text-cream"><Check size={16} />{t("Keep", "Garder", "إبقاء")}</span><span className="inline-flex h-10 items-center gap-1 rounded-full bg-white px-3 text-[14px] font-bold outline-ink"><Repeat size={16} />{t("Replace", "Changer", "استبدال")}</span></div>
                <span className="text-[14px] font-bold underline">{t("Why this gesture?", "Pourquoi ce geste ?", "لماذا هذا الفعل؟")}</span>
              </div>
            </GestureCard>
          ))}
        </div>
        {signed ? (
          <div className="flex items-center gap-3 rounded-[32px] bg-ai p-4 outline-ink shadow-hard animate-pop"><Mascot shape="bubble" fill="white" size={70} arms="up" mood="joy" /><p className="font-display text-[22px] font-extrabold">{t("Contract signed!", "Contrat signé !", "تم توقيع العقد!")}</p></div>
        ) : <Btn onClick={() => setSigned(true)}>{t("Sign my contract", "Signer mon contrat", "وقّع عقدي")}</Btn>}
      </div>
    </Phone>
  );
}

export function WeeklyRecap() {
  const t = useT(); const [pause, setPause] = useState(false);
  return (
    <Phone label="Weekly recap" bg="bg-ai">
      <Star className="start-4 top-6" size={110} /><Blob className="end-2 top-32" />
      <div className="flex h-full flex-col items-center px-6 pb-8 pt-2 text-center">
        <Mascot shape="blob" fill="var(--energy)" size={180} arms="up" mood="joy" className="animate-jump" />
        <Title className="mt-2 text-[40px]">{t("Great week!", "Super semaine !", "أسبوع رائع!")}</Title>
        <p className="font-display text-[56px] font-extrabold leading-none">{t("2 of 3", "2 sur 3", "2 من 3")}</p>
        <p className="font-display text-[22px] font-extrabold">{t("gestures", "gestes", "أفعال")}</p>
        <p className="mt-2 text-[16px]">{t("Your contract helped 14 of the 312 bottles", "Ton contrat a aidé 14 des 312 bouteilles", "ساهم عقدك في 14 من أصل 312 قارورة")}</p>
        <div className="mt-5 flex w-full items-center gap-3 rounded-[24px] bg-white/70 p-4 text-start outline-ink">
          <p className="flex-1 text-[16px] font-bold">{t("Pause my contract (exams, illness)", "Mettre en pause (examens, maladie)", "إيقاف العقد مؤقتًا (امتحانات، مرض)")}</p><Toggle on={pause} onChange={setPause} />
        </div>
        <div className="mt-auto flex w-full flex-col items-center gap-1"><Btn>{t("Adjust my contract", "Ajuster mon contrat", "عدّل عقدي")}</Btn><Linkish>{t("History", "Historique", "السجل")}</Linkish></div>
      </div>
    </Phone>
  );
}

export function MeScreen({ dark, label = "Me" }: { dark?: boolean | undefined; label?: string }) {
  const t = useT(); const [sheet, setSheet] = useState(false); const [lb, setLb] = useState(false);
  const badges: { l: string; th: Theme; locked?: boolean | undefined }[] = [
    { l: t("First bottle", "1re gourde", "أول قارورة"), th: "waste" }, { l: t("Walker", "Marcheur", "مشّاء"), th: "mobility" }, { l: t("Water saver", "Économe d'eau", "موفّر الماء"), th: "water" },
    { l: t("Tip taker", "Curieux", "متابع النصائح"), th: "ai" }, { l: t("50% campus milestone", "Palier 50 % campus", "عتبة 50٪"), th: "energy", locked: true }, { l: t("Team ISSAT", "Équipe ISSAT", "فريق ISSAT"), th: "food", locked: true },
  ];
  const rows = [{ i: CalendarCheck, l: t("Weekly recap", "Bilan de la semaine", "الملخّص الأسبوعي") }, { i: Shield, l: t("Privacy", "Confidentialité", "الخصوصية") }, { i: Cog, l: t("Settings", "Paramètres", "الإعدادات") }];
  return (
    <Phone label={label} nav={sheet ? undefined : "p"} navActive={4} dark={dark}>
      <div className="flex flex-col gap-4 px-6 pt-2">
        <div className="flex items-center gap-4">
          <div className="grid size-20 place-items-center rounded-full bg-mobility outline-ink"><Mascot shape="blob" fill="var(--energy)" size={56} arms="none" /></div>
          <div className="flex-1"><p className="font-display text-[28px] font-extrabold">Yassine</p><p className="text-[16px] font-bold">{t("Level 3", "Niveau 3", "المستوى 3")}</p></div>
        </div>
        <div><Bar value={340} max={500} color="bg-energy" /><p className="mt-1 text-[15px] font-medium">{t("160 pts to level 4", "160 pts avant le niveau 4", "160 نقطة للمستوى 4")}</p></div>
        <div className="grid grid-cols-3 gap-3">{badges.map((b, i) => <button key={b.l} onClick={() => setSheet(true)} className="text-start"><BadgeTile label={b.l} theme={b.th} locked={b.locked} selected={i === 0} /></button>)}</div>
        <div className="flex flex-col gap-2">
          {rows.map((r) => <button key={r.l} className="flex min-h-14 items-center gap-3 rounded-[20px] bg-white px-4 text-ink outline-ink"><r.i size={20} /><span className="flex-1 text-start text-[16px] font-bold">{r.l}</span><ChevronRight className="rtl:rotate-180" size={20} /></button>)}
          <div className="flex min-h-14 items-center gap-3 rounded-[20px] bg-white px-4 text-ink outline-ink"><div className="flex-1"><p className="text-[16px] font-bold">{t("Leaderboard", "Classement", "لوحة الترتيب")}</p><p className="text-[13px] text-ink/60">{t("Anonymizable", "Anonymisable", "قابل للإخفاء")}</p></div><Toggle on={lb} onChange={setLb} /></div>
        </div>
      </div>
      {sheet && <BadgeSheetBody onClose={() => setSheet(false)} />}
    </Phone>
  );
}

function BadgeSheetBody({ onClose }: { onClose?: (() => void) | undefined }) {
  const t = useT();
  return (
    <Sheet>
      <div className="flex flex-col items-center text-center">
        <div className="relative grid size-[180px] place-items-center rounded-full bg-waste outline-ink shadow-hard"><Star className="-end-4 -top-4" size={70} /><Mascot shape="bottle" fill="white" size={130} arms="up" mood="joy" /></div>
        <Title className="mt-5 text-[30px]">{t("First bottle", "Première gourde", "أول قارورة")}</Title>
        <p className="mt-2 text-[16px]">{t("Earned by filling your bottle at the fountain 5 times.", "Gagné en remplissant ta gourde 5 fois à la fontaine.", "حصلت عليها بملء قارورتك 5 مرات من النافورة.")}</p>
        <div className="my-4 w-full rounded-[24px] bg-white p-4 text-start outline-ink"><p className="text-[14px] font-bold uppercase">{t("Next goal", "Prochain objectif", "الهدف التالي")}</p><p className="text-[16px] font-bold">{t("Bottle hero · 20 refills", "Héros de la gourde · 20 recharges", "بطل القارورة · 20 تعبئة")}</p><Bar value={5} max={20} className="mt-2" /></div>
        <Btn onClick={onClose}>{t("Nice!", "Génial !", "رائع!")}</Btn>
      </div>
    </Sheet>
  );
}
export function BadgeSheet() {
  return <Phone label="Badge detail sheet"><div className="px-6 pt-4 opacity-50"><Title>Yassine</Title></div><BadgeSheetBody /></Phone>;
}

export function Privacy({ dialog: d0 = false }: { dialog?: boolean | undefined }) {
  const t = useT(); const [dialog, setDialog] = useState(d0); const [nick, setNick] = useState(true); const [coach, setCoach] = useState(false);
  const data = [t("Takeaway drinks", "Boissons à emporter", "المشروبات السفري"), t("How you get around", "Tes déplacements", "طريقة تنقّلك"), t("Where you live", "Ton logement", "مكان سكنك")];
  return (
    <Phone label={d0 ? "Privacy · delete dialog" : "Privacy"}>
      <div className="flex flex-col gap-3 px-6 pt-2">
        <Title>{t("Privacy", "Confidentialité", "الخصوصية")}</Title>
        <button onClick={() => setCoach(!coach)} className="rounded-[28px] bg-water p-4 text-start outline-ink shadow-hard">
          <p className="flex items-center gap-2 font-display text-[20px] font-extrabold"><Eye size={20} />{t("What the coach sees", "Ce que voit le coach", "ما يراه المدرّب")}</p>
          {coach ? <div className="mt-2 grid grid-cols-3 gap-2 text-center">{[["312", t("bottles", "bouteilles", "قارورة")], ["57", t("active", "actifs", "نشط")], ["1.2k", t("gestures", "gestes", "فعل")]].map(([n, l]) => <div key={l} className="rounded-[16px] bg-white py-2 outline-ink"><p className="font-display text-[20px] font-extrabold">{n}</p><p className="text-[13px]">{l}</p></div>)}</div>
            : <p className="text-[15px]">{t("Anonymous totals only, no names. Tap to view.", "Totaux anonymes, aucun nom. Touche pour voir.", "مجاميع مجهولة فقط، بلا أسماء.")}</p>}
        </button>
        <div className="rounded-[28px] bg-ai p-4 outline-ink">
          <p className="mb-2 font-display text-[20px] font-extrabold">{t("What the AI knows about me", "Ce que l'IA sait de moi", "ما يعرفه الذكاء الاصطناعي عني")}</p>
          {data.map((r) => <DataRow key={r} l={r} />)}
        </div>
        <div className="flex min-h-14 items-center rounded-[20px] bg-white px-4 outline-ink"><span className="flex-1 text-[16px] font-bold">{t("Anonymous nickname", "Pseudo anonyme", "اسم مستعار مجهول")}</span><Toggle on={nick} onChange={setNick} /></div>
        <div className="flex justify-between"><Linkish>{t("Sources of calculations", "Sources des calculs", "مصادر الحسابات")}</Linkish><Linkish className="flex items-center gap-1"><Download size={16} />{t("Export my data", "Exporter", "تصدير بياناتي")}</Linkish></div>
        <Btn variant="danger" onClick={() => setDialog(true)}><Trash2 size={18} />{t("Delete my account", "Supprimer mon compte", "احذف حسابي")}</Btn>
      </div>
      {dialog && (
        <div className="absolute inset-0 z-40 grid place-items-center bg-ink/55 px-6">
          <div className="w-full rounded-[32px] bg-background p-6 text-center outline-ink shadow-hard animate-pop">
            <Mascot shape="blob" fill="var(--food)" size={100} arms="down" mood="calm" className="mx-auto" />
            <p className="mt-2 font-display text-[24px] font-extrabold">{t("Delete your account?", "Supprimer ton compte ?", "حذف حسابك؟")}</p>
            <p className="mb-4 text-[16px]">{t("Your data will be erased for good.", "Tes données seront effacées définitivement.", "ستُمحى بياناتك نهائيًا.")}</p>
            <div className="flex flex-col gap-2"><Btn variant="danger">{t("Delete", "Supprimer", "حذف")}</Btn><Btn variant="outline" onClick={() => setDialog(false)}>{t("Keep my account", "Garder mon compte", "أبقِ حسابي")}</Btn></div>
          </div>
        </div>
      )}
    </Phone>
  );
}
function DataRow({ l }: { l: string }) {
  const t = useT(); const [v, setV] = useState(true);
  return <div className="mt-2 flex min-h-14 items-center gap-2 rounded-[18px] bg-white px-3 outline-ink"><span className="flex-1 text-[15px] font-bold">{l}</span><Toggle on={v} onChange={setV} label={l} /><button aria-label={t("Delete", "Supprimer", "حذف")} className="grid size-12 place-items-center rounded-full text-destructive"><Trash2 size={20} /></button></div>;
}

export function SettingsScreen({ onLang }: { onLang?: (l: "en" | "fr" | "ar") => void }) {
  const t = useT(); const [size, setSize] = useState([16]); const [dark, setDark] = useState(false); const [rem, setRem] = useState(true);
  return (
    <Phone label="Settings">
      <div className="flex flex-col gap-3 px-6 pt-2">
        <Title>{t("Settings", "Paramètres", "الإعدادات")}</Title>
        <Card className="p-4"><p className="mb-2 text-[16px] font-bold">{t("Language", "Langue", "اللغة")}</p><div className="flex gap-2">{([["en", "English"], ["fr", "Français"], ["ar", "العربية"]] as const).map(([k, l]) => <Chip key={k} selected={t("en", "fr", "ar") === k} onClick={() => onLang?.(k)}>{l}</Chip>)}</div></Card>
        <Card className="p-4"><div className="mb-3 flex justify-between text-[16px] font-bold"><span>{t("Text size", "Taille du texte", "حجم النص")}</span><span>{size[0]}px</span></div>
          <Slider.Root value={size} onValueChange={setSize} min={14} max={24} step={1} className="relative flex h-12 items-center"><Slider.Track className="relative h-4 grow rounded-full bg-white outline-ink"><Slider.Range className="absolute h-full rounded-full bg-energy" /></Slider.Track><Slider.Thumb aria-label="text size" className="block size-8 rounded-full bg-ink outline-ink" /></Slider.Root>
          <p style={{ fontSize: size[0] }}>{t("Every gesture counts.", "Chaque geste compte.", "كل فعل مهم.")}</p></Card>
        <div className="flex min-h-14 items-center rounded-[20px] bg-white px-4 outline-ink"><span className="flex-1 text-[16px] font-bold">{t("Dark mode", "Mode sombre", "الوضع الداكن")}</span><Toggle on={dark} onChange={setDark} /></div>
        <div className="flex min-h-14 items-center rounded-[20px] bg-white px-4 outline-ink"><span className="flex-1 text-[16px] font-bold">{t("Daily tip time", "Heure du conseil", "وقت النصيحة")}</span><input type="time" defaultValue="08:30" className="h-12 rounded-full bg-muted px-3 font-bold outline-ink" /></div>
        <div className="flex min-h-14 items-center rounded-[20px] bg-white px-4 outline-ink"><span className="flex-1 text-[16px] font-bold">{t("Reminders", "Rappels", "التذكيرات")}</span><Toggle on={rem} onChange={setRem} /></div>
        <BulleSettings />
        <Btn className="mt-2">{t("Demo mode: switch to coach", "Mode démo : passer coach", "وضع العرض: التحويل للمدرّب")}</Btn>
      </div>
    </Phone>
  );
}
