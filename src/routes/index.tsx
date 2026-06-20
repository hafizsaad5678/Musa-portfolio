import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import {
  Award, BookOpen, Bug, Code2, Cpu, Gamepad2, GraduationCap, Heart,
  Lightbulb, Mail, MessageCircle, Puzzle, Rocket, School, Search, Smartphone,
  Sparkles, Star, Trophy, Wrench, Zap, ArrowUp, Brain, Eye, Compass,
  Bot, Shield, Code, ChevronRight, Quote,
} from "lucide-react";
import { Header } from "@/components/portfolio/Header";
import { Hero } from "@/components/portfolio/Hero";
import { Section } from "@/components/portfolio/Section";
import { useReveal } from "@/components/portfolio/useReveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Musa — Young Tech Explorer & Class Prefect" },
      {
        name: "description",
        content:
          "Meet Musa, a 7-year-old curious learner, future programmer, and Class Prefect who loves coding with Python, building games, and exploring technology.",
      },
      { property: "og:title", content: "Musa — Young Tech Explorer" },
      { property: "og:description", content: "7-year-old future programmer, Class Prefect, and creative learner." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <About />
        <Leadership />
        <Skills />
        <Projects />
        <Tools />
        <Gaming />
        <Achievements />
        <Journey />
        <FunFacts />
        <Goals />
        <Testimonials />
        <Stats />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

/* -------------------- ABOUT -------------------- */
function About() {
  const bits = [
    { icon: GraduationCap, c: "var(--brand-blue)", t: "7 years old", d: "Studying in Class Level 1." },
    { icon: BookOpen, c: "var(--brand-orange)", t: "Strong reader", d: "Reads and understands English very well for his age." },
    { icon: Lightbulb, c: "var(--brand-yellow)", t: "Curious mind", d: "An enthusiastic learner who asks lots of questions." },
    { icon: Cpu, c: "var(--brand-blue)", t: "Loves technology", d: "Enjoys experimenting with apps and tools." },
    { icon: Code2, c: "var(--brand-green)", t: "How things work", d: "Curious about the magic behind software." },
    { icon: Zap, c: "var(--brand-orange)", t: "Fast learner", d: "Picks things up through exploration and practice." },
    { icon: Brain, c: "var(--brand-blue)", t: "Logical thinker", d: "Approaches problems step by step." },
    { icon: Heart, c: "var(--brand-green)", t: "Helpful friend", d: "Friendly, responsible, and loves helping others." },
  ];
  return (
    <Section id="about" eyebrow="About Me" title={<>A little story about <span className="gradient-text">Musa</span></>} subtitle="A curious, creative, and kind young learner with big dreams.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {bits.map((b, i) => (
          <div key={i} className="reveal-on-scroll rounded-3xl glass p-6 shadow-card hover:-translate-y-1 hover:shadow-soft transition" style={{ transitionDelay: `${i * 30}ms` }}>
            <div className="grid h-12 w-12 place-items-center rounded-2xl pixel-shadow" style={{ background: b.c, color: "white" }}>
              <b.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold">{b.t}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{b.d}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------- LEADERSHIP -------------------- */
function Leadership() {
  const points = [
    "Helps maintain classroom discipline",
    "Assists teachers when needed",
    "Encourages classmates",
    "Takes responsibility seriously",
    "Demonstrates leadership and teamwork",
    "Sets a positive example through good behavior and dedication",
  ];
  return (
    <Section id="leadership" eyebrow="Leadership" title={<>Class Prefect & <span className="gradient-text">Student Leader</span></>}>
      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] items-center">
        <div className="reveal-on-scroll relative mx-auto w-full max-w-sm">
          <div className="absolute inset-0 -z-10 rounded-[3rem] bg-gradient-hero opacity-25 blur-3xl" />
          <div className="rounded-[2.5rem] glass p-8 text-center shadow-soft">
            <div className="mx-auto grid h-28 w-28 place-items-center rounded-full bg-gradient-hero pixel-shadow animate-float">
              <Trophy className="h-14 w-14 text-white" />
            </div>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-bold text-accent-foreground">
              🏅 Class Prefect & Student Leader
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Proudly serving as the class monitor — leading with kindness, responsibility, and a smile.
            </p>
          </div>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {points.map((p, i) => (
            <li key={i} className="reveal-on-scroll flex items-start gap-3 rounded-2xl glass p-4 shadow-card" style={{ transitionDelay: `${i * 40}ms` }}>
              <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-green/15 text-brand-green">
                <Star className="h-4 w-4" />
              </span>
              <span className="text-sm font-medium">{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* -------------------- SKILLS -------------------- */
function Skills() {
  const skills = [
    { icon: Smartphone, t: "Mobile Fixer", d: "Sorts out everyday phone glitches.", c: "var(--brand-green)" },
    { icon: Bug, t: "Bug Hunter", d: "Loves chasing down little app issues.", c: "var(--brand-orange)" },
    { icon: Gamepad2, t: "Game Builder", d: "Crafts tiny games in Pydroid 3.", c: "var(--brand-green)" },
    { icon: Code2, t: "Python Tinkerer", d: "Experiments with code in Python CodePad.", c: "var(--brand-blue)" },
    { icon: Sparkles, t: "Memeplay Maker", d: "Builds fun ideas with Rezona.", c: "var(--brand-orange)" },
    { icon: Wrench, t: "LoopSit Creator", d: "Designs small projects in LoopSit.", c: "var(--brand-green)" },
    { icon: Code, t: "Beginner Coder", d: "Grasps the basics of programming.", c: "var(--brand-blue)" },
    { icon: Search, t: "Software Detective", d: "Digs into how apps really work.", c: "var(--brand-green)" },
  ];
  return (
    <Section id="skills" eyebrow="Superpowers" title={<>Skills that make <span className="gradient-text">learning fun</span></>}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((s, i) => (
          <div
            key={i}
            className="reveal-on-scroll group relative overflow-hidden rounded-3xl glass p-5 shadow-card hover:-translate-y-1 transition"
            style={{ transitionDelay: `${i * 25}ms` }}
          >
            <div
              className="absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-20 blur-2xl transition group-hover:opacity-60"
              style={{ background: s.c }}
            />
            <div className="grid h-11 w-11 place-items-center rounded-2xl text-white pixel-shadow" style={{ background: s.c }}>
              <s.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display font-bold">{s.t}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------- PROJECTS -------------------- */
function Projects() {
  const projects = [
    { t: "Mini Python Game", d: "A small playable game built step by step in Python.", tech: "Python • Pydroid 3", c: "var(--brand-blue)", icon: Gamepad2 },
    { t: "Calculator Experiment", d: "A working calculator made while learning operators.", tech: "Python", c: "var(--brand-green)", icon: Code2 },
    { t: "Simple Quiz App", d: "A fun quiz that tests friends with questions and answers.", tech: "Python CodePad", c: "var(--brand-orange)", icon: Puzzle },
    { t: "Fun Coding Playground", d: "A safe space to try new ideas, snippets, and tricks.", tech: "Rezona – Make Memeplays", c: "var(--brand-yellow)", icon: Sparkles },
    { t: "Learning Project Collection", d: "A growing folder of small builds and experiments.", tech: "LoopSit", c: "var(--brand-blue)", icon: Rocket },
    { t: "Bug Hunters Notebook", d: "Notes on common mobile bugs and how to fix them.", tech: "Mobile", c: "var(--brand-green)", icon: Bug },
  ];
  return (
    <Section id="projects" eyebrow="Featured Projects" title={<>Little builds, <span className="gradient-text">big curiosity</span></>}>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <article key={i} className="reveal-on-scroll group flex flex-col overflow-hidden rounded-3xl glass shadow-card hover:-translate-y-1 transition" style={{ transitionDelay: `${i * 50}ms` }}>
            <div className="relative h-40 overflow-hidden" style={{ background: `linear-gradient(135deg, ${p.c}, color-mix(in oklab, ${p.c} 40%, white))` }}>
              <div className="absolute inset-0 opacity-30" style={{
                backgroundImage: "radial-gradient(circle at 20% 30%, white 2px, transparent 3px), radial-gradient(circle at 80% 60%, white 2px, transparent 3px), radial-gradient(circle at 50% 80%, white 1.5px, transparent 2.5px)",
                backgroundSize: "40px 40px",
              }} />
              <div className="absolute inset-0 grid place-items-center">
                <div className="grid h-20 w-20 place-items-center rounded-3xl bg-white/25 backdrop-blur-md pixel-shadow group-hover:scale-110 transition-transform">
                  <p.icon className="h-10 w-10 text-white" />
                </div>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <span className="self-start rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent-foreground">{p.tech}</span>
              <h3 className="mt-3 font-display text-lg font-bold">{p.t}</h3>
              <p className="mt-1 flex-1 text-sm text-muted-foreground">{p.d}</p>
              <button className="mt-4 inline-flex items-center gap-1 self-start rounded-full bg-foreground/5 px-4 py-2 text-xs font-semibold hover:bg-foreground/10 transition">
                View Project <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

/* -------------------- TOOLS -------------------- */
function Tools() {
  const tools = [
    { t: "Pydroid 3", c: "var(--brand-green)" },
    { t: "Python CodePad", c: "var(--brand-blue)" },
    { t: "Rezona – Make Memeplays", c: "var(--brand-orange)" },
    { t: "LoopSit", c: "var(--brand-yellow)" },
    { t: "Python", c: "var(--brand-blue)" },
    { t: "Mobile Apps", c: "var(--brand-green)" },
    { t: "Minecraft", c: "var(--brand-orange)" },
    { t: "Educational Games", c: "var(--brand-blue)" },
  ];
  return (
    <Section id="tools" eyebrow="Technology & Tools" title={<>The toolbox I <span className="gradient-text">learn with</span></>}>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {tools.map((tool, i) => (
          <div key={i} className="reveal-on-scroll group rounded-3xl glass p-6 text-center shadow-card hover:-translate-y-1 transition" style={{ transitionDelay: `${i * 30}ms` }}>
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl pixel-shadow text-white group-hover:scale-110 transition" style={{ background: tool.c }}>
              <Code className="h-6 w-6" />
            </div>
            <div className="mt-3 font-display font-bold text-sm">{tool.t}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------- GAMING -------------------- */
function Gaming() {
  const items = [
    "Passionate Minecraft player",
    "Builds creative, imaginative worlds",
    "Thinks strategically",
    "Solves in-game challenges",
    "Uses imagination and planning",
    "Learns persistence through gameplay",
  ];
  return (
    <Section id="gaming" eyebrow="Gaming" title={<>Building worlds, <span className="gradient-text">block by block</span></>} subtitle="Minecraft isn't just a game — it's where creativity meets strategy.">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] items-center">
        <div className="grid gap-3 sm:grid-cols-2">
          {items.map((it, i) => (
            <div key={i} className="reveal-on-scroll flex items-center gap-3 rounded-2xl glass p-4 shadow-card" style={{ transitionDelay: `${i * 40}ms` }}>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-green pixel-shadow text-white">
                <Gamepad2 className="h-4 w-4" />
              </span>
              <span className="text-sm font-semibold">{it}</span>
            </div>
          ))}
        </div>
        <div className="reveal-on-scroll relative aspect-square rounded-[2.5rem] glass p-6 shadow-soft overflow-hidden">
          <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 gap-1 p-6 opacity-60">
            {Array.from({ length: 64 }).map((_, i) => {
              const colors = ["var(--brand-green)", "var(--brand-blue)", "var(--brand-orange)", "var(--brand-yellow)", "transparent", "transparent"];
              const c = colors[Math.floor((i * 37) % colors.length)];
              return <div key={i} className="rounded-sm" style={{ background: c, animation: `float ${3 + (i % 4)}s ease-in-out infinite`, animationDelay: `${(i % 10) * 0.1}s` }} />;
            })}
          </div>
          <div className="relative grid h-full place-items-center text-center">
            <div>
              <div className="mx-auto grid h-24 w-24 place-items-center rounded-3xl bg-gradient-hero pixel-shadow animate-float">
                <Gamepad2 className="h-12 w-12 text-white" />
              </div>
              <div className="mt-4 font-display text-2xl font-black">Creative Builder</div>
              <div className="text-sm text-muted-foreground">Imagining. Planning. Constructing.</div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* -------------------- ACHIEVEMENTS -------------------- */
function Achievements() {
  const badges = [
    { e: "🌟", t: "Curious Learner", c: "var(--brand-yellow)" },
    { e: "🏅", t: "Class Prefect", c: "var(--brand-orange)" },
    { e: "💻", t: "Young Tech Explorer", c: "var(--brand-blue)" },
    { e: "📚", t: "Excellent Reader", c: "var(--brand-orange)" },
    { e: "🧩", t: "Problem Solver", c: "var(--brand-green)" },
    { e: "🎮", t: "Creative Gamer", c: "var(--brand-green)" },
    { e: "🐍", t: "Python Explorer", c: "var(--brand-blue)" },
    { e: "🚀", t: "Future Innovator", c: "var(--brand-orange)" },
  ];
  return (
    <Section id="achievements" eyebrow="Achievements" title={<>Badges of <span className="gradient-text">curiosity</span></>}>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {badges.map((b, i) => (
          <div key={i} className="reveal-on-scroll group relative rounded-3xl glass p-6 text-center shadow-card hover:-translate-y-1 transition" style={{ transitionDelay: `${i * 40}ms` }}>
            <div className="absolute inset-0 rounded-3xl opacity-0 transition group-hover:opacity-100" style={{ background: `radial-gradient(circle at center, ${b.c}33, transparent 70%)` }} />
            <div className="relative">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full text-3xl pixel-shadow group-hover:animate-float" style={{ background: `color-mix(in oklab, ${b.c} 25%, white)` }}>
                {b.e}
              </div>
              <div className="mt-3 font-display text-sm font-bold">{b.t}</div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------- JOURNEY -------------------- */
function Journey() {
  const steps = [
    { t: "Started exploring technology", icon: Cpu, c: "var(--brand-blue)" },
    { t: "Learned to read English confidently", icon: BookOpen, c: "var(--brand-orange)" },
    { t: "Became interested in coding", icon: Lightbulb, c: "var(--brand-yellow)" },
    { t: "Began using Pydroid 3", icon: Code2, c: "var(--brand-green)" },
    { t: "Experimented with Python", icon: Code, c: "var(--brand-blue)" },
    { t: "Created simple games", icon: Gamepad2, c: "var(--brand-green)" },
    { t: "Learned troubleshooting skills", icon: Wrench, c: "var(--brand-orange)" },
    { t: "Became Class Prefect", icon: Award, c: "var(--brand-orange)" },
    { t: "Continues learning every day", icon: Sparkles, c: "var(--brand-yellow)" },
  ];
  return (
    <Section id="journey" eyebrow="Learning Journey" title={<>Every step is an <span className="gradient-text">adventure</span></>}>
      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-blue via-brand-green to-brand-orange sm:left-1/2 sm:-translate-x-1/2" />
        <ol className="space-y-6">
          {steps.map((s, i) => (
            <li key={i} className={`reveal-on-scroll relative grid grid-cols-[3rem_1fr] gap-4 sm:grid-cols-2 sm:gap-8 ${i % 2 === 1 ? "sm:[&>*:first-child]:order-2" : ""}`} style={{ transitionDelay: `${i * 60}ms` }}>
              <div className={`relative ${i % 2 === 1 ? "sm:text-left" : "sm:text-right"}`}>
                <div className="absolute left-3 top-4 grid h-6 w-6 place-items-center rounded-full bg-gradient-hero pixel-shadow sm:left-auto sm:right-0 sm:translate-x-1/2 sm:top-1/2 sm:-translate-y-1/2" style={i % 2 === 1 ? { left: 0, right: "auto", transform: "translate(-50%, -50%)" } : undefined}>
                  <div className="h-2 w-2 rounded-full bg-white" />
                </div>
              </div>
              <div className="rounded-2xl glass p-5 shadow-card">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white pixel-shadow" style={{ background: s.c }}>
                    <s.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Step {i + 1}</div>
                    <div className="font-display font-bold">{s.t}</div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/* -------------------- FUN FACTS -------------------- */
function FunFacts() {
  const facts = [
    { e: "💻", t: "Loves coding", c: "var(--brand-blue)" },
    { e: "🟩", t: "Loves Minecraft", c: "var(--brand-green)" },
    { e: "🧩", t: "Enjoys puzzles", c: "var(--brand-orange)" },
    { e: "📱", t: "Discovers new apps", c: "var(--brand-blue)" },
    { e: "🔬", t: "Curious about tech", c: "var(--brand-yellow)" },
    { e: "🧪", t: "Loves experimenting", c: "var(--brand-green)" },
    { e: "❓", t: "Always asks questions", c: "var(--brand-orange)" },
    { e: "✨", t: "Dreams big", c: "var(--brand-yellow)" },
  ];
  return (
    <Section id="funfacts" eyebrow="Fun Facts" title={<>A few <span className="gradient-text">fun things</span></>}>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {facts.map((f, i) => (
          <div key={i} className="reveal-on-scroll rounded-3xl glass p-5 text-center shadow-card hover:-translate-y-1 transition" style={{ transitionDelay: `${i * 30}ms` }}>
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl text-2xl pixel-shadow" style={{ background: `color-mix(in oklab, ${f.c} 25%, white)` }}>
              {f.e}
            </div>
            <div className="mt-3 text-sm font-semibold">{f.t}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------- GOALS -------------------- */
function Goals() {
  const goals = [
    { icon: Code2, t: "Become a software developer", c: "var(--brand-blue)" },
    { icon: Gamepad2, t: "Build fun games", c: "var(--brand-green)" },
    { icon: Smartphone, t: "Create useful apps", c: "var(--brand-orange)" },
    { icon: Brain, t: "Learn artificial intelligence", c: "var(--brand-blue)" },
    { icon: Bot, t: "Learn robotics", c: "var(--brand-green)" },
    { icon: Shield, t: "Explore cybersecurity", c: "var(--brand-orange)" },
    { icon: Heart, t: "Inspire other young learners", c: "var(--brand-yellow)" },
    { icon: Rocket, t: "Keep learning every day", c: "var(--brand-blue)" },
  ];
  return (
    <Section id="goals" eyebrow="Goals & Dreams" title={<>Dreaming up <span className="gradient-text">tomorrow</span></>}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {goals.map((g, i) => (
          <div key={i} className="reveal-on-scroll group relative overflow-hidden rounded-3xl glass p-6 shadow-card hover:-translate-y-1 transition" style={{ transitionDelay: `${i * 40}ms` }}>
            <div className="absolute -bottom-8 -right-8 h-24 w-24 rounded-full opacity-10 blur-2xl group-hover:opacity-40 transition" style={{ background: g.c }} />
            <div className="grid h-12 w-12 place-items-center rounded-2xl text-white pixel-shadow" style={{ background: g.c }}>
              <g.icon className="h-6 w-6" />
            </div>
            <div className="mt-4 font-display font-bold">{g.t}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------- TESTIMONIALS -------------------- */
function Testimonials() {
  const quotes = [
    { q: "Musa loves learning and exploring new ideas.", c: "var(--brand-blue)" },
    { q: "He approaches challenges with curiosity and creativity.", c: "var(--brand-green)" },
    { q: "He enjoys helping others and setting a good example.", c: "var(--brand-orange)" },
    { q: "Technology inspires his imagination.", c: "var(--brand-yellow)" },
  ];
  return (
    <Section id="testimonials" eyebrow="Kind Words" title={<>What people <span className="gradient-text">are saying</span></>}>
      <div className="grid gap-5 sm:grid-cols-2">
        {quotes.map((q, i) => (
          <figure key={i} className="reveal-on-scroll relative rounded-3xl glass p-7 shadow-card" style={{ transitionDelay: `${i * 60}ms` }}>
            <Quote className="absolute right-6 top-6 h-10 w-10 opacity-15" style={{ color: q.c }} />
            <blockquote className="font-display text-lg font-semibold leading-relaxed">"{q.q}"</blockquote>
            <figcaption className="mt-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">— A kind observer</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

/* -------------------- STATS -------------------- */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  return (
    <span ref={(el) => {
      if (!el) return;
      const io = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          io.disconnect();
          const start = performance.now();
          const dur = 1400;
          const step = (t: number) => {
            const p = Math.min(1, (t - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.floor(to * eased) + suffix;
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      });
      io.observe(el);
    }}>0{suffix}</span>
  );
}

function Stats() {
  const stats = [
    { n: 7, s: "", l: "Years Old", c: "var(--brand-blue)" },
    { n: 100, s: "%", l: "Curiosity", c: "var(--brand-green)" },
    { n: 50, s: "+", l: "Learning Adventures", c: "var(--brand-orange)" },
    { n: 20, s: "+", l: "Coding Experiments", c: "var(--brand-blue)" },
    { n: 999, s: "+", l: "Creative Sparks", c: "var(--brand-yellow)" },
  ];
  return (
    <section className="relative py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-4 rounded-[2.5rem] glass p-6 shadow-soft sm:p-10 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((s, i) => (
            <div key={i} className="reveal-on-scroll text-center" style={{ transitionDelay: `${i * 60}ms` }}>
              <div className="font-display text-4xl font-black sm:text-5xl" style={{ color: s.c }}>
                <Counter to={s.n} suffix={s.s} />
              </div>
              <div className="mt-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- GALLERY -------------------- */
function Gallery() {
  const items = [
    { t: "Reading", e: "📚", c: "var(--brand-orange)" },
    { t: "Coding", e: "💻", c: "var(--brand-blue)" },
    { t: "Minecraft", e: "🟩", c: "var(--brand-green)" },
    { t: "School", e: "🏫", c: "var(--brand-blue)" },
    { t: "Leadership", e: "🏅", c: "var(--brand-orange)" },
    { t: "Learning", e: "🎓", c: "var(--brand-yellow)" },
    { t: "Technology", e: "🤖", c: "var(--brand-blue)" },
    { t: "Creativity", e: "🎨", c: "var(--brand-orange)" },
  ];
  return (
    <Section id="gallery" eyebrow="Gallery" title={<>Snapshots of <span className="gradient-text">my world</span></>}>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((it, i) => (
          <div
            key={i}
            className={`reveal-on-scroll group relative overflow-hidden rounded-3xl shadow-card hover:-translate-y-1 transition ${i % 5 === 0 ? "sm:col-span-2 sm:row-span-2" : ""}`}
            style={{
              transitionDelay: `${i * 40}ms`,
              aspectRatio: i % 5 === 0 ? "1 / 1" : "1 / 1",
              background: `linear-gradient(135deg, ${it.c}, color-mix(in oklab, ${it.c} 50%, white))`,
            }}
          >
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: "radial-gradient(circle at 30% 30%, white 2px, transparent 3px)",
              backgroundSize: "30px 30px",
            }} />
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-center">
                <div className="mx-auto text-5xl drop-shadow-lg sm:text-6xl group-hover:scale-110 transition-transform">{it.e}</div>
                <div className="mt-2 inline-block rounded-full bg-white/30 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">{it.t}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------- CONTACT -------------------- */
function Contact() {
  return (
    <Section id="contact" eyebrow="Get in touch" title={<>Let's <span className="gradient-text">say hello</span></>}>
      <div className="reveal-on-scroll mx-auto max-w-3xl rounded-[2.5rem] glass p-8 text-center shadow-soft sm:p-12">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-hero pixel-shadow animate-float">
          <Heart className="h-8 w-8 text-white" />
        </div>
        <p className="mt-6 text-lg font-display font-semibold sm:text-xl">
          Thanks for visiting my portfolio! I'm always excited to learn, create, and explore new ideas.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#home" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="inline-flex items-center gap-2 rounded-full bg-gradient-hero px-6 py-3 text-sm font-semibold text-white shadow-glow-blue hover:scale-105 transition">
            <MessageCircle className="h-4 w-4" /> Say Hello
          </a>
          <a href="#skills" className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold hover:scale-105 transition">
            <Sparkles className="h-4 w-4 text-brand-orange" /> View Skills
          </a>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="inline-flex items-center gap-2 rounded-full bg-foreground/5 px-6 py-3 text-sm font-semibold hover:bg-foreground/10 transition">
            <ArrowUp className="h-4 w-4" /> Back to Top
          </button>
        </div>
      </div>
    </Section>
  );
}

/* -------------------- FOOTER -------------------- */
function Footer() {
  const links = ["about", "skills", "leadership", "projects", "gaming", "goals", "contact"];
  return (
    <footer className="relative mt-10 border-t border-border/50 bg-card/50 backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-display text-xl font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-2xl bg-gradient-hero text-white pixel-shadow">M</span>
            <span className="gradient-text">Musa</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Young tech explorer, future programmer, and proud Class Prefect.
          </p>
        </div>
        <div>
          <div className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">Quick Links</div>
          <ul className="space-y-2">
            {links.map((l) => (
              <li key={l}>
                <a href={`#${l}`} className="text-sm capitalize hover:text-foreground text-muted-foreground transition">{l}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">Loves</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>🐍 Python</li>
            <li>🎮 Minecraft</li>
            <li>📚 Reading</li>
            <li>🤖 Building things</li>
          </ul>
        </div>
        <div>
          <div className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">Say Hi</div>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-hero px-4 py-2 text-sm font-semibold text-white shadow-glow-blue hover:scale-105 transition">
            <Mail className="h-4 w-4" /> Contact
          </a>
        </div>
      </div>
      <div className="border-t border-border/50">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <div>© {new Date().getFullYear()} Musa. All rights reserved.</div>
          <div className="flex items-center gap-1.5">
            Built with <Heart className="h-3 w-3 text-brand-orange" /> curiosity, creativity, and a love for learning.
          </div>
        </div>
      </div>
    </footer>
  );
}

/* -------------------- BACK TO TOP -------------------- */
function BackToTop() {
  useEffect(() => {}, []);
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full bg-gradient-hero text-white shadow-glow-blue hover:scale-110 transition"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
