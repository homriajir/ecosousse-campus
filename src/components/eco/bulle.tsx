import { createContext, useContext, useState, type ReactNode } from "react";
import { X, Send, WifiOff, Repeat, CalendarPlus, Pause, Bell, Check, Info, CalendarDays, ArrowLeft, Sparkles, Trash2 } from "lucide-react";
import { Mascot, Toggle, Btn, Phone, Title, THEMES, Star, Blob, Linkish } from "./ui";
import { useT } from "./i18n";
import { cn } from "@/lib/utils";

/** Bulle on/off switch shared by every frame (Settings toggles it). */
export const BulleCtx = createContext<{ on: boolean; setOn: (v: boolean) => void }>({ on: true, setOn: () => {} });
export const useBulle = () => useContext(BulleCtx);

export type BulleCtxKind = "home" | "contract" | "workshop" | "challenge";
export type BulleView = "chat" | "thinking" | "answer" | "why" | "unavailable" | "offline";
type Action = "replace" | "signup" | "pause" | "remind";

export function BulleAvatar({ size = 56 }: { size?: number }) {
  return <span className="grid shrink-0 place-items-center rounded-full bg-ai outline-ink" style={{ width: size, height: size }}><Mascot shape="bubble" fill="white" size={size * 0.62} arms="none" /></span>;
}

/** Floating Bulle button + its chat sheet. `nav` lifts it above the bottom nav. */
export function BulleFab({ ctx, nav }: { ctx: BulleCtxKind; nav?: boolean }) {
  const { on } = useBulle(); const t = useT(); const [open, setOpen] = useState(false);
  if (!on) return null;
  return (
    <>
      {!open && (
        <button onClick={() => setOpen(true)} aria-label={t("Ask Bulle", "Demander à Bulle", "اسأل بُلّة")}
          className={cn("absolute end-5 z-30 grid size-16 place-items-center rounded-full bg-ai outline-ink shadow-hard transition-transform active:translate-y-1.5 active:shadow-none", nav ? "bottom-[112px]" : "bottom-6")}>
          <Mascot shape="bubble" fill="white" size={40} arms="none" />
        </button>
      )}
      {open && <BulleSheet ctx={ctx} onClose={() => setOpen(false)} />}
    </>
  );
}

function useCopy(ctx: BulleCtxKind) {
  const t = useT();
  const chips: Record<BulleCtxKind, string[]> = {
    home: [t("Tip for today?", "Un conseil du jour ?", "نصيحة اليوم؟"), t("My week so far?", "Ma semaine ?", "أسبوعي حتى الآن؟"), t("What's next?", "Et ensuite ?", "ما التالي؟")],
    contract: [t("Why this gesture?", "Pourquoi ce geste ?", "لماذا هذا الفعل؟"), t("Replace a gesture", "Changer un geste", "استبدل فعلًا"), t("Make it lighter", "Plus léger", "اجعله أخف")],
    workshop: [t("Seats left?", "Places restantes ?", "كم مقعدًا متبقيًا؟"), t("Add to calendar", "Ajouter à l'agenda", "أضف إلى التقويم"), t("Where is it?", "C'est où ?", "أين يقع؟")],
    challenge: [t("How is my part counted?", "Comment ma part est comptée ?", "كيف تُحتسب مساهمتي؟"), t("How far are we?", "On en est où ?", "إلى أين وصلنا؟"), t("Best gesture today?", "Meilleur geste du jour ?", "أفضل فعل اليوم؟")],
  };
  const reply: Record<BulleCtxKind, string> = {
    home: t("A short shower today is easy: +10 pts and 20 L saved.", "Une douche courte aujourd'hui : +10 pts et 20 L économisés.", "استحمام قصير اليوم سهل: +10 نقاط و20 لترًا موفّرة."),
    contract: t("You walk to campus, so the walking gesture fits your week. Want a lighter one?", "Tu viens à pied, donc ce geste colle à ta semaine. Un plus léger ?", "أنت تمشي إلى الحرم، لذا يناسب هذا الفعل أسبوعك. هل تريد فعلًا أخف؟"),
    workshop: t("12 seats are left for Thursday 12:00 at the ISSAT cafeteria.", "Il reste 12 places jeudi 12:00 à la cafétéria ISSAT.", "بقي 12 مقعدًا يوم الخميس 12:00 في مطعم ISSAT."),
    challenge: t("Each refill you log adds 1 bottle to the campus total. Only the group total is shown.", "Chaque recharge ajoute 1 bouteille au total du campus. Seul le total du groupe s'affiche.", "كل تعبئة تسجّلها تضيف قارورة إلى مجموع الحرم. يظهر مجموع المجموعة فقط."),
  };
  const actions: Record<BulleCtxKind, Action[]> = { home: ["remind"], contract: ["replace", "pause"], workshop: ["signup", "remind"], challenge: ["signup", "remind"] };
  const actionLabel: Record<Action, string> = {
    replace: t("Replace gesture", "Changer le geste", "استبدل الفعل"), signup: t("Sign up", "S'inscrire", "سجّل"),
    pause: t("Pause contract", "Mettre en pause", "أوقف العقد مؤقتًا"), remind: t("Remind me tomorrow", "Me le rappeler demain", "ذكّرني غدًا"),
  };
  return { chips: chips[ctx], reply: reply[ctx], actions: actions[ctx], actionLabel };
}

const ICON: Record<Action, typeof Repeat> = { replace: Repeat, signup: CalendarPlus, pause: Pause, remind: Bell };

/** The Bulle bottom sheet. `view` forces a state for the gallery. */
export function BulleSheet({ ctx, onClose, view: v0 = "chat", inline }: { ctx: BulleCtxKind; onClose?: () => void; view?: BulleView; inline?: boolean }) {
  const t = useT(); const c = useCopy(ctx);
  const [view, setView] = useState<BulleView>(v0);
  const [q, setQ] = useState("");
  const [asked, setAsked] = useState(v0 === "answer" || v0 === "thinking" || v0 === "why" ? c.chips[0] ?? "" : "");
  const [done, setDone] = useState<Action | null>(null);
  const ask = (text: string) => {
    if (!text.trim()) return;
    setAsked(text); setQ(""); setDone(null);
    if (v0 === "offline" || v0 === "unavailable") { setView(v0); return; }
    setView("thinking"); setTimeout(() => setView("answer"), 1400);
  };
  return (
    <div className={cn("absolute inset-0 z-40 flex flex-col justify-end bg-ink/55", inline && "bg-ink/40")}>
      <div className="relative max-h-[92%] overflow-y-auto rounded-t-[32px] border-x-2 border-t-2 border-ink bg-background px-6 pb-8 pt-4 text-foreground animate-pop">
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-foreground/30" />
        <div className="flex items-center gap-3">
          {view === "why" ? (
            <button onClick={() => setView("answer")} aria-label={t("Back", "Retour", "رجوع")} className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-ink outline-ink"><ArrowLeft className="rtl:rotate-180" /></button>
          ) : <BulleAvatar />}
          <div className="min-w-0 flex-1">
            <p className="font-display text-[22px] font-extrabold leading-tight">{view === "why" ? t("Why this answer?", "Pourquoi cette réponse ?", "لماذا هذه الإجابة؟") : "Bulle"}</p>
            {view !== "why" && <p className="text-[14px] font-bold opacity-70">{t("AI assistant", "Assistante IA", "مساعد ذكي")}</p>}
          </div>
          <button onClick={onClose} aria-label={t("Close", "Fermer", "إغلاق")} className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-ink outline-ink"><X /></button>
        </div>

        {view === "why" ? <WhyRows /> : (
          <div className="mt-4 flex flex-col gap-3">
            <Bubble ai>{t("Hi, I'm Bulle, an AI.", "Salut, je suis Bulle, une IA.", "مرحبًا، أنا بُلّة، ذكاء اصطناعي.")}</Bubble>
            {asked && <Bubble>{asked}</Bubble>}

            {view === "chat" && (
              <div className="flex flex-wrap gap-2">
                {c.chips.map((s) => <button key={s} onClick={() => ask(s)} className="min-h-12 rounded-full bg-white px-4 py-2 text-start text-[15px] font-bold text-ink outline-ink">{s}</button>)}
              </div>
            )}

            {view === "thinking" && (
              <div role="status" aria-label={t("Bulle is thinking", "Bulle réfléchit", "بُلّة تفكّر")} className="flex max-w-[85%] flex-col gap-2 rounded-[24px] rounded-ss-md bg-white p-4 outline-ink">
                <span className="h-4 w-full rounded-full skeleton-ai" /><span className="h-4 w-4/5 rounded-full skeleton-ai" /><span className="h-4 w-1/2 rounded-full skeleton-ai" />
              </div>
            )}

            {view === "answer" && (
              <>
                <Bubble ai>{c.reply}</Bubble>
                <div className="flex flex-wrap gap-2">
                  {c.actions.map((a) => { const I = ICON[a]; const on = done === a; return (
                    <button key={a} onClick={() => setDone(a)} className={cn("inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-[15px] font-bold outline-ink shadow-hard-sm", on ? "bg-ai text-ink" : "bg-ink text-cream dark:bg-cream dark:text-ink")}>
                      {on ? <Check size={18} strokeWidth={3} /> : <I size={18} />}{c.actionLabel[a]}
                    </button>); })}
                </div>
                <Linkish onClick={() => setView("why")} className="self-start"><span className="inline-flex items-center gap-1.5"><Info size={16} />{t("Why this answer?", "Pourquoi cette réponse ?", "لماذا هذه الإجابة؟")}</span></Linkish>
              </>
            )}

            {view === "unavailable" && (
              <div className="flex items-center gap-3 rounded-[24px] bg-white p-4 text-ink outline-ink">
                <Mascot shape="bubble" fill="var(--ai)" size={56} arms="none" mood="calm" />
                <div className="min-w-0 flex-1"><p className="font-display text-[20px] font-extrabold">{t("Back soon", "Bientôt de retour", "سأعود قريبًا")}</p><p className="text-[14px]">{t("You can still do it yourself.", "Tu peux le faire toi-même.", "يمكنك فعلها بنفسك.")}</p></div>
              </div>
            )}
            {view === "offline" && (
              <div className="flex items-center gap-3 rounded-[24px] bg-energy p-4 text-ink outline-ink">
                <WifiOff className="shrink-0" />
                <p className="min-w-0 flex-1 text-[15px] font-bold">{t("Offline: Bulle will answer once you're back online.", "Hors ligne : Bulle répondra dès ton retour.", "غير متصل: ستجيب بُلّة عند عودتك.")}</p>
              </div>
            )}
            {(view === "unavailable" || view === "offline") && <ManualBtn ctx={ctx} />}

            <form onSubmit={(e) => { e.preventDefault(); ask(q); }} className="mt-1 flex items-center gap-2">
              <input value={q} onChange={(e) => setQ(e.target.value)} disabled={view === "offline"}
                placeholder={t("Ask Bulle…", "Demande à Bulle…", "اسأل بُلّة…")} aria-label={t("Message", "Message", "رسالة")}
                className="h-14 min-w-0 flex-1 rounded-full bg-white px-5 text-[16px] text-ink outline-ink placeholder:text-ink/50 disabled:bg-locked" />
              <button type="submit" disabled={view === "offline" || view === "thinking"} aria-label={t("Send", "Envoyer", "إرسال")}
                className="grid size-14 shrink-0 place-items-center rounded-full bg-ai text-ink outline-ink shadow-hard-sm disabled:bg-locked disabled:shadow-none"><Send size={22} className="rtl:-scale-x-100" /></button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

function Bubble({ ai, children }: { ai?: boolean; children: ReactNode }) {
  return <p className={cn("max-w-[85%] rounded-[24px] px-4 py-3 text-[16px] font-medium text-ink outline-ink", ai ? "self-start rounded-ss-md bg-ai" : "self-end rounded-se-md bg-white")}>{children}</p>;
}

function ManualBtn({ ctx }: { ctx: BulleCtxKind }) {
  const t = useT();
  const l: Record<BulleCtxKind, string> = {
    home: t("Browse gestures myself", "Voir les gestes moi-même", "تصفّح الأفعال بنفسي"),
    contract: t("Edit my contract myself", "Modifier mon contrat", "عدّل عقدي بنفسي"),
    workshop: t("See workshop details", "Voir l'atelier", "تفاصيل الورشة"),
    challenge: t("Read challenge rules", "Lire les règles", "اقرأ قواعد التحدي"),
  };
  return <Btn variant="white" small>{l[ctx]}</Btn>;
}

function WhyRows() {
  const t = useT();
  const rows = [
    { l: t("My contract gestures", "Gestes de mon contrat", "أفعال عقدي"), s: t("Bottle, walk, short shower", "Gourde, marche, douche courte", "قارورة، مشي، استحمام قصير") },
    { l: t("My onboarding answers", "Mes réponses de départ", "إجاباتي الأولى"), s: t("How I get to campus", "Comment je viens au campus", "كيف أصل إلى الحرم") },
    { l: t("Campus totals", "Totaux du campus", "مجاميع الحرم"), s: t("Group numbers only", "Chiffres du groupe seulement", "أرقام المجموعة فقط") },
  ];
  const [on, setOn] = useState([true, true, true]);
  return (
    <div className="mt-4 flex flex-col gap-2">
      <p className="text-[15px] font-medium">{t("Data Bulle used for this answer:", "Données utilisées par Bulle :", "البيانات التي استخدمتها بُلّة:")}</p>
      {rows.map((r, i) => (
        <div key={r.l} className="flex min-h-16 items-center gap-3 rounded-[24px] bg-white px-4 py-2 text-ink outline-ink">
          <div className="min-w-0 flex-1"><p className="text-[16px] font-bold">{r.l}</p><p className="text-[14px] text-ink/60">{r.s}</p></div>
          <Toggle on={on[i] ?? false} label={r.l} onChange={(v) => setOn(on.map((x, j) => (j === i ? v : x)))} />
        </div>
      ))}
      <p className="mt-1 text-[14px] font-bold opacity-70">{t("Bulle never sees other students' data.", "Bulle ne voit jamais les données des autres étudiants.", "لا ترى بُلّة بيانات الطلاب الآخرين أبدًا.")}</p>
    </div>
  );
}

/** Gallery frame: a plain screen backdrop with the Bulle sheet open in a given state. */
export function BulleScreen({ ctx, view, label, dark }: { ctx: BulleCtxKind; view: BulleView; label: string; dark?: boolean }) {
  const t = useT();
  const bg = ctx === "workshop" ? "bg-waste" : ctx === "challenge" ? "bg-waste" : "bg-background";
  return (
    <Phone label={label} bg={bg} dark={dark}>
      <div className="px-6 pt-2"><Title>{ctx === "contract" ? t("My weekly contract", "Mon contrat de la semaine", "عقدي الأسبوعي") : ctx === "workshop" ? t("Cafeteria sorting", "Tri à la cafétéria", "الفرز في المطعم") : ctx === "challenge" ? t("Zero-plastic campus", "Campus zéro plastique", "حرم بلا بلاستيك") : t("Hi Yassine", "Salut Yassine", "مرحبًا ياسين")}</Title></div>
      <BulleSheet key={view} ctx={ctx} view={view} inline />
    </Phone>
  );
}

/** Workshop detail screen (participant). */
export function WorkshopDetail() {
  const t = useT(); const [signed, setSigned] = useState(false);
  return (
    <Phone label="Workshop detail" bg={THEMES.waste.bg}>
      <Star className="end-6 top-28" size={100} /><Blob className="start-0 top-48" />
      <div className="flex flex-col gap-4 px-6 pt-2">
        <button aria-label="back" className="grid size-12 place-items-center rounded-full bg-white outline-ink"><ArrowLeft className="rtl:rotate-180" /></button>
        <Title>{t("Cafeteria sorting", "Tri à la cafétéria", "الفرز في المطعم")}</Title>
        <div className="grid place-items-center"><Mascot shape="bottle" fill="white" size={170} arms="wave" /></div>
        <div className="rounded-[32px] bg-white p-5 text-ink outline-ink shadow-hard">
          <p className="flex items-center gap-2 text-[17px] font-bold"><CalendarDays size={20} />{t("Thu 12:00 · ISSAT cafeteria", "Jeu 12:00 · Cafétéria ISSAT", "الخميس 12:00 · مطعم ISSAT")}</p>
          <p className="mt-2 text-[16px]">{t("12 seats left · 18/30", "12 places restantes · 18/30", "12 مقعدًا متبقيًا · 18/30")}</p>
          <p className="mt-2 text-[16px]">{t("Learn to sort in 30 minutes, with snacks.", "Apprends à trier en 30 minutes, avec goûter.", "تعلّم الفرز في 30 دقيقة، مع وجبة خفيفة.")}</p>
        </div>
        <Btn onClick={() => setSigned(true)} variant={signed ? "white" : "black"}>{signed ? <>{t("Signed up", "Inscrit", "مسجّل")} <Check size={20} strokeWidth={3} /></> : t("Sign up", "S'inscrire", "سجّل")}</Btn>
      </div>
      <BulleFab ctx="workshop" />
    </Phone>
  );
}

/** Settings rows for Bulle: on/off + clear history. */
export function BulleSettings() {
  const t = useT(); const { on, setOn } = useBulle(); const [cleared, setCleared] = useState(false);
  return (
    <>
      <div className="flex min-h-14 items-center gap-3 rounded-[20px] bg-white px-4 text-ink outline-ink"><BulleAvatar size={36} /><span className="min-w-0 flex-1 text-[16px] font-bold">{t("Bulle assistant", "Assistante Bulle", "المساعد بُلّة")}</span><Toggle on={on} onChange={setOn} label="Bulle" /></div>
      <Btn variant="white" small onClick={() => setCleared(true)}>{cleared ? <><Check size={18} strokeWidth={3} />{t("Chat history cleared", "Historique effacé", "تم مسح السجل")}</> : <><Trash2 size={18} />{t("Clear chat history", "Effacer l'historique", "امسح سجل المحادثة")}</>}</Btn>
    </>
  );
}

/** Coach "Help me write": fills a description draft from the challenge setup (group-level only). */
export function HelpMeWrite({ kind }: { kind: "challenge" | "action" }) {
  const t = useT(); const [text, setText] = useState(""); const [busy, setBusy] = useState(false);
  const draft = kind === "challenge"
    ? t("For 3 weeks, let's refill bottles together and reach 1,000 as a campus. Every refill counts!", "Pendant 3 semaines, remplissons nos gourdes ensemble pour atteindre 1 000 sur le campus. Chaque recharge compte !", "لمدة 3 أسابيع، لنعبّئ قواريرنا معًا ونصل إلى 1000 في الحرم. كل تعبئة مهمة!")
    : t("Join us Thursday at noon in the cafeteria: 30 minutes to learn sorting, with snacks.", "Rejoins-nous jeudi midi à la cafétéria : 30 minutes pour apprendre le tri, avec goûter.", "انضم إلينا الخميس ظهرًا في المطعم: 30 دقيقة لتعلّم الفرز، مع وجبة خفيفة.");
  return (
    <div className="flex flex-col gap-2 rounded-[24px] bg-white p-3 text-ink outline-ink">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[15px] font-bold">{t("Description", "Description", "الوصف")}</span>
        <button onClick={() => { setBusy(true); setTimeout(() => { setText(draft); setBusy(false); }, 1100); }} disabled={busy}
          className="inline-flex min-h-12 items-center gap-1.5 rounded-full bg-ai px-4 text-[15px] font-bold outline-ink shadow-hard-sm active:translate-y-1 active:shadow-none">
          <Sparkles size={18} />{t("Help me write", "Aide-moi à écrire", "ساعدني في الكتابة")}
        </button>
      </div>
      {busy ? <div className="flex flex-col gap-2 py-1"><span className="h-4 w-full rounded-full skeleton-ai" /><span className="h-4 w-2/3 rounded-full skeleton-ai" /></div>
        : <textarea value={text} onChange={(e) => setText(e.target.value)} rows={2} aria-label={t("Description", "Description", "الوصف")} placeholder={t("A few words for participants…", "Quelques mots pour les participants…", "كلمات قليلة للمشاركين…")} className="w-full resize-none rounded-[16px] bg-muted px-3 py-2 text-[15px] outline-ink" />}
      <p className="text-[12px] font-bold text-ink/60">{t("Bulle uses group totals only, never individual student data.", "Bulle utilise seulement les totaux du groupe, jamais les données d'un étudiant.", "تستخدم بُلّة مجاميع المجموعة فقط، دون بيانات أي طالب.")}</p>
    </div>
  );
}

