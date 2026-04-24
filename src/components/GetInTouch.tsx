import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, Send, CheckCircle2 } from "lucide-react";

/* ── Fixed bottom-left social dock ── */
export const SocialDock = () => (
  <motion.div
    initial={{ opacity: 0, x: -30 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 1.2, type: "spring", stiffness: 100 }}
    className="fixed bottom-6 left-5 z-50 flex flex-col items-center gap-2"
  >
    <span
      className="font-display text-[11px] font-semibold uppercase select-none"
      style={{
        color: "hsl(200, 85%, 52%)",
        writingMode: "vertical-rl",
        transform: "rotate(180deg)",
        letterSpacing: "0.18em",
        marginBottom: "4px",
      }}
    >
      Yuaruel
    </span>

    <div className="w-px h-8 bg-border/60" />

    {/* GitHub */}
    <motion.a
      href="https://github.com/devpulse-star"
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -3, scale: 1.15 }}
      whileTap={{ scale: 0.92 }}
      className="w-9 h-9 rounded-xl flex items-center justify-center"
      style={{
        color: "hsl(220, 14%, 55%)",
        background: "hsla(220,14%,30%,0.08)",
        border: "1px solid hsla(220,14%,30%,0.22)",
      }}
      aria-label="GitHub"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    </motion.a>

    {/* Telegram */}
    <motion.a
      href="https://t.me/blue9sky9"
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -3, scale: 1.15 }}
      whileTap={{ scale: 0.92 }}
      className="w-9 h-9 rounded-xl flex items-center justify-center"
      style={{
        color: "hsl(200, 85%, 52%)",
        background: "hsla(200,85%,52%,0.08)",
        border: "1px solid hsla(200,85%,52%,0.28)",
      }}
      aria-label="Telegram"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    </motion.a>

    {/* Email */}
    <motion.a
      href="mailto:diwadiza118@gmail.com"
      whileHover={{ y: -3, scale: 1.15 }}
      whileTap={{ scale: 0.92 }}
      className="w-9 h-9 rounded-xl flex items-center justify-center"
      style={{
        color: "hsl(340, 75%, 55%)",
        background: "hsla(340,75%,55%,0.08)",
        border: "1px solid hsla(340,75%,55%,0.28)",
      }}
      aria-label="Email"
    >
      <Mail width="18" height="18" />
    </motion.a>

    <div className="w-px h-8 bg-border/60" />
  </motion.div>
);

/* ── Email contact form ── */
const EmailForm = () => {
  const [form, setForm] = useState({ email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.message) return;
    setLoading(true);
    const mailto = `mailto:diwadiza118@gmail.com?subject=Message from ${encodeURIComponent(form.email)}&body=${encodeURIComponent(form.message)}`;
    window.location.href = mailto;
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      setForm({ email: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    }, 800);
  };

  const c = "hsl(340, 75%, 55%)";
  const bg = "hsla(340, 75%, 55%, 0.08)";
  const border = "hsla(340, 75%, 55%, 0.28)";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1, type: "spring", stiffness: 120 }}
      className="spring-card px-7 py-6 w-full"
      style={{ background: bg, borderColor: border }}
    >
      <div className="flex items-center gap-4 mb-5">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
          style={{ background: bg, border: `1.5px solid ${border}`, color: c }}
        >
          <Mail width="28" height="28" />
        </div>
        <div>
          <p className="font-display text-lg font-semibold leading-tight" style={{ color: c }}>Send a Message</p>
          <p className="font-body text-sm text-muted-foreground mt-0.5">diwadiza118@gmail.com</p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-3 py-4 justify-center"
            style={{ color: c }}
          >
            <CheckCircle2 className="w-5 h-5" />
            <span className="font-body text-sm font-medium">Message sent — thank you!</span>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              type="email"
              required
              placeholder="Your email"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              className="w-full rounded-xl px-4 py-2.5 text-sm font-body bg-background/60 border border-border focus:outline-none focus:ring-2 transition-all"
              style={{ "--tw-ring-color": border } as React.CSSProperties}
            />
            <textarea
              required
              rows={4}
              placeholder="Your message..."
              value={form.message}
              onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              className="w-full rounded-xl px-4 py-2.5 text-sm font-body bg-background/60 border border-border focus:outline-none focus:ring-2 transition-all resize-none"
              style={{ "--tw-ring-color": border } as React.CSSProperties}
            />
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-display font-semibold text-white transition-all disabled:opacity-60"
              style={{ background: c }}
            >
              <Send className="w-4 h-4" />
              {loading ? "Opening mail client…" : "Send Message"}
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

/* ── Section ── */
const GetInTouch = () => (
  <section id="contact" className="py-20 px-4 relative">
    <div className="max-w-3xl mx-auto relative z-10">

      <motion.h2
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="text-4xl md:text-5xl section-title text-center mb-3"
      >
        Get In Touch
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-center font-body text-muted-foreground mb-10 text-base"
      >
        Let's connect — reach out on any platform below.
      </motion.p>

      {/* Location + Email info row */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        {[
          { icon: <MapPin className="w-4 h-4 text-primary shrink-0" />, label: "Location", value: "Nagoya, Japan" },
          { icon: <Mail className="w-4 h-4 text-primary shrink-0" />, label: "Email", value: "diwadiza118@gmail.com" },
        ].map((item) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="spring-card flex items-center gap-3 px-5 py-3.5 flex-1"
          >
            {item.icon}
            <div>
              <p className="font-display text-[11px] text-muted-foreground">{item.label}</p>
              <p className="font-body text-sm text-foreground font-medium">{item.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Email form only */}
      <EmailForm />

    </div>
  </section>
);

export default GetInTouch;
