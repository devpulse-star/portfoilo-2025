import { useState, memo, useEffect, useCallback, lazy, Suspense } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

import p11  from "../assets/project1/01.webp";
import p12  from "../assets/project1/02.webp";
import p13  from "../assets/project1/03.png";
import p14  from "../assets/project1/04.jpg";
import p15  from "../assets/project1/05.png";
import p21  from "../assets/project2/03.webp";
import p22  from "../assets/project2/02.png";
import p23  from "../assets/project2/01.png";
import p31  from "../assets/project3/4.webp";
import p32  from "../assets/project3/3.webp";
import p33  from "../assets/project3/2.png";
import p34  from "../assets/project3/1.png";
import p41  from "../assets/project4/01.jpg";
import p42  from "../assets/project4/02.jpg";
import p43  from "../assets/project4/03.jpg";
import p44  from "../assets/project4/04.jpg";
import p51  from "../assets/project5/01.png";
import p52  from "../assets/project5/02.png";
import p53  from "../assets/project5/03.png";
import p54  from "../assets/project5/04.png";
import p61  from "../assets/project6/01.png";
import p62  from "../assets/project6/02.png";
import p63  from "../assets/project6/03.png";
import p71  from "../assets/project7/1.png";
import p72  from "../assets/project7/2.png";
import p73  from "../assets/project7/3.png";
import p74  from "../assets/project7/4.png";

const CDN = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

type Category = "AI" | "Fullstack" | "Mobile" | "WordPress";
type TechTag  = { name: string; icon: string };
type Project  = {
  name: string;
  desc: string;
  cover: string;        // only the thumbnail — loaded on card
  images: string[];     // all images — loaded only when modal opens
  github?: string;
  live?: string;
  category: Category;
  techs: TechTag[];
};

const projects: Project[] = [
  {
    name: "Effect Engine",
    category: "Fullstack",
    cover: p11,
    images: [p11, p12, p13, p14, p15],
    desc: "A production-grade TypeScript framework built on Effect-TS that treats side effects — API calls, database operations, state management — as first-class, composable, fully typed values. Makes complex async workflows easy to reason about, test, and scale without runtime surprises.",
    github: "https://github.com/devpulse-star/effect-engine",
    techs: [
      { name: "TypeScript", icon: `${CDN}/typescript/typescript-original.svg` },
      { name: "Node.js",    icon: `${CDN}/nodejs/nodejs-original.svg` },
      { name: "React",      icon: `${CDN}/react/react-original.svg` },
    ],
  },
  {
    name: "CodeMate AI",
    category: "AI",
    cover: p21,
    images: [p21, p22, p23],
    desc: "A full-stack AI phone agent enabling low-latency, interruptible, near-human voice conversations over real phone calls. Combines LLMs with real-time speech-to-text, TTS, and Twilio telephony — handles interruptions and complex instructions just like a real assistant.",
    github: "https://github.com/devpulse-star/CodeMate-AI",
    techs: [
      { name: "Python",     icon: `${CDN}/python/python-original.svg` },
      { name: "TypeScript", icon: `${CDN}/typescript/typescript-original.svg` },
      { name: "Node.js",    icon: `${CDN}/nodejs/nodejs-original.svg` },
      { name: "Docker",     icon: `${CDN}/docker/docker-original.svg` },
    ],
  },
  {
    name: "Agent Template",
    category: "Fullstack",
    cover: p31,
    images: [p31, p32, p33, p34],
    desc: "A production-ready website starter for creative agencies. Built with Next.js, TypeScript, and Tailwind CSS — ships with user management, contact forms, Stripe checkout, dark mode, and localization out of the box.",
    github: "https://github.com/devpulse-star/template-agency",
    techs: [
      { name: "Next.js",      icon: `${CDN}/nextjs/nextjs-original.svg` },
      { name: "TypeScript",   icon: `${CDN}/typescript/typescript-original.svg` },
      { name: "Tail CSS", icon: `${CDN}/tailwindcss/tailwindcss-original.svg` },
    ],
  },
  {
    name: "NLP Translation Engine",
    category: "Mobile",
    cover: p41,
    images: [p41, p42, p43, p44],
    desc: "A React Native plugin that runs a full Node.js environment inside mobile apps on Android and iOS. A bridge system enables seamless communication between the mobile UI and Node.js runtime, allowing background processing and backend logic directly on-device.",
    github: "https://github.com/devpulse-star/mobile-react-natve",
    techs: [
      { name: "React Native", icon: `${CDN}/react/react-original.svg` },
      { name: "Node.js",      icon: `${CDN}/nodejs/nodejs-original.svg` },
      { name: "TypeScript",   icon: `${CDN}/typescript/typescript-original.svg` },
    ],
  },
  {
    name: "Rent Tokyo",
    category: "Fullstack",
    cover: p51,
    images: [p51, p52, p53, p54],
    desc: "A modern real estate platform simplifying property search in Tokyo. Curated listings for rent, purchase, and short-term stays with advanced filters, real-time updates, and seamless agent communication — especially accessible for international users.",
    github: "https://github.com/devpulse-star/ehousing",
    live: "https://e-housing.jp/",
    techs: [
      { name: "React",        icon: `${CDN}/react/react-original.svg` },
      { name: "Next.js",      icon: `${CDN}/nextjs/nextjs-original.svg` },
      { name: "PostgreSQL",   icon: `${CDN}/postgresql/postgresql-original.svg` },
      { name: "Tail CSS", icon: `${CDN}/tailwindcss/tailwindcss-original.svg` },
    ],
  },
  {
    name: "Vertex Management",
    category: "WordPress",
    cover: p61,
    images: [p61, p62, p63],
    desc: "Corporate website for a Japanese management consulting firm. WordPress CMS with a clean responsive design, company info, services, news, and contact. CDN and cloud hosting ensure fast load times and global accessibility.",
    github: "https://github.com/devpulse-star/vertex-management",
    live: "https://vertex-g.jp/",
    techs: [
      { name: "WordPress",  icon: `${CDN}/wordpress/wordpress-plain.svg` },
      { name: "JavaScript", icon: `${CDN}/javascript/javascript-original.svg` },
    ],
  },
  {
    name: "Stellentit",
    category: "Fullstack",
    cover: p71,
    images: [p71, p72, p73, p74],
    desc: "A full-stack job listing platform — React frontend, Node.js backend, database-backed content. Features browsable job postings, applicant management, and fast accessible job discovery.",
    live: "https://www.stellentit.com/",
    techs: [
      { name: "React",   icon: `${CDN}/react/react-original.svg` },
      { name: "Node.js", icon: `${CDN}/nodejs/nodejs-original.svg` },
      { name: "MongoDB", icon: `${CDN}/mongodb/mongodb-original.svg` },
    ],
  },
];

// ── Helpers ──────────────────────────────────────────────────────────────────
const CATEGORY_STYLE: Record<Category, string> = {
  AI:        "bg-violet-500/15 text-violet-500",
  Fullstack: "bg-primary/15 text-primary",
  Mobile:    "bg-sky-500/15 text-sky-500",
  WordPress: "bg-blue-500/15 text-blue-500",
};

const GH_ICON = (
  <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15" aria-hidden="true">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

// ── Lazy-loaded modal (split into its own chunk) ─────────────────────────────
const ProjectModal = memo(({ project, onClose }: { project: Project; onClose: () => void }) => {
  const [slide, setSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  // Only the current slide image is rendered — others are preloaded via <link rel="preload">
  const [preloaded, setPreloaded] = useState<Set<number>>(new Set([0]));

  const goTo = useCallback((next: number, dir: number) => {
    setDirection(dir);
    setSlide(next);
    setPreloaded((s) => new Set([...s, next]));
  }, []);

  const goNext = useCallback(() => goTo((slide + 1) % project.images.length, 1),  [slide, project.images.length, goTo]);
  const goPrev = useCallback(() => goTo((slide + project.images.length - 1) % project.images.length, -1), [slide, project.images.length, goTo]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  // Preload adjacent slides in the background
  useEffect(() => {
    const next = (slide + 1) % project.images.length;
    const prev = (slide + project.images.length - 1) % project.images.length;
    setPreloaded((s) => new Set([...s, next, prev]));
  }, [slide, project.images.length]);

  return createPortal(
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={project.name}>
      {/* Hidden preload images — only adjacent slides */}
      {project.images.map((src, i) =>
        preloaded.has(i) && i !== slide ? (
          <img key={i} src={src} alt="" aria-hidden="true"
            style={{ position: "absolute", width: 1, height: 1, opacity: 0, pointerEvents: "none" }} />
        ) : null
      )}

      <div className="modal-panel spring-card" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex justify-between items-start mb-4 gap-3">
          <div>
            <span className={`text-[10px] font-body px-2 py-0.5 rounded-full inline-block mb-1.5 ${CATEGORY_STYLE[project.category]}`}>
              {project.category}
            </span>
            <h3 className="text-2xl font-display text-foreground leading-tight">{project.name}</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-secondary shrink-0 mt-1" aria-label="Close">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Carousel — only renders the active slide */}
        <div className="relative rounded-lg overflow-hidden mb-4 bg-secondary" style={{ height: 256 }}>
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.img
              key={slide}
              src={project.images[slide]}
              alt={`${project.name} screenshot ${slide + 1}`}
              className="w-full h-64 object-cover absolute inset-0"
              width={640} height={256}
              custom={direction}
              initial={{ x: direction * 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction * -40, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
            />
          </AnimatePresence>
          {project.images.length > 1 && (
            <>
              <button onClick={goPrev}
                className="absolute left-2 top-1/2 -translate-y-1/2 p-1 rounded-full bg-black/40 hover:bg-black/60 transition z-10" aria-label="Previous">
                <ChevronLeft className="w-5 h-5 text-white" />
              </button>
              <button onClick={goNext}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-full bg-black/40 hover:bg-black/60 transition z-10" aria-label="Next">
                <ChevronRight className="w-5 h-5 text-white" />
              </button>
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                {project.images.map((_, i) => (
                  <button key={i} onClick={() => goTo(i, i > slide ? 1 : -1)}
                    aria-label={`Image ${i + 1}`}
                    className={`w-1.5 h-1.5 rounded-full transition-all ${i === slide ? "bg-white scale-125" : "bg-white/50"}`} />
                ))}
              </div>
            </>
          )}
        </div>

        <p className="font-body text-foreground/85 text-sm mb-4 leading-relaxed">{project.desc}</p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.techs.map((t) => (
            <span key={t.name}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary text-foreground/80 font-body text-xs font-medium border border-border">
              <img src={t.icon} alt={t.name} width={13} height={13} className="object-contain"
                onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} />
              {t.name}
            </span>
          ))}
        </div>

        <div className="flex gap-3">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-foreground font-body text-sm hover:bg-secondary/80 transition">
              {GH_ICON} GitHub
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground font-body text-sm hover:opacity-90 transition">
              <ExternalLink className="w-4 h-4" /> Live Demo
            </a>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
});
ProjectModal.displayName = "ProjectModal";

// ── Card — only renders the cover image ─────────────────────────────────────
const ProjectCard = memo(({ project, onClick }: { project: Project; onClick: () => void }) => (
  <div
    className="proj-card spring-card overflow-hidden flex flex-col"
    onClick={onClick}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => e.key === "Enter" && onClick()}
    aria-label={`Open ${project.name}`}
  >
    <div className="overflow-hidden shrink-0 bg-secondary">
      <img
        src={project.cover}
        alt={project.name}
        className="w-full h-44 object-cover transition-transform duration-500 hover:scale-105"
        loading="lazy"
        decoding="async"
        width={640}
        height={176}
        draggable={false}
      />
    </div>
    <div className="p-4 flex flex-col flex-1">
      <span className={`text-[10px] font-body px-2 py-0.5 rounded-full mb-2 inline-block w-fit ${CATEGORY_STYLE[project.category]}`}>
        {project.category}
      </span>
      <h3 className="font-display text-foreground text-base mb-3">{project.name}</h3>
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {project.techs.map((t) => (
          <span key={t.name}
            className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary/70 border border-border text-foreground/70 font-body text-[11px]">
            <img src={t.icon} alt={t.name} width={12} height={12} className="object-contain"
              onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} />
            {t.name}
          </span>
        ))}
      </div>
    </div>
  </div>
));
ProjectCard.displayName = "ProjectCard";

// ── Section ──────────────────────────────────────────────────────────────────
type Filter = "All" | Category;
const FILTERS: Filter[] = ["All", "AI", "Fullstack", "Mobile", "WordPress"];

const Projects = () => {
  const [selected, setSelected] = useState<Project | null>(null);
  const [filter, setFilter]     = useState<Filter>("All");

  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const open    = useCallback((p: Project) => setSelected(p), []);
  const close   = useCallback(() => setSelected(null), []);

  return (
    <section id="projects" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-4xl md:text-5xl section-title text-center mb-8"
        >
          Projects
        </motion.h2>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {FILTERS.map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full font-body text-sm transition-all duration-200 ${
                filter === f
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
              }`}>
              {f === "All" ? "View All" : f}
            </button>
          ))}
        </div>

        {/* Grid — no `layout` prop to avoid expensive Framer layout animations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.2 }}
              >
                <ProjectCard project={project} onClick={() => open(project)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal only mounts when a project is selected */}
      {selected && <ProjectModal project={selected} onClose={close} />}
    </section>
  );
};

export default Projects;
