import { motion } from "framer-motion";

const experiences = [
  {
    period: "Feb 2025 - Sep 2025",
    duration: "7 months, 2 days",
    title: "Full-Stack and AI Developer",
    company: "Self-Employed",
    location: "Remote, Japan",
    bullets: [
      "Delivered advanced full-stack platforms integrated with AI, building scalable applications with Next.js, Nest.js, React Native, and TypeScript on serverless cloud architectures.",
      "Created AI-powered chatbots, recommendation engines, and automation systems with Python and NLP frameworks.",
      "Helped businesses deploy practical AI solutions that improved user experience and operational efficiency.",
    ],
  },
  {
    period: "Feb 2024 - Oct 2024",
    duration: "8 months, 2 days",
    title: "Game and Simulation Developer",
    company: "Freelance / Self-Employed",
    location: "Remote, Japan",
    bullets: [
      "Designed interactive simulations and training modules with Unity 3D.",
      "Delivered gamified educational tools for e-learning clients, making lessons more engaging and effective.",
      "Worked with professional organizations to create immersive training scenarios, balancing creativity with technical precision.",
    ],
  },
  {
    period: "Apr 2023 - Aug 2024",
    duration: "1 year, 4 months",
    title: "Mobile App and Full-Stack Developer",
    company: "Freelance / Self-Employed",
    location: "Remote, Japan",
    bullets: [
      "Built mobile apps with React Native for startups and enterprises, including a fitness tracker app praised for its smooth UX and motivational notifications.",
      "Combined frontend and backend expertise using Next.js and Nest.js to deliver scalable e-commerce platforms capable of handling thousands of daily users.",
    ],
  },
  {
    period: "Sep 2022 - Jan 2023",
    duration: "4 months, 1 day",
    title: "Data Scraping and Automation Specialist",
    company: "Freelance",
    location: "Remote, Japan",
    bullets: [
      "Created advanced data extraction pipelines with Python and Node.js.",
      "Developed tools to collect real-time sports statistics, e-commerce prices, and competitor insights.",
      "Automated client reporting systems, reducing manual workloads and providing faster, data-driven decision-making.",
    ],
  },
];

const Experience = () => (
  <section id="experience" className="py-20 px-4 relative">
    <div className="max-w-4xl mx-auto relative z-10">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl section-title text-center mb-12"
      >
        Experience
      </motion.h2>
      <div className="relative">
        <motion.div
          className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          style={{ transformOrigin: "top" }}
        />
        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            className={`relative mb-10 pl-10 md:pl-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-10" : "md:ml-auto md:pl-10"}`}
          >
            <motion.div
              className="absolute left-2 md:left-auto top-2 w-4 h-4 rounded-full bg-primary border-4 border-background z-10"
              style={i % 2 === 0 ? { right: "-8px" } : { left: "-8px" }}
            />
            <div className="spring-card p-6">
              <span className="text-sm font-body text-muted-foreground">
                {exp.period} · {exp.duration}
              </span>
              <h3 className="text-xl font-display text-foreground mt-1">{exp.title}</h3>
              <p className="text-sm font-body text-primary">{exp.company} · {exp.location}</p>
              <ul className="mt-3 space-y-2">
                {exp.bullets.map((b, j) => (
                  <motion.li
                    key={j}
                    className="text-sm font-body text-foreground flex gap-2"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + j * 0.1 }}
                  >
                    <span className="text-primary mt-1">—</span><span>{b}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
