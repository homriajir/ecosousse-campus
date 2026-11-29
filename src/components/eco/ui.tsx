import { useState, type ReactNode } from "react";
import { Check, Home, Trophy, Plus, Map as MapIcon, User, Lock, PenSquare, ClipboardCheck, BarChart3, Wifi, Signal, BatteryFull } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang, useT } from "./i18n";

export type Theme = "water" | "waste" | "energy" | "mobility" | "food" | "ai";
export type Shape = "drop" | "bottle" | "bolt" | "shoe" | "fruit" | "bubble" | "cup" | "can" | "blob" | "bus" | "car" | "bike" | "house";

export const THEMES: Record<Theme, { bg: string; fill: string; shape: Shape }> = {
  water: { bg: "bg-water", fill: "var(--water)", shape: "drop" },
  waste: { bg: "bg-waste", fill: "var(--waste)", shape: "bottle" },
  energy: { bg: "bg-energy", fill: "var(--energy)", shape: "bolt" },
  mobility: { bg: "bg-mobility", fill: "var(--mobility)", shape: "shoe" },
  food: { bg: "bg-food", fill: "var(--food)", shape: "fruit" },
  ai: { bg: "bg-ai", fill: "var(--ai)", shape: "bubble" },
};

const S = { stroke: "var(--ink)", strokeWidth: 2.5, vectorEffect: "non-scaling-stroke" as const, strokeLinejoin: "round" as const };

function Body({ shape, fill }: { shape: Shape; fill: string }) {
  switch (shape) {
    case "drop": return <path d="M100 18C132 68 165 98 165 136a65 65 0 0 1-130 0c0-38 33-68 65-118Z" fill={fill} {...S} />;
    case "bottle": return <g><rect x="82" y="22" width="36" height="34" rx="8" fill="var(--ink)" /><rect x="58" y="52" width="84" height="134" rx="32" fill={fill} {...S} /><rect x="58" y="112" width="84" height="22" fill="white" opacity=".55" /></g>;
    case "bolt": return <path d="M118 12 42 118h52l-16 72 84-110h-52l26-68Z" fill={fill} {...S} />;
    case "shoe": return <g><path d="M26 152V82c0-14 10-24 24-24h34c6 32 30 46 64 52 22 4 32 18 32 36v12H26Z" fill={fill} {...S} /><path d="M26 158h154v14H26z" fill="white" {...S} /></g>;
    case "fruit": return <g><path d="M100 50c8-22 30-30 44-26-6 18-24 30-44 26Z" fill="var(--waste)" {...S} /><circle cx="100" cy="118" r="66" fill={fill} {...S} /></g>;
    case "bubble": return <g><path d="M62 146 48 186l46-36Z" fill={fill} {...S} /><rect x="22" y="30" width="156" height="122" rx="52" fill={fill} {...S} /></g>;
    case "cup": return <g><path d="M48 52h104l-14 132H62Z" fill={fill} {...S} /><rect x="40" y="36" width="120" height="22" rx="10" fill="white" {...S} /></g>;
    case "can": return <g><rect x="56" y="34" width="88" height="150" rx="20" fill={fill} {...S} /><rect x="56" y="70" width="88" height="20" fill="white" opacity=".6" /></g>;
    case "bus": return <g><rect x="28" y="40" width="144" height="120" rx="28" fill={fill} {...S} /><circle cx="62" cy="168" r="14" fill="var(--ink)" /><circle cx="138" cy="168" r="14" fill="var(--ink)" /></g>;
    case "car": return <g><path d="M24 150v-36l24-40h104l24 40v36Z" fill={fill} {...S} /><circle cx="60" cy="156" r="16" fill="var(--ink)" /><circle cx="140" cy="156" r="16" fill="var(--ink)" /></g>;
    case "bike": return <g><circle cx="52" cy="140" r="34" fill="white" {...S} /><circle cx="148" cy="140" r="34" fill="white" {...S} /><rect x="56" y="50" width="88" height="80" rx="34" fill={fill} {...S} /></g>;
    case "house": return <path d="M30 96 100 30l70 66v86H30Z" fill={fill} {...S} />;
    default: return <circle cx="100" cy="110" r="72" fill={fill} {...S} />;
  }
}
const FACE: Partial<Record<Shape, [number, number]>> = { drop: [100, 128], bottle: [100, 92], bolt: [100, 100], shoe: [72, 112], bubble: [100, 88], cup: [100, 104], can: [100, 120], bus: [100, 92], car: [100, 118], bike: [100, 88], house: [100, 122] };

export function Mascot({ shape = "blob", fill = "var(--waste)", size = 160, mood = "happy", arms = "down", className }: {
  shape?: Shape; fill?: string; size?: number; mood?: "happy" | "joy" | "calm"; arms?: "down" | "up" | "wave" | "none"; className?: string;
}) {
  const [fx, fy] = FACE[shape] ?? [100, 116];
  const armY = fy + 12;
  return (
    <svg viewBox="-20 0 240 200" width={size * 1.2} height={size} className={cn("overflow-visible", className)} aria-hidden>
      {arms !== "none" && (
        <g stroke="var(--ink)" strokeWidth="9" strokeLinecap="round" fill="none">
          {arms === "up" ? (<><path d={`M${fx - 52} ${armY} q-28 -20 -26 -58`} /><path d={`M${fx + 52} ${armY} q28 -20 26 -58`} /></>)
            : arms === "wave" ? (<><path d={`M${fx - 52} ${armY} q-26 10 -30 40`} /><path d={`M${fx + 52} ${armY} q28 -20 26 -58`} /></>)
            : (<><path d={`M${fx - 52} ${armY} q-26 10 -30 40`} /><path d={`M${fx + 52} ${armY} q26 10 30 40`} /></>)}
        </g>
      )}
      <Body shape={shape} fill={fill} />
      <g fill="var(--ink)">
        {mood === "joy" ? (
          <g stroke="var(--ink)" strokeWidth="6" strokeLinecap="round" fill="none"><path d={`M${fx - 24} ${fy - 4} q8 -10 16 0`} /><path d={`M${fx + 8} ${fy - 4} q8 -10 16 0`} /></g>
        ) : (<><circle cx={fx - 16} cy={fy - 6} r="7" /><circle cx={fx + 16} cy={fy - 6} r="7" /></>)}
        <circle cx={fx - 28} cy={fy + 8} r="6" fill="var(--food)" opacity=".5" /><circle cx={fx + 28} cy={fy + 8} r="6" fill="var(--food)" opacity=".5" />
        <path d={mood === "calm" ? `M${fx - 10} ${fy + 12} q10 6 20 0` : `M${fx - 14} ${fy + 10} q14 18 28 0Z`} stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" fill={mood === "calm" ? "none" : "var(--ink)"} />
      </g>
    </svg>
  );
}

export function Star({ className, size = 90 }: { className?: string; size?: number }) {
  const pts = Array.from({ length: 16 }, (_, i) => { const r = i % 2 ? 22 : 48; const a = (Math.PI * i) / 8; return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`; }).join(" ");
  return <svg viewBox="0 0 100 100" width={size} height={size} className={cn("pointer-events-none absolute", className)} aria-hidden><polygon points={pts} fill="white" opacity=".6" /></svg>;
}
export function Blob({ className, size = 140 }: { className?: string; size?: number }) {
  return <svg viewBox="0 0 100 100" width={size} height={size} className={cn("pointer-events-none absolute", className)} aria-hidden><path d="M50 6c22 0 42 14 42 38S78 94 52 94 8 80 8 54 28 6 50 6Z" fill="white" opacity=".45" /></svg>;
}

export function Phone({ label, bg = "bg-background", dark, children, nav, navActive = 0, className }: {
  label: string; bg?: string; dark?: boolean | undefined; children: ReactNode; nav?: "p" | "c" | undefined; navActive?: number; className?: string;
}) {
  const lang = useLang();
  return (
    <figure className="flex flex-col gap-3">
      <figcaption className="font-display text-sm font-bold text-ink/70">{label}</figcaption>
      <div dir={lang === "ar" ? "rtl" : "ltr"} className={cn(dark && "dark", "relative h-[844px] w-[390px] shrink-0 overflow-hidden rounded-[52px] outline-ink shadow-hard text-foreground", bg, className)}>
        <div className="flex h-12 items-center justify-between px-8 pt-2 text-[15px] font-bold" dir="ltr"><span>9:41</span><span className="flex gap-1"><Signal size={16} /><Wifi size={16} /><BatteryFull size={18} /></span></div>
        <div className="relative h-[796px] overflow-hidden">{children}</div>
        {nav && <NavBar kind={nav} active={navActive} />}
      </div>
    </figure>
  );
}

export function NavBar({ kind, active }: { kind: "p" | "c"; active: number }) {
  const t = useT();
  const items = kind === "p"
    ? [{ i: Home, l: t("Home", "Accueil", "الرئيسية") }, { i: Trophy, l: t("Challenges", "Défis", "التحديات") }, null, { i: MapIcon, l: t("Campus", "Campus", "الحرم") }, { i: User, l: t("Me", "Moi", "أنا") }]
    : [{ i: Home, l: t("Home", "Accueil", "الرئيسية") }, { i: PenSquare, l: t("Create", "Créer", "إنشاء") }, { i: ClipboardCheck, l: t("Attendance", "Présence", "الحضور") }, { i: BarChart3, l: t("Report", "Rapport", "التقرير") }];
  return (
    <nav className="absolute inset-x-4 bottom-6 z-30 flex h-[72px] items-center justify-around rounded-full bg-white px-2 text-ink outline-ink shadow-hard">
      {items.map((it, idx) => it === null ? (
        <button key="plus" aria-label="+" className="-mt-8 grid size-16 place-items-center rounded-full bg-ink text-cream outline-ink shadow-hard"><Plus size={30} strokeWidth={2.5} /></button>
      ) : (
        <button key={it.l} className={cn("flex min-h-12 min-w-14 flex-col items-center justify-center gap-0.5 rounded-full px-2 text-[12px] font-bold", idx === active ? "text-ink" : "text-ink/45")}>
          <it.i size={22} strokeWidth={2} /><span>{it.l}</span>
          {idx === active && <span className="size-1.5 rounded-full bg-ink" />}
        </button>
      ))}
    </nav>
  );
}

type BtnVariant = "black" | "white" | "outline" | "danger";
export function Btn({ children, variant = "black", state, className, onClick, full = true, small }: {
  children: ReactNode; variant?: BtnVariant; state?: "pressed" | "disabled" | undefined; className?: string; onClick?: (() => void) | undefined; full?: boolean | undefined; small?: boolean | undefined;
}) {
  const v = { black: "bg-ink text-cream", white: "bg-white text-ink", outline: "bg-transparent text-foreground", danger: "bg-white text-destructive border-destructive" }[variant];
  return (
    <button onClick={onClick} disabled={state === "disabled"}
      className={cn("inline-flex items-center justify-center gap-2 rounded-full outline-ink font-display font-extrabold transition-transform active:translate-y-1.5 active:shadow-none",
        small ? "h-12 px-5 text-[16px]" : "h-14 px-6 text-[17px]", full && "w-full", v,
        variant !== "outline" && "shadow-hard",
        state === "pressed" && "translate-y-1.5 shadow-none",
        state === "disabled" && "cursor-not-allowed border-ink/30 bg-locked text-ink/40 shadow-none", className)}>
      {children}
    </button>
  );
}

export function Chip({ children, selected, state, className, onClick }: { children: ReactNode; selected?: boolean | undefined; state?: "pressed" | "disabled" | undefined; className?: string; onClick?: () => void }) {
  return (
    <button onClick={onClick} disabled={state === "disabled"} className={cn("inline-flex h-12 shrink-0 items-center gap-1.5 rounded-full px-4 text-[15px] font-bold outline-ink",
      selected ? "bg-ink text-cream" : "bg-white text-ink", state === "pressed" && "bg-muted", state === "disabled" && "border-ink/30 bg-locked text-ink/40", className)}>{children}</button>
  );
}

export function Toggle({ on, onChange, disabled, label }: { on: boolean; onChange?: (v: boolean) => void; disabled?: boolean | undefined; label?: string }) {
  return (
    <button role="switch" aria-checked={on} aria-label={label} disabled={disabled} onClick={() => onChange?.(!on)}
      className={cn("relative h-9 w-[60px] shrink-0 rounded-full outline-ink transition-colors", on ? "bg-waste" : "bg-white", disabled && "border-ink/30 bg-locked")}>
      <span className={cn("absolute top-[3px] size-[26px] rounded-full bg-ink transition-all", on ? "start-[28px]" : "start-[3px]", disabled && "bg-ink/30")} />
    </button>
  );
}

export function useToggle(init: boolean) { return useState(init); }

export function Row({ title, sub, on, children }: { title: string; sub?: string; on?: boolean | undefined; children?: ReactNode }) {
  const [v, setV] = useState(on ?? false);
  return (
    <div className="flex min-h-16 items-center gap-3 rounded-[24px] bg-white px-4 py-3 text-ink outline-ink">
      <div className="min-w-0 flex-1"><p className="text-[16px] font-bold">{title}</p>{sub && <p className="text-[14px] text-ink/60">{sub}</p>}</div>
      {children ?? (on !== undefined && <Toggle on={v} onChange={setV} label={title} />)}
    </div>
  );
}

export function SelCard({ title, selected, state, shape, fill, onClick, className }: {
  title: string; selected?: boolean | undefined; state?: "pressed" | "disabled" | undefined; shape?: Shape; fill?: string; onClick?: (() => void) | undefined; className?: string;
}) {
  return (
    <button onClick={onClick} disabled={state === "disabled"} className={cn("relative flex h-[148px] flex-col justify-end overflow-hidden rounded-[32px] bg-white p-4 text-start text-ink outline-ink",
      selected ? "shadow-hard" : "border-ink/25", state === "pressed" && "translate-y-1", state === "disabled" && "bg-locked opacity-60", className)}>
      {shape && <div className="absolute -top-2 end-[-14px]"><Mascot shape={shape} fill={state === "disabled" ? "var(--locked)" : fill ?? "var(--waste)"} size={92} arms="none" /></div>}
      <span className="relative font-display text-[20px] font-extrabold">{title}</span>
      {selected && <span className="absolute start-3 top-3 grid size-8 place-items-center rounded-full bg-ink text-cream"><Check size={18} strokeWidth={3} /></span>}
    </button>
  );
}

export function GestureCard({ theme, title, sub, done, className, shape, onClick, children, mascotSize = 150 }: {
  theme: Theme; title: string; sub?: string; done?: boolean | undefined; className?: string; shape?: Shape; onClick?: (() => void) | undefined; children?: ReactNode; mascotSize?: number;
}) {
  const th = THEMES[theme];
  return (
    <div onClick={onClick} className={cn("relative h-[150px] cursor-pointer overflow-hidden rounded-[32px] p-5 text-ink outline-ink shadow-hard", th.bg, className)}>
      <Star className="-top-6 end-24" size={70} />
      <div className="relative z-10 flex h-full max-w-[56%] flex-col justify-between">
        <div><p className="font-display text-[24px] font-extrabold leading-tight">{title}</p>{sub && <p className="mt-1 text-[16px] font-medium">{sub}</p>}</div>
        {children}
      </div>
      <div className="absolute -bottom-6 end-[-6px]"><Mascot shape={shape ?? th.shape} fill={th.fill} size={mascotSize} arms={done ? "up" : "down"} mood={done ? "joy" : "happy"} /></div>
      {done && <span className="absolute end-4 top-4 z-10 grid size-10 place-items-center rounded-full bg-ink text-cream animate-pop"><Check size={22} strokeWidth={3} /></span>}
    </div>
  );
}

export function Ring({ value, max, size = 120, color = "var(--waste)", children, stroke = 14 }: { value: number; max: number; size?: number; color?: string; children?: ReactNode; stroke?: number }) {
  const r = (size - stroke) / 2; const c = 2 * Math.PI * r; const p = Math.min(1, value / max);
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90"><circle cx={size / 2} cy={size / 2} r={r} fill="white" stroke="var(--ink)" strokeWidth={stroke + 4} /><circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="white" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeDasharray={c} strokeDashoffset={c * (1 - p)} strokeLinecap="round" /></svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  );
}

export function Bar({ value, max, color = "bg-waste", className, track = "bg-white" }: { value: number; max: number; color?: string; className?: string; track?: string }) {
  return <div className={cn("h-4 w-full overflow-hidden rounded-full outline-ink", track, className)}><div className={cn("h-full rounded-full border-e-2 border-ink", color)} style={{ width: `${Math.min(100, (value / max) * 100)}%` }} /></div>;
}

export function BadgeTile({ label, theme, locked, selected }: { label: string; theme: Theme; locked?: boolean | undefined; selected?: boolean | undefined }) {
  const th = THEMES[theme];
  return (
    <div className={cn("relative flex flex-col items-center gap-2 rounded-[28px] bg-white p-3 text-center text-ink outline-ink", selected && "shadow-hard")}>
      <div className={cn("grid size-[72px] place-items-center rounded-full outline-ink", locked ? "bg-locked" : th.bg)}>
        <Mascot shape={th.shape} fill={locked ? "var(--locked)" : "white"} size={44} arms="none" mood="calm" className={locked ? "opacity-50" : ""} />
      </div>
      {locked && <span className="absolute end-3 top-3 grid size-7 place-items-center rounded-full bg-ink text-cream"><Lock size={14} /></span>}
      <span className={cn("text-[13px] font-bold leading-tight", locked && "text-ink/50")}>{label}</span>
    </div>
  );
}

export function Toast({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("flex h-14 items-center justify-between gap-3 rounded-full bg-ink px-5 text-[16px] font-bold text-cream shadow-hard animate-pop", className)}>{children}</div>;
}

export function Sheet({ children, open = true }: { children: ReactNode; open?: boolean | undefined }) {
  if (!open) return null;
  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-end bg-ink/55">
      <div className="rounded-t-[32px] border-x-2 border-t-2 border-ink bg-background p-6 pb-10 text-foreground animate-pop">
        <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-ink/30" />{children}
      </div>
    </div>
  );
}

export function Stepper({ value, onChange, disabled }: { value: number; onChange?: (v: number) => void; disabled?: boolean | undefined }) {
  return (
    <div className={cn("inline-flex h-14 items-center gap-2 rounded-full bg-white p-1 text-ink outline-ink", disabled && "opacity-50")}>
      <button disabled={disabled} onClick={() => onChange?.(Math.max(0, value - 1))} className="grid size-12 place-items-center rounded-full bg-ink text-2xl font-bold text-cream">−</button>
      <span className="w-12 text-center font-display text-[22px] font-extrabold">{value}</span>
      <button disabled={disabled} onClick={() => onChange?.(value + 1)} className="grid size-12 place-items-center rounded-full bg-ink text-2xl font-bold text-cream">+</button>
    </div>
  );
}

export function Title({ children, className }: { children: ReactNode; className?: string }) {
  return <h2 className={cn("font-display text-[34px] font-extrabold leading-[1.05] tracking-tight", className)}>{children}</h2>;
}
export function Linkish({ children, className, onClick }: { children: ReactNode; className?: string; onClick?: () => void }) {
  return <button onClick={onClick} className={cn("min-h-12 text-[16px] font-bold underline underline-offset-4", className)}>{children}</button>;
}
export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-[32px] bg-white p-5 text-ink outline-ink shadow-hard", className)}>{children}</div>;
}
export function Progress3({ step }: { step: number }) {
  return <div className="flex gap-2">{[1, 2, 3].map((i) => <span key={i} className={cn("h-3 flex-1 rounded-full outline-ink", i <= step ? "bg-ink" : "bg-white")} />)}</div>;
}
