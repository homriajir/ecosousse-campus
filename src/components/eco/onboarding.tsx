import { useState } from "react";
import { Check, Scale } from "lucide-react";
import { Phone, Mascot, Star, Blob, Title, Btn, Linkish, SelCard, Progress3, Toggle, type Shape } from "./ui";
import { useT } from "./i18n";

export function LanguageScreen() {
  const [sel, setSel] = useState(0);
  const opts = [["English", "Hello"], ["Français", "Bonjour"], ["العربية", "مرحبا"]] as const;
  return (
    <Phone label="1 · Language" bg="bg-energy">
      <Star className="start-6 top-6" size={110} /><Blob className="end-0 top-40" size={160} />
      <div className="flex h-full flex-col px-6 pb-8">
        <div className="flex justify-center pt-6"><Mascot shape="blob" fill="var(--waste)" size={210} arms="wave" mood="joy" /></div>
        <p className="mt-4 text-center font-display text-[40px] font-extrabold leading-none">Welcome</p>
        <p className="text-center font-display text-[36px] font-extrabold" dir="rtl">مرحبا</p>
        <div className="mt-auto flex flex-col gap-3">
          {opts.map(([l, s], i) => (
            <button key={l} onClick={() => setSel(i)} className={`flex h-[84px] items-center justify-between rounded-[32px] bg-white px-6 outline-ink ${sel === i ? "shadow-hard" : ""}`}>
              <span className="text-start"><span className="block font-display text-[24px] font-extrabold">{l}</span><span className="text-[15px] text-ink/60">{s}</span></span>
              <span className={`grid size-9 place-items-center rounded-full outline-ink ${sel === i ? "bg-ink text-cream" : "bg-white"}`}>{sel === i && <Check size={18} strokeWidth={3} />}</span>
            </button>
          ))}
        </div>
      </div>
    </Phone>
  );
}

function Question({ step, bg, label, q, opts, note }: { step: number; bg: string; label: string; q: string; opts: { t: string; s: Shape; f: string }[]; note?: boolean }) {
  const t = useT(); const [sel, setSel] = useState(0);
  return (
    <Phone label={label} bg={bg}>
      <Star className="end-4 top-16" size={90} />
      <div className="flex h-full flex-col px-6 pb-8 pt-2">
        <Progress3 step={step} />
        <p className="mt-3 text-[16px] font-bold">{step} / 3</p>
        <Title className="mt-2">{q}</Title>
        <div className="mt-6 grid grid-cols-2 gap-4">
          {opts.map((o, i) => <SelCard key={o.t} title={o.t} shape={o.s} fill={o.f} selected={sel === i} onClick={() => setSel(i)} className={opts.length === 3 && i === 2 ? "col-span-2" : ""} />)}
        </div>
        {note && (
          <div className="mt-5 flex gap-3 rounded-[24px] bg-ai p-4 outline-ink"><Scale size={24} className="shrink-0" /><p className="text-[16px] font-medium"><b>{t("Fair points:", "Points équitables :", "نقاط عادلة:")}</b> {t("gestures adapt to your life. Harder for you = more points.", "les gestes s'adaptent à ta vie. Plus dur pour toi = plus de points.", "الأفعال تتكيّف مع حياتك. أصعب عليك = نقاط أكثر.")}</p></div>
        )}
        <div className="mt-auto flex flex-col items-center gap-1"><Btn>{t("Continue", "Continuer", "متابعة")}</Btn><Linkish>{t("Skip", "Passer", "تخطّي")}</Linkish></div>
      </div>
    </Phone>
  );
}

export function Q1() {
  const t = useT();
  return <Question step={1} bg="bg-mobility" label="2 · Context 1/3" q={t("How do you get around?", "Comment te déplaces-tu ?", "كيف تتنقّل؟")}
    opts={[{ t: t("Walk", "Marche", "مشيًا"), s: "shoe", f: "white" }, { t: t("Bus", "Bus", "حافلة"), s: "bus", f: "var(--energy)" }, { t: t("Car", "Voiture", "سيارة"), s: "car", f: "var(--water)" }, { t: t("Bike", "Vélo", "درّاجة"), s: "bike", f: "var(--waste)" }]} />;
}
export function Q2() {
  const t = useT();
  return <Question step={2} bg="bg-water" label="3 · Context 2/3" q={t("Where do you live?", "Où habites-tu ?", "أين تسكن؟")}
    opts={[{ t: t("Family", "Famille", "مع العائلة"), s: "house", f: "var(--food)" }, { t: t("Residence", "Résidence", "السكن الجامعي"), s: "house", f: "var(--energy)" }, { t: t("Shared flat", "Colocation", "شقة مشتركة"), s: "house", f: "var(--mobility)" }]} />;
}
export function Q3() {
  const t = useT();
  return <Question step={3} bg="bg-food" label="4 · Context 3/3" note q={t("Which habit to improve?", "Quelle habitude améliorer ?", "أي عادة تريد تحسينها؟")}
    opts={[{ t: t("Water", "Eau", "الماء"), s: "drop", f: "var(--water)" }, { t: t("Plastic", "Plastique", "البلاستيك"), s: "bottle", f: "var(--waste)" }, { t: t("Energy", "Énergie", "الطاقة"), s: "bolt", f: "var(--energy)" }, { t: t("Food", "Alimentation", "الغذاء"), s: "fruit", f: "var(--mobility)" }]} />;
}

export function ConsentScreen() {
  const t = useT();
  const [a, setA] = useState(true); const [b, setB] = useState(true); const [c, setC] = useState(false);
  const rows = [
    [t("Notifications", "Notifications", "الإشعارات"), t("1 gentle reminder a day", "1 rappel doux par jour", "تذكير لطيف واحد يوميًا"), a, setA],
    [t("Personalized tips", "Conseils personnalisés", "نصائح مخصّصة"), t("Based on your answers", "Selon tes réponses", "حسب إجاباتك"), b, setB],
    [t("Leaderboard", "Classement", "لوحة الترتيب"), t("Off by default", "Désactivé par défaut", "معطّل افتراضيًا"), c, setC],
  ] as const;
  return (
    <Phone label="5 · Consent">
      <div className="relative h-[300px] rounded-b-[48px] border-b-2 border-ink bg-ai">
        <Star className="start-8 top-4" size={80} /><Blob className="end-4 top-24" />
        <div className="flex justify-center pt-4"><Mascot shape="bubble" fill="white" size={190} arms="wave" /></div>
      </div>
      <div className="flex flex-col gap-3 px-6 pt-6">
        <Title>{t("You stay in control", "Tu gardes le contrôle", "أنت المتحكّم")}</Title>
        {rows.map(([title, sub, v, set]) => (
          <div key={title} className="flex min-h-16 items-center gap-3 rounded-[24px] bg-white px-4 py-2 outline-ink">
            <div className="flex-1"><p className="text-[17px] font-bold">{title}</p><p className="text-[14px] text-ink/60">{sub}</p></div>
            <Toggle on={v} onChange={set} label={title} />
          </div>
        ))}
        <div className="flex items-center justify-between"><Linkish>{t("See what the coach sees", "Voir ce que voit le coach", "شاهد ما يراه المدرّب")}</Linkish><span className="text-[15px] text-ink/60">{t("Editable anytime", "Modifiable à tout moment", "قابل للتعديل دائمًا")}</span></div>
        <Btn className="mt-2">{t("Start", "Commencer", "ابدأ")}</Btn>
      </div>
    </Phone>
  );
}
