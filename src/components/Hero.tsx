import * as React from "react";
import { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import springHero from "../assets/spring-hero.jpg";
import springHeroNight from "../assets/spring-hero-night.jpg";
import { useTheme } from "./ThemeProvider";

// ─── Pink smoke spreading behind "Mizuki" ─────────────────────────────────────
// Each puff is a blurred ellipse that spawns at the word center,
// drifts outward in a random direction, expands, and fades out.
function sr(seed: number) {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

interface Puff { id: number; dx: number; dy: number; dur: number; delay: number; scale: number; hue: number }

const PUFFS: Puff[] = Array.from({ length: 9 }, (_, i) => ({
  id: i,
  dx: (sr(i * 7) - 0.5) * 260,
  dy: (sr(i * 3) - 0.5) * 120,
  dur: 3.5 + sr(i * 11) * 2.5,
  delay: sr(i * 5) * 2.2,
  scale: 1.6 + sr(i * 13) * 1.8,
  hue: 335 + sr(i * 17) * 25,
}));

const MizukiSmoke = () => (
  <span
    aria-hidden="true"
    className="pointer-events-none absolute"
    style={{ inset: "-60% -40%", zIndex: 0 }}
  >
    {PUFFS.map((p) => (
      <motion.span
        key={p.id}
        className="absolute rounded-full"
        style={{
          top: "50%",
          left: "50%",
          width: 80,
          height: 50,
          marginLeft: -40,
          marginTop: -25,
          background: `radial-gradient(ellipse at center,
            hsla(${p.hue}, 70%, 82%, 0.55) 0%,
            hsla(${p.hue}, 60%, 78%, 0.25) 45%,
            transparent 75%)`,
          filter: "blur(18px)",
        }}
        animate={{
          x: [0, p.dx * 0.4, p.dx],
          y: [0, p.dy * 0.4, p.dy],
          scale: [0.3, p.scale * 0.7, p.scale],
          opacity: [0, 0.75, 0],
        }}
        transition={{
          duration: p.dur,
          delay: p.delay,
          repeat: Infinity,
          ease: "easeOut",
        }}
      />
    ))}
  </span>
);

const navItems = [
  { label: "Experience", href: "#experience", emoji: "💼", sectionId: "experience" },
  { label: "Tech Stack", href: "#techstack",  emoji: "⚙️", sectionId: "techstack" },
  { label: "Projects",   href: "#projects",   emoji: "🌸", sectionId: "projects" },
  { label: "Education",  href: "#education",  emoji: "🎓", sectionId: "education" },
  { label: "Feedback",   href: "#feedback",   emoji: "💬", sectionId: "feedback" },
  { label: "Contact",    href: "#contact",    emoji: "✉️", sectionId: "contact" },
];

type NavItem = typeof navItems[number];

// Tracks which single section is currently most visible in the viewport
const useActiveSection = (ids: string[]) => {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight / 2;
      let closest = "";
      let closestDist = Infinity;

      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        // distance from section's vertical center to viewport center
        const sectionMid = rect.top + rect.height / 2;
        const dist = Math.abs(sectionMid - mid);
        if (dist < closestDist) {
          closestDist = dist;
          closest = id;
        }
      });

      // Only mark active if the section is actually on screen
      const el = closest ? document.getElementById(closest) : null;
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          setActive(closest);
        } else {
          setActive("");
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // run once on mount
    return () => window.removeEventListener("scroll", onScroll);
  }, [ids]);

  return active;
};

const NavButton = ({
  item,
  i,
  active,
}: {
  item: NavItem;
  i: number;
  active: boolean;
}) => (
  <motion.a
    href={item.href}
    initial={{ opacity: 0, x: 30 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 1.5 + i * 0.08, duration: 0.5 }}
    whileHover={{ x: -3, transition: { duration: 0.12, ease: "easeOut" } }}
    whileTap={{ scale: 0.96, transition: { duration: 0.08 } }}
    className={`flex items-center gap-3 pl-4 pr-5 py-4 font-body font-semibold transition-colors duration-150 ease-out will-change-transform ${
      active
        ? "bg-primary text-primary-foreground"
        : "bg-card/90 dark:bg-card/80 text-foreground hover:bg-primary/10 hover:text-primary"
    }`}
    style={{ backdropFilter: "blur(12px)" }}
  >
    <span className="text-xl leading-none">{item.emoji}</span>
    <span className="text-base tracking-wide">{item.label}</span>
  </motion.a>
);

const PHRASES = ["UX / UI Designer", "Full-Stack Developer", "AI engineer"];
const TYPE_SPEED = 75;
const DELETE_SPEED = 40;
const PAUSE_FULL = 2000;
const PAUSE_EMPTY = 500;

const TypingRole = () => {
  const [text, setText] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const target = PHRASES[phraseIdx];
    if (!deleting && text === target) {
      timer.current = setTimeout(() => setDeleting(true), PAUSE_FULL);
    } else if (deleting && text === "") {
      timer.current = setTimeout(() => {
        setPhraseIdx((i) => (i + 1) % PHRASES.length);
        setDeleting(false);
      }, PAUSE_EMPTY);
    } else {
      timer.current = setTimeout(
        () => setText(deleting ? text.slice(0, -1) : target.slice(0, text.length + 1)),
        deleting ? DELETE_SPEED : TYPE_SPEED
      );
    }
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [text, deleting, phraseIdx]);

  return (
    <span className="hero-typing-text">
      {text}
      <span className="typing-cursor" aria-hidden="true">|</span>
    </span>
  );
};

/* Sakura petals floating */

const SakuraPetals = () => {
  const petals = useMemo(() =>
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: sr(i * 7) * 100,
      size: 8 + sr(i * 3) * 12,
      dur: 12 + sr(i * 5) * 16,
      del: sr(i * 11) * 12,
      drift: (sr(i * 13) - 0.5) * 120,
    })), []);

  return (
    <>
      {petals.map((p) => (
        <div
          key={p.id}
          className="sakura-petal"
          style={{
            left: `${p.x}%`,
            width: p.size,
            height: p.size * 0.7,
            borderRadius: "50% 0 50% 0",
            background: `radial-gradient(ellipse at 30% 30%, hsla(345, 60%, 88%, 0.9), hsla(345, 50%, 80%, 0.5))`,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.del}s`,
          }}
        />
      ))}
    </>
  );
};

/* Mobile "View" dropdown — replaces the side nav on small screens */
const MobileViewMenu = ({
  items,
  activeSection,
}: {
  items: NavItem[];
  activeSection: string;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed top-4 right-4 z-[55] md:hidden">
      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileTap={{ scale: 0.94 }}
        transition={{ duration: 0.1 }}
        aria-expanded={open}
        aria-label={open ? "Close section menu" : "Open section menu"}
        className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-card/90 backdrop-blur-md border border-border shadow-lg text-foreground font-body font-semibold text-sm transition-colors duration-150 ease-out hover:bg-primary/10 hover:text-primary"
      >
        <span className="text-base leading-none">🌸</span>
        <span>View</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-xs"
        >
          ▾
        </motion.span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute right-0 mt-2 w-56 origin-top-right rounded-2xl border border-border bg-card/95 backdrop-blur-md shadow-xl overflow-hidden"
            role="menu"
          >
            {items.map((item, i) => {
              const active = activeSection === item.sectionId;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  role="menuitem"
                  className={`flex items-center gap-3 px-4 py-3 font-body text-sm transition-colors duration-150 ease-out ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-primary/10 hover:text-primary"
                  } ${i > 0 ? "border-t border-border/50" : ""}`}
                >
                  <span className="text-base leading-none">{item.emoji}</span>
                  <span>{item.label}</span>
                </a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Hero = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const activeSection = useActiveSection(navItems.map((n) => n.sectionId));
  return (
  <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
    {/* Spring background image — smooth cross-fade between day & night */}
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <AnimatePresence mode="sync">
        <motion.img
          key={isDark ? "night" : "day"}
          src={isDark ? springHeroNight : springHero}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={1080}
          initial={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 1.02, filter: "blur(6px)" }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 transition-colors duration-700" style={{
        background: isDark
          ? "linear-gradient(180deg, hsla(230,25%,8%,0.3) 0%, hsla(230,25%,8%,0.5) 40%, hsla(230,25%,8%,0.85) 100%)"
          : "linear-gradient(180deg, hsla(0,0%,100%,0.3) 0%, hsla(0,0%,100%,0.5) 40%, hsla(0,0%,100%,0.7) 100%)"
      }} />
      <div className="absolute bottom-0 left-0 right-0 h-40"
        style={{ background: `linear-gradient(to bottom, transparent, hsl(var(--background)))` }} />
    </div>

    {/* Floating sakura petals */}
    <SakuraPetals />

    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="relative z-10 text-center px-4"
    >
      {/* Name */}
      <motion.div
        className="text-[10px] font-body font-medium tracking-[0.4em] uppercase text-muted-foreground mb-6 flex items-center justify-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <span className="w-8 h-px bg-muted-foreground/30" />
        Nagoya, Japan
        <span className="w-8 h-px bg-muted-foreground/30" />
      </motion.div>

      <motion.h1
        className="text-6xl md:text-8xl lg:text-[120px] font-display font-light leading-[0.85] tracking-tight text-foreground"
        initial={{ opacity: 0, y: 80, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
      >
        <span className="relative inline-block">
          <MizukiSmoke />
          <span className="relative italic text-primary" style={{ zIndex: 1 }}>Mizuki</span>
        </span>
      </motion.h1>

      <motion.div
        className="text-xl md:text-2xl font-body font-light mb-10 min-h-[2.4rem] flex items-center justify-center mt-6"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
      >
        <TypingRole />
      </motion.div>

      {/* Fixed vertical nav sidebar — right side */}
    </motion.div>

    {/* Fixed vertical nav — right edge of viewport, shifted up from center (DESKTOP only) */}
    <motion.nav
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.4, duration: 0.7, ease: "easeOut" }}
      className="fixed right-0 z-50 hidden md:flex flex-col"
      style={{
        top: "calc(50% - 180px)",
        borderRadius: "16px 0 0 16px",
        overflow: "hidden",
        boxShadow: "0 4px 24px hsla(345,30%,60%,0.15)",
        border: "1px solid hsl(var(--border))",
        borderRight: "none",
      }}
      aria-label="Section navigation"
    >
      {navItems.map((item, i) => (
        <React.Fragment key={item.href}>
          {i > 0 && (
            <div
              aria-hidden="true"
              style={{
                height: "1px",
                background: "linear-gradient(to right, hsl(345,70%,84%), hsl(345,60%,90%), hsl(345,70%,84%))",
                opacity: 0.6,
              }}
            />
          )}
          <NavButton item={item} i={i} active={activeSection === item.sectionId} />
        </React.Fragment>
      ))}
    </motion.nav>

    {/* Mobile-only "View" dropdown — replaces the side nav on small screens */}
    <MobileViewMenu items={navItems} activeSection={activeSection} />

    {/* Scroll indicator */}
    <motion.a
      href="#about"
      className="absolute bottom-8 z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, y: [0, 10, 0] }}
      transition={{ opacity: { delay: 2 }, y: { duration: 2, repeat: Infinity } }}
      aria-label="Scroll to About Me"
    >
      <div className="w-6 h-10 rounded-full border-2 border-foreground/20 flex justify-center pt-2">
        <motion.div
          className="w-1.5 h-1.5 rounded-full bg-primary/70"
          animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>
    </motion.a>
  </section>
  );
};

export default Hero;
