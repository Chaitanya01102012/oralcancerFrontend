"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  Brain,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  FileText,
  History,
  ImagePlus,
  LayoutDashboard,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  Users,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { LinkButton } from "@/components/link-button";
import { TransformSection } from "@/components/transform-section";

/* ─── Animation variants ─────────────────────────────────── */
const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55 },
};

const stagger = (i: number) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { delay: i * 0.08, duration: 0.45 },
});

/* ─── Data ───────────────────────────────────────────────── */
const comparisonRows = [
  { feature: "Result Speed",   traditional: "24–72 hrs (lab turnaround)",      oralcare: "Instant AI inference" },
  { feature: "Consistency",    traditional: "Varies by clinician experience",   oralcare: "Standardised AI scoring every time" },
  { feature: "Documentation",  traditional: "Manual, prone to error",           oralcare: "Auto-generated structured PDF report" },
  { feature: "Accessibility",  traditional: "Requires on-site specialist",      oralcare: "Available anywhere, anytime" },
  { feature: "Cost",           traditional: "High — lab fees + specialist",     oralcare: "Low-cost software subscription" },
  { feature: "Audit Trail",    traditional: "Paper-based or fragmented",        oralcare: "Searchable digital history per user" },
];

const features = [
  { icon: Lock,            title: "Secure Authentication",  text: "JWT-based access with refresh token handling keeps patient data protected." },
  { icon: History,         title: "Diagnostic History",     text: "Full searchable records and a real-time dashboard view of all past screenings." },
  { icon: FileText,        title: "PDF Report Delivery",    text: "Downloadable professional-grade reports generated instantly after analysis." },
  { icon: Brain,           title: "AI-Powered Analysis",    text: "6-class oral lesion classification with calibrated probability distributions." },
  { icon: ImagePlus,       title: "Image Upload",           text: "Drag & drop oral imagery with instant pre-processing and quality checks." },
  { icon: Zap,             title: "Severity Guidance",      text: "Structured severity scoring helps clinicians prioritise follow-up care." },
  { icon: Users,           title: "Multi-User Support",     text: "Role-based access control built for clinic teams of any size." },
  { icon: LayoutDashboard, title: "Analytics Dashboard",    text: "Track screening trends over time to spot patterns and improve outcomes." },
];

const steps = [
  { icon: ClipboardList, title: "Patient Info",      text: "Capture clinical context and patient details before scanning." },
  { icon: Activity,      title: "Upload Image",      text: "Drag & drop high-resolution oral imagery into the platform." },
  { icon: Sparkles,      title: "AI Analysis",       text: "Our model runs secure inference across 6 lesion classes in seconds." },
  { icon: CheckCircle2,  title: "Download Report",   text: "Review structured insights and export a clinician-ready PDF report." },
];

const faqs = [
  {
    q: "Is this a final medical diagnosis?",
    a: "No. OralCare AI provides AI-assisted screening support only. All results must be reviewed and confirmed by a qualified clinician before any clinical decision is made.",
  },
  {
    q: "Who can access my diagnostics?",
    a: "Only the authenticated account that created a diagnostic can access it. All records are scoped to individual user identity.",
  },
  {
    q: "Can I download reports later?",
    a: "Yes. Each diagnostic session stores a report that can be retrieved and downloaded from the dashboard or full records page at any time.",
  },
  {
    q: "What types of oral lesions can the AI detect?",
    a: "The model classifies images into 6 categories covering common oral pathologies including potentially malignant and benign lesions, helping guide clinical triage.",
  },
  {
    q: "Is the platform secure and privacy-compliant?",
    a: "Yes. We use encrypted storage, JWT authentication, and a HIPAA-minded design approach. No patient images are used for model training without explicit consent.",
  },
];

/* ─── FAQ Item ───────────────────────────────────────────── */
function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      {...stagger(index)}
      className="overflow-hidden rounded-2xl border border-[#d9e5eb] bg-[#ffffff]"
    >
      <button
        className="flex w-full items-center justify-between px-6 py-5 text-left"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="font-medium text-[#062364]">{q}</span>
        <ChevronDown
          className={`h-5 w-5 flex-shrink-0 text-[#58718c] transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="border-t border-[#d9e5eb] px-6 py-5 text-sm leading-relaxed text-[#36516d]">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ─── Page ───────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#ffffff]">
      <Navbar />

      {/* ── Hero ────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-[#d9e5eb]">
        {/* Background glows */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,153,179,0.12)_0%,_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(6,35,100,0.08)_0%,_transparent_60%)]" />

        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-32">
          {/* Left — text */}
          <motion.div {...fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0099b3]/30 bg-[#0099b3]/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#0099b3]">
              <Sparkles className="h-3 w-3" />
              OralCare AI · Early Access
            </span>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-[#062364] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
              Clinical-grade oral lesion screening,{" "}
              <span className="bg-gradient-to-r from-[#0099b3] to-[#062364] bg-clip-text text-transparent">
                powered by AI.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#36516d]">
              Upload an oral image, receive structured diagnostic insights across 6 lesion classes, and download
              professional PDF reports — designed for modern healthcare teams.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton
                href="/login"
                size="lg"
                className="bg-[#0099b3] text-[#ffffff] shadow-lg shadow-[#0099b3]/20 hover:bg-[#007d96]"
              >
                Start Diagnosis
              </LinkButton>
              <LinkButton
                href="/#how-it-works"
                size="lg"
                variant="outline"
                className="border-[#d9e5eb] bg-transparent text-[#062364] hover:bg-[#ffffff] hover:text-[#062364]"
              >
                See How It Works
              </LinkButton>
            </div>
            <p className="mt-6 text-xs text-[#58718c]">
              For screening assistance only. All results require clinician review.
            </p>
          </motion.div>

          {/* Right — visual card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative min-h-80 rounded-3xl border border-[#0099b3]/20 bg-gradient-to-br from-[#e8f5f7] via-[#f5fbfc] to-[#ffffff] p-8 text-[#062364] shadow-2xl shadow-black/40"
          >
            <div className="absolute right-6 top-6 h-24 w-24 rounded-full bg-[#0099b3]/10 blur-2xl" />
            <div className="absolute bottom-8 left-8 h-16 w-16 rounded-full bg-[#062364]/10 blur-xl" />

            <ShieldCheck className="relative mb-5 h-10 w-10 text-[#0099b3] opacity-90" />
            <p className="relative text-2xl font-bold leading-snug text-[#062364]">Trusted screening assistance for every clinic</p>
            <p className="relative mt-3 max-w-sm text-[#36516d]">
              Probability distributions, severity guidance, and PDF reports — ready for clinical review workflows.
            </p>

            <div className="relative mt-10 grid grid-cols-3 gap-3 text-center">
              {[
                ["6", "Lesion classes"],
                ["PDF", "Auto-reports"],
                ["<2s", "Inference time"],
                
              ].map(([a, b]) => (
                <div key={a} className="rounded-2xl border border-[#0099b3]/15 bg-[#0099b3]/10 px-3 py-4 backdrop-blur-sm">
                  <p className="text-lg font-bold text-[#0099b3]">{a}</p>
                  <p className="text-xs text-[#58718c]">{b}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Transform Section ──────────────────────────────── */}
      <TransformSection />

      {/* ── How It Works ─────────────────────────────────────── */}
      <section id="how-it-works" className="border-b border-[#d9e5eb] bg-[#ffffff] py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div {...fadeUp} className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0099b3]">The Workflow</p>
            <h2 className="mt-3 text-3xl font-bold text-[#062364] sm:text-4xl">How It Works</h2>
            <p className="mt-4 text-lg text-[#36516d]">
              A focused four-step journey from patient intake to downloadable clinical report.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <motion.div
                key={title}
                {...stagger(i)}
                className="group relative rounded-2xl border border-[#d9e5eb] bg-[#ffffff] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0099b3]/40 hover:shadow-[0_8px_30px_rgba(0,153,179,0.08)]"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0099b3]/10 transition-colors group-hover:bg-[#0099b3]/20">
                  <Icon className="h-6 w-6 text-[#0099b3]" />
                </div>
                <span className="absolute right-5 top-5 text-4xl font-black text-[#062364]/5 select-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-semibold text-[#062364]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#58718c]">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Comparison Table ─────────────────────────────────── */}
      <section id="comparison" className="py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div {...fadeUp} className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0099b3]">Why OralCare AI</p>
            <h2 className="mt-3 text-3xl font-bold text-[#062364] sm:text-4xl">
              Traditional screening wasn&apos;t built for speed.
            </h2>
            <p className="mt-4 text-lg text-[#36516d]">
              Modern clinics deserve modern tools. See how OralCare AI compares to the traditional screening workflow.
            </p>
          </motion.div>

          <motion.div {...fadeUp} className="mt-12 overflow-hidden rounded-3xl border border-[#d9e5eb]">
            {/* Header */}
            <div className="grid grid-cols-3 border-b border-[#d9e5eb]">
              <div className="bg-[#ffffff] px-6 py-5 text-sm font-semibold text-[#58718c]">Feature</div>
              <div className="border-x border-[#d9e5eb] bg-[#ffffff] px-6 py-5 text-sm font-semibold text-[#36516d]">Traditional Screening</div>
              <div className="bg-[#e8f5f7] px-6 py-5 text-sm font-bold text-[#0099b3]">OralCare AI</div>
            </div>

            {/* Rows */}
            {comparisonRows.map((row, i) => (
              <div
                key={row.feature}
                className={`grid grid-cols-3 border-b border-[#d9e5eb] last:border-0 ${
                  i % 2 === 0 ? "bg-[#ffffff]" : "bg-[#ffffff]/50"
                }`}
              >
                <div className="px-6 py-4 text-sm font-medium text-[#29445f]">{row.feature}</div>
                <div className="flex items-center gap-2 border-x border-[#d9e5eb] px-6 py-4 text-sm text-[#58718c]">
                  <X className="h-4 w-4 flex-shrink-0 text-[#e05555]" />
                  {row.traditional}
                </div>
                <div className="flex items-center gap-2 bg-[#0099b3]/5 px-6 py-4 text-sm font-medium text-[#29445f]">
                  <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-[#0099b3]" />
                  {row.oralcare}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Features Grid ────────────────────────────────────── */}
      <section id="features" className="border-y border-[#d9e5eb] bg-[#ffffff] py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div {...fadeUp} className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0099b3]">Platform Features</p>
              <h2 className="mt-3 text-3xl font-bold text-[#062364] sm:text-4xl">
                A complete oral cancer screening platform.
              </h2>
              <p className="mt-4 text-lg text-[#36516d]">
                Built for clarity, speed, and clinical trust — everything your team needs, nothing it doesn&apos;t.
              </p>
            </div>
            <LinkButton
              href="/login"
              className="shrink-0 bg-[#0099b3] text-[#ffffff] hover:bg-[#007d96]"
            >
              Start Diagnosis
            </LinkButton>
          </motion.div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, text }, i) => (
              <motion.div
                key={title}
                {...stagger(i)}
                className="group rounded-2xl border border-[#d9e5eb] bg-[#ffffff] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#0099b3]/40 hover:shadow-[0_8px_30px_rgba(0,153,179,0.08)]"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0099b3]/10 transition-colors group-hover:bg-[#0099b3]/20">
                  <Icon className="h-5 w-5 text-[#0099b3]" />
                </div>
                <h3 className="font-semibold text-[#062364]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#58718c]">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission / CTA Split ──────────────────────────────── */}
      <section id="mission" className="py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-3xl border border-[#d9e5eb] lg:grid lg:grid-cols-2">
            {/* Left — dark visual */}
            <div className="relative flex flex-col justify-between bg-gradient-to-br from-[#ffffff] via-[#f3fafb] to-[#ffffff] p-10 text-[#062364]">
              <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-[#0099b3]/10 blur-3xl" />
              <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-[#062364]/10 blur-3xl" />

              <div className="relative">
                <ShieldCheck className="h-10 w-10 text-[#0099b3]" />
                <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[#0099b3]">
                  Built for healthcare
                </p>
                <h3 className="mt-3 text-2xl font-bold leading-snug text-[#062364]">
                  Technology you can trust. Results you can act on.
                </h3>
                <p className="mt-4 leading-relaxed text-[#36516d]">
                  OralCare AI combines deep learning with a clinician-focused design — so your team spends less time on
                  documentation and more time on patient care.
                </p>
              </div>

              <div className="relative mt-10 grid grid-cols-3 gap-4">
                {[
                  { stat: "6",    label: "Lesion classes" },
                  { stat: "<2s",  label: "Inference time" },
                  { stat: "PDF",  label: "Auto-reports" },
                ].map(({ stat, label }) => (
                  <div key={label} className="rounded-2xl border border-[#0099b3]/15 bg-[#0099b3]/10 p-4 text-center">
                    <p className="text-xl font-bold text-[#0099b3]">{stat}</p>
                    <p className="mt-1 text-xs text-[#58718c]">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — text + CTA */}
            <div className="flex flex-col justify-center bg-[#ffffff] p-10 lg:p-14">
              <motion.div {...fadeUp}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0099b3]">Our Mission</p>
                <h2 className="mt-4 text-3xl font-bold leading-tight text-[#062364] sm:text-4xl">
                  A movement to improve early detection worldwide.
                </h2>
                <p className="mt-5 leading-relaxed text-[#36516d]">
                  OralCare AI is more than a screening tool. We&apos;re partners in your clinical journey — helping
                  healthcare teams detect oral cancer earlier, document more consistently, and ultimately save lives
                  through technology.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    "AI screening assistance in seconds, not days",
                    "Professional PDF reports ready for clinical review",
                    "Secure, privacy-first infrastructure for patient data",
                    "Continuously improved models for better accuracy",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#29445f]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#0099b3]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <LinkButton
                    href="/login"
                    className="bg-[#0099b3] text-[#ffffff] shadow-lg shadow-[#0099b3]/20 hover:bg-[#007d96]"
                  >
                    Get Started Free
                  </LinkButton>
                  <LinkButton
                    href="/#faq"
                    variant="outline"
                    className="border-[#d9e5eb] bg-transparent text-[#062364] hover:bg-[#d9e5eb] hover:text-[#062364]"
                  >
                    Read FAQ
                  </LinkButton>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      <section id="faq" className="border-t border-[#d9e5eb] bg-[#ffffff] py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <motion.div {...fadeUp} className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0099b3]">FAQ</p>
            <h2 className="mt-3 text-3xl font-bold text-[#062364] sm:text-4xl">Frequently Asked Questions</h2>
            <p className="mt-4 text-lg text-[#36516d]">Everything you need to know before getting started.</p>
          </motion.div>

          <div className="mt-12 space-y-3">
            {faqs.map((item, i) => (
              <FaqItem key={item.q} q={item.q} a={item.a} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ──────────────────────────────────────────── */}
      <section id="contact" className="border-t border-[#d9e5eb] py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div {...fadeUp} className="flex flex-col items-center text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0099b3]">Get in Touch</p>
            <h2 className="mt-3 text-3xl font-bold text-[#062364] sm:text-4xl">
              Ready to modernise your screening workflow?
            </h2>
            <p className="mt-4 max-w-xl text-lg text-[#36516d]">
              Have questions about OralCare AI or want to get your team onboarded? Reach out — we&apos;re here to help.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <LinkButton
                href="/login"
                size="lg"
                className="bg-[#0099b3] text-[#ffffff] shadow-lg shadow-[#0099b3]/20 hover:bg-[#007d96]"
              >
                Start Diagnosis
              </LinkButton>
              <a
                href="mailto:support@oralcare-ai.local"
                className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium text-[#36516d] transition hover:text-[#0099b3]"
              >
                <Mail className="h-4 w-4" />
                Chaitanyaupadhyay12@gmail.com
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
