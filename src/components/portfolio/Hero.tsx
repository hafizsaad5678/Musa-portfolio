import { useEffect, useState } from "react";
import musaImg from "@/assets/musa-hero.png.asset.json";
import { Code2, Gamepad2, Sparkles, BookOpen, Cpu, Rocket } from "lucide-react";

const ROLES = [
  "Young Tech Explorer",
  "Future Programmer",
  "Class Monitor",
  "Creative Learner",
];

function Typewriter() {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const cur = ROLES[idx];
    const t = setTimeout(
      () => {
        if (!del) {
          setText(cur.slice(0, text.length + 1));
          if (text.length + 1 === cur.length) setTimeout(() => setDel(true), 1400);
        } else {
          setText(cur.slice(0, text.length - 1));
          if (text.length - 1 === 0) {
            setDel(false);
            setIdx((i) => (i + 1) % ROLES.length);
          }
        }
      },
      del ? 40 : 80
    );
    return () => clearTimeout(t);
  }, [text, del, idx]);

  return (
    <span className="gradient-text">
      {text}
      <span className="ml-0.5 inline-block w-0.5 bg-current align-middle animate-blink" style={{ height: "1em" }} />
    </span>
  );
}

function FloatIcon({ Icon, className, color }: { Icon: typeof Code2; className: string; color: string }) {
  return (
    <div className={`absolute ${className}`}>
      <div className={`grid h-12 w-12 sm:h-14 sm:w-14 place-items-center rounded-2xl glass shadow-card pixel-shadow`} style={{ color }}>
        <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      {/* pixel decorations */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-8 top-32 h-4 w-4 rounded-sm bg-brand-green animate-float" />
        <div className="absolute right-12 top-44 h-5 w-5 rounded-sm bg-brand-orange animate-float-slow" />
        <div className="absolute left-1/4 bottom-20 h-3 w-3 rounded-sm bg-brand-blue animate-float" />
        <div className="absolute right-1/3 top-24 h-3 w-3 rounded-sm bg-brand-yellow animate-float-slow" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
        <div className="animate-reveal">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs font-semibold text-muted-foreground shadow-card">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-green opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-green" />
            </span>
            7 years old • Class Level 1 • Curious every day
          </div>

          <h1 className="font-display text-5xl font-black leading-[1.05] sm:text-6xl lg:text-7xl">
            Hi, I'm <span className="gradient-text">Musa</span>{" "}
            <span className="inline-block animate-float">👋</span>
          </h1>

          <h2 className="mt-4 text-xl font-semibold sm:text-2xl">
            <Typewriter />
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            I'm 7 years old and love learning about technology, coding, games, and problem-solving.
            Every day is an opportunity to discover something new and create something exciting.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#skills"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-hero px-6 py-3 text-sm font-semibold text-white shadow-glow-blue hover:scale-105 transition-transform"
            >
              <Sparkles className="h-4 w-4" /> View My Skills
            </a>
            <a
              href="#journey"
              className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold hover:scale-105 transition-transform"
            >
              <Rocket className="h-4 w-4 text-brand-orange" /> My Learning Journey
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-xs text-muted-foreground">
            <div className="flex items-center gap-2"><Code2 className="h-4 w-4 text-brand-blue" /> Python</div>
            <div className="flex items-center gap-2"><Gamepad2 className="h-4 w-4 text-brand-green" /> Minecraft</div>
            <div className="flex items-center gap-2"><BookOpen className="h-4 w-4 text-brand-orange" /> Reading</div>
            <div className="flex items-center gap-2"><Cpu className="h-4 w-4 text-brand-blue" /> Tech</div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-pop-in lg:max-w-none">
          <div className="absolute inset-0 -z-10 rounded-[3rem] bg-gradient-hero opacity-20 blur-3xl" />
          <div className="relative aspect-square rounded-[2.5rem] glass p-4 shadow-soft">
            <img
              src={musaImg.url}
              alt="Illustration of Musa with a laptop"
              width={1024}
              height={1024}
              className="h-full w-full object-contain"
            />
          </div>
          <FloatIcon Icon={Code2} className="-left-2 top-8 animate-float" color="var(--brand-blue)" />
          <FloatIcon Icon={Gamepad2} className="-right-2 top-16 animate-float-slow" color="var(--brand-green)" />
          <FloatIcon Icon={Rocket} className="-left-4 bottom-16 animate-float-slow" color="var(--brand-orange)" />
          <FloatIcon Icon={Sparkles} className="-right-4 bottom-8 animate-float" color="var(--brand-yellow)" />
        </div>
      </div>
    </section>
  );
}
