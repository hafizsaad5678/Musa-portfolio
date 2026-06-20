import { useEffect, useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "leadership", label: "Leadership" },
  { id: "projects", label: "Projects" },
  { id: "gaming", label: "Gaming" },
  { id: "achievements", label: "Achievements" },
  { id: "journey", label: "Journey" },
  { id: "goals", label: "Goals" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const p = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      setProgress(p);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <div className="fixed left-0 right-0 top-0 z-[60] h-1 bg-transparent">
        <div className="h-full bg-gradient-hero transition-[width]" style={{ width: `${progress}%` }} />
      </div>
      <header className="fixed left-0 right-0 top-1 z-50 px-3 pt-3 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full glass px-4 py-2 shadow-soft">
          <button onClick={() => go("home")} className="flex items-center gap-2 font-display text-xl font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-2xl bg-gradient-hero text-white pixel-shadow">M</span>
            <span className="gradient-text">Musa</span>
          </button>

          <nav className="hidden xl:flex items-center gap-1">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => go(n.id)}
                className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition hover:text-foreground hover:bg-accent/50"
              >
                {n.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => go("journey")}
              className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-gradient-hero px-4 py-2 text-sm font-semibold text-white shadow-glow-blue hover:scale-105 transition-transform"
            >
              <Sparkles className="h-4 w-4" /> Explore My Journey
            </button>
            <button
              onClick={() => setOpen((s) => !s)}
              aria-label="Menu"
              className="grid h-10 w-10 place-items-center rounded-full glass xl:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="mx-auto mt-2 max-w-7xl rounded-3xl glass p-3 shadow-soft xl:hidden animate-pop-in">
            <div className="grid grid-cols-2 gap-1 sm:grid-cols-3">
              {NAV.map((n) => (
                <button
                  key={n.id}
                  onClick={() => go(n.id)}
                  className="rounded-2xl px-3 py-2 text-left text-sm font-medium hover:bg-accent/50"
                >
                  {n.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => go("journey")}
              className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-hero px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Sparkles className="h-4 w-4" /> Explore My Journey
            </button>
          </div>
        )}
      </header>
    </>
  );
}
