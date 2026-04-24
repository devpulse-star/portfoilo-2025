import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Code2, Layout, Database, Smartphone, Globe, Palette, X } from "lucide-react";

type Skill = {
  name: string;
  stars: number;
  icon: string;
  description: string;
  master?: boolean;
};

type Category = {
  category: string;
  icon: React.ElementType;
  skills: Skill[];
};

const CDN = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

const skillCategories: Category[] = [
  {
    category: "Languages & Core",
    icon: Code2,
    skills: [
      { name: "TypeScript", stars: 5, icon: `${CDN}/typescript/typescript-original.svg`, description: "My primary language for all frontend and backend projects. I use it to enforce strict typing across React apps and Node.js APIs, catching bugs at compile time before they reach production." },
      { name: "Python", stars: 4, icon: `${CDN}/python/python-original.svg`, description: "Used for scripting, automation, and backend services. I leverage Python for data processing, REST APIs with FastAPI/Flask, and machine learning experiments." },
      { name: "C#", stars: 4, icon: `${CDN}/csharp/csharp-original.svg`, description: "Used for Unity game prototypes and .NET backend services. I leverage C# for performance-critical logic and cross-platform desktop tooling." },
      { name: "C++", stars: 4, icon: `${CDN}/cplusplus/cplusplus-original.svg`, description: "Applied in graphics programming and native plugin development. I use C++ when raw performance matters — rendering pipelines, image processing, and WebAssembly modules." },
    ],
  },
  {
    category: "Frontend",
    icon: Layout,
    skills: [
      { name: "React", stars: 5, icon: `${CDN}/react/react-original.svg`, description: "My go-to UI library. I build component-driven interfaces with hooks, context, and custom abstractions — always with accessibility and performance in mind." },
      { name: "Next.js", stars: 5, icon: `${CDN}/nextjs/nextjs-original.svg`, description: "Used for production web apps requiring SSR, SSG, or ISR. I rely on Next.js for SEO-critical sites, portfolio projects, and client dashboards." },
      { name: "Tailwind CSS", stars: 5, icon: `${CDN}/tailwindcss/tailwindcss-original.svg`, description: "My styling system of choice. I use utility-first classes to build consistent, responsive UIs rapidly without context-switching between CSS files." },
      { name: "Framer Motion", stars: 4, icon: `${CDN}/framermotion/framermotion-original.svg`, description: "My animation library for React. I use it for page transitions, micro-interactions, and gesture-driven UI — the engine behind most of the motion on this portfolio." },
    ],
  },
  {
    category: "Mobile & CMS",
    icon: Smartphone,
    skills: [
      { name: "React Native", stars: 5, icon: `${CDN}/react/react-original.svg`, description: "I build cross-platform iOS and Android apps sharing logic with my React web codebase. Used for client apps, portfolio showcases, and internal tools." },
      { name: "WordPress", stars: 5, master: true, icon: `${CDN}/wordpress/wordpress-plain.svg`, description: "I develop custom themes and plugins for clients who need a manageable CMS. I integrate WordPress as a headless backend with React frontends via REST API." },
      { name: "Expo", stars: 4, icon: `${CDN}/expo/expo-original.svg`, description: "My preferred React Native toolchain for rapid mobile prototyping. Expo Go lets clients preview builds instantly without native setup." },
      { name: "Swift", stars: 3, icon: `${CDN}/swift/swift-original.svg`, description: "Used for native iOS features that React Native can't reach — custom camera, ARKit, and HealthKit integrations in client projects." },
    ],
  },
  {
    category: "Backend & Database",
    icon: Database,
    skills: [
      { name: "Node.js", stars: 4, icon: `${CDN}/nodejs/nodejs-original.svg`, description: "I build REST and GraphQL APIs with Node.js, sharing TypeScript types between frontend and backend for end-to-end type safety." },
      { name: "PostgreSQL", stars: 4, icon: `${CDN}/postgresql/postgresql-original.svg`, description: "My relational database of choice for structured data. I design normalized schemas, write complex queries, and use it with Prisma or Drizzle ORM." },
      { name: "MongoDB", stars: 4, icon: `${CDN}/mongodb/mongodb-original.svg`, description: "Used for flexible, document-based data models — CMS content, user-generated data, and real-time features where schema flexibility is valuable." },
      { name: "Redis", stars: 3, icon: `${CDN}/redis/redis-original.svg`, description: "Used for caching, session storage, and pub/sub messaging in high-traffic apps. Dramatically reduces database load on read-heavy endpoints." },
    ],
  },
  {
    category: "Web & APIs",
    icon: Globe,
    skills: [
      { name: "REST API", stars: 5, icon: `${CDN}/fastapi/fastapi-original.svg`, description: "I design and consume RESTful APIs daily — from third-party integrations to my own backend services. I follow resource-oriented conventions and proper HTTP semantics." },
      { name: "GraphQL", stars: 4, icon: `${CDN}/graphql/graphql-plain.svg`, description: "Used in projects where clients need flexible data fetching. I implement GraphQL with Apollo or tRPC to reduce over-fetching and simplify frontend data logic." },
      { name: "Docker", stars: 4, icon: `${CDN}/docker/docker-original.svg`, description: "I containerize apps for consistent dev and production environments. Docker Compose lets me spin up full stacks locally and deploy reliably to any cloud." },
      { name: "GitHub Actions", stars: 4, icon: `${CDN}/github/github-original.svg`, description: "I automate CI/CD pipelines — running tests, building Docker images, and deploying to staging or production on every push to main." },
    ],
  },
  {
    category: "Design",
    icon: Palette,
    skills: [
      { name: "Figma", stars: 5, icon: `${CDN}/figma/figma-original.svg`, description: "My primary design tool. I create wireframes, high-fidelity mockups, and interactive prototypes — then hand off design tokens directly to my React components." },
      { name: "UI / UX Design", stars: 5, master: true, icon: `${CDN}/xd/xd-plain.svg`, description: "As a designer-developer, I own the full product experience. I conduct user research, define information architecture, and craft interfaces that are both beautiful and intuitive." },
      { name: "Adobe Illustrator", stars: 4, icon: `${CDN}/illustrator/illustrator-plain.svg`, description: "Used for vector illustration, icon design, and brand identity work. I create SVG assets that integrate seamlessly into web and mobile projects." },
      { name: "Motion Design", stars: 4, icon: `${CDN}/aftereffects/aftereffects-original.svg`, description: "I design micro-interactions and page transitions using Framer Motion and CSS animations — adding life to interfaces without sacrificing performance." },
    ],
  },
];

// All cards share the same fixed height (tallest = 4 skills)
const CARD_HEIGHT = 68 + 4 * 56 + 28 + 40; // 360px

// Glowing star SVG for "mastered" 5th petal
const GlowingStar = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"
    style={{ animation: "starPulse 1.4s ease-in-out infinite" }}
  >
    <defs>
      <style>{`
        @keyframes starPulse {
          0%, 100% {
            filter:
              drop-shadow(0 0 4px hsl(35,100%,55%))
              drop-shadow(0 0 10px hsl(35,100%,50%))
              drop-shadow(0 0 20px hsl(20,100%,45%));
          }
          50% {
            filter:
              drop-shadow(0 0 8px hsl(45,100%,65%))
              drop-shadow(0 0 18px hsl(35,100%,55%))
              drop-shadow(0 0 35px hsl(20,100%,50%));
          }
        }
      `}</style>
      <radialGradient id="starGrad" cx="40%" cy="35%" r="65%">
        <stop offset="0%"   stopColor="hsl(42,100%,62%)" />
        <stop offset="55%"  stopColor="hsl(30,100%,50%)" />
        <stop offset="100%" stopColor="hsl(15,100%,40%)" />
      </radialGradient>
    </defs>
    <polygon
      points="12,2 14.9,8.6 22,9.3 17,14 18.5,21 12,17.5 5.5,21 7,14 2,9.3 9.1,8.6"
      fill="url(#starGrad)"
      stroke="hsl(45,100%,75%)"
      strokeWidth="0.7"
      strokeLinejoin="round"
    />
  </svg>
);

const Blossom = ({ filled }: { filled: boolean }) => (
  <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
    <g transform="translate(12 12)">
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy="-5.5" rx="3.2" ry="4.8" transform={`rotate(${a})`}
          fill={filled ? "hsl(345, 70%, 84%)" : "hsla(0, 0%, 60%, 0.15)"}
          stroke={filled ? "hsl(345, 55%, 65%)" : "hsla(0, 0%, 50%, 0.25)"}
          strokeWidth="0.5" />
      ))}
      <circle r="1.3" fill={filled ? "hsl(290, 85%, 68%)" : "hsla(0, 0%, 60%, 0.2)"} />
    </g>
  </svg>
);

// Skills that get a glowing star on the 5th petal
const STAR_SKILLS = new Set(["TypeScript", "Next.js", "WordPress", "UI / UX Design"]);

const StarRating = ({ stars, name }: { stars: number; name: string }) => (
  <div className="flex gap-0.5 items-center" aria-label={`${stars} out of 5`}>
    {Array.from({ length: 5 }).map((_, i) => {
      const filled = i < stars;
      if (i === 4 && filled && STAR_SKILLS.has(name)) {
        return <GlowingStar key={i} />;
      }
      return <Blossom key={i} filled={filled} />;
    })}
  </div>
);

const CardFront = ({ cat, onSkillClick }: { cat: Category; onSkillClick: (n: string) => void }) => {
  const Icon = cat.icon;
  return (
    <div className="absolute inset-0 p-5 flex flex-col" style={{ backfaceVisibility: "hidden" }}>
      <div className="flex items-center gap-3 mb-4 shrink-0">
        <div className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center text-primary shrink-0">
          <Icon className="w-4 h-4" />
        </div>
        <h3 className="text-base font-display text-foreground leading-tight">{cat.category}</h3>
      </div>
      <ul className="flex flex-col flex-1 gap-0">
        {cat.skills.map((skill) => (
          <li key={skill.name} className="flex-1 flex items-center">
            <button
              onClick={() => onSkillClick(skill.name)}
              className="w-full flex justify-between items-center group hover:bg-primary/5 rounded-lg px-2 py-1 transition-colors"
              aria-label={`View details for ${skill.name}`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <img src={skill.icon} alt={skill.name} width={22} height={22}
                  className="object-contain shrink-0"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} />
                <span className="text-[15px] font-body font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                  {skill.name}
                </span>
              </div>
              <StarRating stars={skill.stars} name={skill.name} />
            </button>
          </li>
        ))}
      </ul>
      <p className="text-[10px] text-muted-foreground/40 text-center pt-2 shrink-0 font-body">
        tap a skill to learn more
      </p>
    </div>
  );
};

const CardBack = ({ skill, onClose }: { skill: Skill; onClose: () => void }) => (
  <div className="absolute inset-0 p-6 flex flex-col"
    style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
    <div className="flex items-start justify-between gap-3 mb-4">
      <div className="flex items-center gap-3">
        <img src={skill.icon} alt={skill.name} width={38} height={38} className="object-contain"
          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} />
        <div>
          <h3 className="text-base font-display font-bold text-primary leading-tight">{skill.name}</h3>
          <StarRating stars={skill.stars} name={skill.name} />
        </div>
      </div>
      <button onClick={onClose} aria-label="Flip back"
        className="text-muted-foreground hover:text-foreground transition-colors mt-0.5 shrink-0">
        <X className="w-4 h-4" />
      </button>
    </div>
    <p className="text-[15px] font-body text-foreground/80 leading-relaxed flex-1">
      {skill.description}
    </p>
    <p className="text-[10px] text-muted-foreground/40 text-center mt-3 font-body">
      click × or anywhere outside to go back
    </p>
  </div>
);

const TechStack = () => {
  const [flippedCard, setFlippedCard] = useState<Record<number, string | null>>({});
  const sectionRef = useRef<HTMLElement>(null);

  const flip = (ci: number, skillName: string) =>
    setFlippedCard((prev) => ({ ...prev, [ci]: skillName }));

  const unflip = (ci: number) =>
    setFlippedCard((prev) => ({ ...prev, [ci]: null }));

  const unflipAll = () =>
    setFlippedCard({});

  // Click outside any flipped card → unflip all
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const anyFlipped = Object.values(flippedCard).some(Boolean);
      if (!anyFlipped) return;
      const section = sectionRef.current;
      if (!section) return;
      // If click is outside the section entirely, unflip
      if (!section.contains(e.target as Node)) {
        unflipAll();
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [flippedCard]);

  return (
    <section id="techstack" ref={sectionRef} className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl section-title text-center mb-12"
        >
          Tech Stack
        </motion.h2>

        {/* Click backdrop — covers the section when any card is flipped */}
        {Object.values(flippedCard).some(Boolean) && (
          <div
            className="absolute inset-0 z-0"
            onMouseDown={unflipAll}
            aria-hidden="true"
          />
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
          {skillCategories.map((cat, ci) => {
            const activeSkillName = flippedCard[ci] ?? null;
            const activeSkill = cat.skills.find((s) => s.name === activeSkillName) ?? null;
            const isFlipped = activeSkill !== null;

            return (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: ci * 0.08, type: "spring", stiffness: 100 }}
                style={{ perspective: "1200px", height: CARD_HEIGHT }}
                // Clicking a different card while one is flipped → unflip others
                onMouseDown={(e) => {
                  e.stopPropagation();
                  // unflip all OTHER cards
                  setFlippedCard((prev) => {
                    const next: Record<number, string | null> = {};
                    Object.keys(prev).forEach((k) => {
                      next[Number(k)] = Number(k) === ci ? prev[Number(k)] : null;
                    });
                    return next;
                  });
                }}
              >
                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.55, type: "spring", stiffness: 80, damping: 14 }}
                  style={{
                    transformStyle: "preserve-3d",
                    position: "relative",
                    height: "100%",
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)",
                    boxShadow: "0 1px 3px hsla(345,30%,70%,0.08), 0 8px 24px hsla(345,30%,70%,0.06)",
                    // NO overflow:hidden — it clips the back face
                  }}
                >
                  {/* Sakura branch decoration — clipped inside front face only */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute rounded-[var(--radius)] overflow-hidden"
                    style={{
                      inset: 0,
                      zIndex: 0,
                      backfaceVisibility: "hidden",
                    }}
                  >
                    <div style={{
                      position: "absolute", top: -28, right: -28, width: 170, height: 170,
                      backgroundImage: "var(--sakura-branch-url, none)",
                      backgroundSize: "contain", backgroundRepeat: "no-repeat",
                      backgroundPosition: "top right",
                      opacity: "var(--card-floral-opacity)" as unknown as number,
                      transform: "rotate(15deg)",
                    }} />
                  </div>
                  <CardFront cat={cat} onSkillClick={(name) => {
                    // clicking a skill while already flipped to a different skill → swap
                    flip(ci, name);
                  }} />
                  {activeSkill
                    ? <CardBack skill={activeSkill} onClose={() => unflip(ci)} />
                    : <div className="absolute inset-0"
                        style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }} />
                  }
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
