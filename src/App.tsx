import * as React from "react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronUp } from "lucide-react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import Hero from "./components/Hero";
import AboutMe from "./components/AboutMe";
import Experience from "./components/Experience";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Education from "./components/Education";
import ClientFeedback from "./components/ClientFeedback";
import GetInTouch, { SocialDock } from "./components/GetInTouch";
import CustomCursor from "./components/CustomCursor";
import Chatbot from "./components/Chatbot";
import LoadingScreen from "./components/LoadingScreen";
import ThemeToggle from "./components/ThemeToggle";
import ThemeTransition from "./components/ThemeTransition";
import { PageBackground } from "./components/AnimatedBackground";
import { ClickBlossomEffect } from "./components/ClickBlossomEffect";
import { ThemeProvider, useTheme } from "./components/ThemeProvider";
import { TooltipProvider } from "./components/ui/tooltip";
import { Toaster } from "./components/ui/toaster";
import { Toaster as Sonner } from "./components/ui/sonner";
const springHero = "/spring-hero.jpg";
const springHeroNight = "/spring-hero-night.jpg";

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card/80 text-foreground shadow-lg backdrop-blur-sm transition-colors hover:bg-primary hover:text-primary-foreground"
          aria-label="Scroll to top"
        >
          <ChevronUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

function PortfolioPage() {
  const [loaded, setLoaded] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <>
      {!loaded && <LoadingScreen onDone={() => setLoaded(true)} />}
      <ClickBlossomEffect />
      <div className="relative bg-background">
        <CustomCursor />
        <ThemeToggle />
        <ThemeTransition />
        <ScrollToTop />
        <SocialDock />
        <Hero />

        <div className="relative">
          <PageBackground />
          <AboutMe />
          <Experience />
          <TechStack />
          <Projects />
          <Education />
          <ClientFeedback />
          <GetInTouch />
        </div>

        <div className="relative w-full overflow-hidden">
          <div
            className="absolute inset-x-0 top-0 z-10 h-32"
            style={{ background: "linear-gradient(to bottom, hsl(var(--background)), transparent)" }}
          />
          <img
            src={isDark ? springHeroNight : springHero}
            alt="Cherry blossoms and Mount Fuji"
            className="h-72 w-full object-cover object-top opacity-60"
            loading="lazy"
            width={1920}
            height={1080}
          />
          <div
            className="absolute inset-x-0 bottom-0 z-10 h-20"
            style={{ background: "linear-gradient(to top, hsl(var(--background)), transparent)" }}
          />
        </div>

        <Chatbot />
        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative bg-background py-8 text-center font-body text-sm text-muted-foreground"
        >
          <p>© 2025 Mizuki</p>
        </motion.footer>
      </div>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <PortfolioPage />
        <SpeedInsights />
      </TooltipProvider>
    </ThemeProvider>
  );
}