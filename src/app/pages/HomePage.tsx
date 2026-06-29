import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  Mic2, Music, Video, Wand2, AlignLeft, LayoutGrid,
  Download, ArrowRight, Github, BookOpen,
  Play, ChevronRight, Cpu, Zap, Check, Layers,
  Monitor, ExternalLink, Sparkles,
} from "lucide-react";
import { SiteLayout, FadeIn, Badge } from "../shared/Layout";
import { PIPELINE_STEPS, MODULES, ARCH_LAYERS } from "../shared/data";

const FEATURES = [
  { icon: Monitor,  title: "Local-first",          desc: "Runs entirely on your hardware. No data leaves your environment unless you opt into cloud providers." },
  { icon: Layers,   title: "Modular architecture", desc: "Swap any module independently. Use your preferred TTS engine, image model, or video renderer." },
  { icon: Cpu,      title: "AI orchestration",     desc: "DirectorCraftAI coordinates the full pipeline with intelligent retry, branching, and review gates." },
  { icon: Download, title: "Multi-format export",  desc: "Output optimized for YouTube, Instagram Reels, TikTok, podcast, or fully custom dimensions." },
  { icon: Zap,      title: "Live progress",        desc: "Real-time status for every stage with step-level logs, previews, and timing metrics." },
  { icon: Check,    title: "Review at every stage", desc: "Pause, revise, and re-run any step before committing the pipeline to the next stage." },
];

const TECH_STACK = [
  { name: "Whisper",    category: "Speech"   },
  { name: "SD Turbo",   category: "Vision"   },
  { name: "MusicGen",   category: "Audio"    },
  { name: "FFmpeg",     category: "Video"    },
  { name: "OpenAI",     category: "Language" },
  { name: "ElevenLabs", category: "Voice"    },
  { name: "Electron",   category: "Desktop"  },
  { name: "FastAPI",    category: "Backend"  },
  { name: "React 18",   category: "Frontend" },
  { name: "LangChain",  category: "Agents"   },
  { name: "PyTorch",    category: "ML"       },
  { name: "Supabase",   category: "Data"     },
];

// ─── App Mockup ───────────────────────────────────────────────────────────────

function AppMockup({ activeStep }: { activeStep: number }) {
  const progress = Math.round((activeStep / (PIPELINE_STEPS.length - 1)) * 100);
  const currentStep = PIPELINE_STEPS[activeStep];

  return (
    <div className="relative w-full max-w-[640px]">
      {/* Glow halo */}
      <div className="absolute inset-8 bg-violet-600/25 blur-[70px] rounded-3xl pointer-events-none" />

      {/* Window */}
      <div className="relative rounded-2xl border border-white/10 bg-[#0A0A15] overflow-hidden shadow-[0_48px_96px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.04)]">

        {/* Title bar */}
        <div className="flex items-center gap-3 px-4 h-11 border-b border-white/[0.06] bg-[#0D0D1B] select-none">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
            <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
            <div className="w-3 h-3 rounded-full bg-[#28C840]" />
          </div>
          <div className="flex-1 flex justify-center">
            <span className="text-[11px] text-[#44437A]" style={{ fontFamily: "var(--font-mono)" }}>
              DirectorCraftAI — Deep Sea Documentary v1.0
            </span>
          </div>
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-violet-500/[0.12] border border-violet-500/20">
            <div className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            <span className="text-[10px] text-violet-300" style={{ fontFamily: "var(--font-mono)" }}>RUNNING</span>
          </div>
        </div>

        <div className="flex" style={{ minHeight: "400px" }}>
          {/* Sidebar */}
          <div className="w-14 border-r border-white/[0.05] bg-[#080812] flex flex-col items-center pt-4 pb-4 gap-1">
            {MODULES.map((mod, i) => {
              const Icon = mod.icon;
              const active = i === activeStep % MODULES.length;
              return (
                <div
                  key={mod.name}
                  title={mod.name}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 cursor-default ${
                    active
                      ? "bg-violet-600/25 text-violet-300 shadow-[0_0_12px_rgba(124,58,237,0.3)]"
                      : "text-[#33325A] hover:text-[#7070A8]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
              );
            })}
          </div>

          {/* Main area */}
          <div className="flex-1 flex flex-col p-5 gap-4 overflow-hidden">
            {/* Prompt pill */}
            <div className="rounded-xl border border-violet-500/[0.18] bg-violet-950/[0.18] p-3.5">
              <div className="text-[9px] text-violet-400/70 mb-1.5 uppercase tracking-widest" style={{ fontFamily: "var(--font-mono)" }}>
                PROMPT
              </div>
              <p className="text-[13px] text-[#C0BCDF] leading-relaxed">
                "Create a cinematic 3-minute documentary about deep sea bioluminescence with ethereal narration and ambient orchestral score."
              </p>
            </div>

            {/* Pipeline nodes */}
            <div>
              <div className="text-[9px] text-[#3C3A60] mb-2.5 uppercase tracking-widest" style={{ fontFamily: "var(--font-mono)" }}>
                PIPELINE
              </div>
              <div className="flex items-center gap-0.5 flex-wrap">
                {PIPELINE_STEPS.map((step, i) => {
                  const Icon = step.icon;
                  const done = i < activeStep;
                  const active = i === activeStep;
                  return (
                    <div key={step.id} className="flex items-center gap-0.5">
                      <div
                        className={`relative flex flex-col items-center gap-1 px-2 py-2 rounded-lg transition-all duration-500 ${
                          active
                            ? "bg-violet-600/25 ring-1 ring-violet-500/40 shadow-[0_0_16px_rgba(124,58,237,0.25)]"
                            : done
                            ? "bg-violet-950/[0.25]"
                            : "bg-[#0E0E1C]"
                        }`}
                      >
                        {active && (
                          <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-violet-400 animate-pulse shadow-[0_0_6px_rgba(167,139,250,0.8)]" />
                        )}
                        <Icon
                          className={`w-3.5 h-3.5 transition-colors duration-500 ${
                            active ? "text-violet-300" : done ? "text-violet-700" : "text-[#2A2848]"
                          }`}
                        />
                        <span
                          className={`text-[8px] transition-colors duration-500 ${
                            active ? "text-violet-300" : done ? "text-[#504E80]" : "text-[#2A2848]"
                          }`}
                          style={{ fontFamily: "var(--font-mono)" }}
                        >
                          {step.label}
                        </span>
                      </div>
                      {i < PIPELINE_STEPS.length - 1 && (
                        <div
                          className={`w-2 h-px transition-colors duration-500 ${
                            done ? "bg-violet-700/60" : "bg-[#1A1828]"
                          }`}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Status */}
            <div className="mt-auto space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[12px] text-[#7770A8]" style={{ fontFamily: "var(--font-mono)" }}>
                  <div className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" />
                  Processing: {currentStep.label}...
                </div>
                <span className="text-[11px] text-[#4A4878]" style={{ fontFamily: "var(--font-mono)" }}>
                  {progress}%
                </span>
              </div>
              <div className="h-1 rounded-full bg-[#16152A] overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-violet-600 to-purple-400"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                />
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1">
                {[
                  { label: "Duration", value: "3:12" },
                  { label: "Frames", value: "4,608" },
                  { label: "Stage", value: `${activeStep + 1} / 8` },
                ].map((stat) => (
                  <div key={stat.label} className="px-2.5 py-2 rounded-lg bg-[#0E0D1C] border border-white/[0.04]">
                    <div className="text-[8px] text-[#3A3858] uppercase tracking-wider mb-0.5" style={{ fontFamily: "var(--font-mono)" }}>
                      {stat.label}
                    </div>
                    <div className="text-[12px] text-[#9090C8] font-medium" style={{ fontFamily: "var(--font-mono)" }}>
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────

function HeroSection({ activeStep, loaded }: { activeStep: number; loaded: boolean }) {
  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-24">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-14 xl:gap-20 items-center">

          {/* Left */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/[0.08] text-violet-300 text-xs uppercase tracking-widest mb-6"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
              AI-powered cinematic production
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="text-[3.25rem] lg:text-[3.75rem] xl:text-[4.5rem] font-bold leading-[1.04] tracking-[-0.02em] mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              The AI Director
              <br />
              for{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "linear-gradient(135deg, #A78BFA 0%, #C084FC 40%, #E879F9 100%)" }}
              >
                Cinematic
              </span>
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "linear-gradient(135deg, #A78BFA 0%, #C084FC 40%, #E879F9 100%)" }}
              >
                Storytelling.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="text-lg text-[#7874A0] leading-relaxed mb-8 max-w-lg"
            >
              DirectorCraftAI orchestrates an end-to-end production pipeline — from a single
              prompt to a fully narrated, scored, and captioned cinematic video. Runs locally
              or in your browser.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.7, delay: 0.37 }}
              className="flex flex-wrap gap-3"
            >
              <a
                href="#"
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-medium transition-all duration-200 hover:shadow-[0_0_36px_rgba(124,58,237,0.5)]"
              >
                <Play className="w-4 h-4" />
                Live Demo
              </a>
              <Link
                to="/docs"
                className="flex items-center gap-2 px-5 py-3 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.07] text-white font-medium transition-colors duration-200 backdrop-blur-sm"
              >
                <BookOpen className="w-4 h-4" />
                Documentation
              </Link>
              <a
                href="#"
                className="flex items-center gap-2 px-5 py-3 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.07] text-white font-medium transition-colors duration-200 backdrop-blur-sm"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={loaded ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="mt-10 flex flex-wrap items-center gap-6 text-sm text-[#4E4B72]"
            >
              {["Local-first", "MIT open source", "No lock-in"].map((label) => (
                <div key={label} className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-violet-500" />
                  {label}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — App mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.94 }}
            animate={loaded ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: 40, scale: 0.94 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:justify-end"
          >
            <AppMockup activeStep={activeStep} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Pipeline Section ─────────────────────────────────────────────────────────

function PipelineSection({ activeStep }: { activeStep: number }) {
  return (
    <section id="pipeline" className="py-24 border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="text-center mb-16">
          <Badge>
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
            Workflow
          </Badge>
          <h2
            className="text-4xl font-bold mb-4 text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            From prompt to final cut
          </h2>
          <p className="text-[#7874A0] text-lg max-w-xl mx-auto">
            One intelligent pipeline that handles every stage of cinematic video production — automatically.
          </p>
        </FadeIn>

        <div className="relative">
          {/* Spine line */}
          <div
            className="absolute top-8 left-[7%] right-[7%] h-px pointer-events-none"
            style={{ background: "linear-gradient(90deg, transparent, rgba(124,58,237,0.25) 20%, rgba(124,58,237,0.25) 80%, transparent)" }}
          />

          <div className="grid grid-cols-4 lg:grid-cols-8 gap-3">
            {PIPELINE_STEPS.map((step, i) => {
              const Icon = step.icon;
              const done = i < activeStep;
              const active = i === activeStep;
              return (
                <FadeIn key={step.id} delay={i * 0.06}>
                  <div
                    className={`relative flex flex-col items-center gap-3 p-4 rounded-2xl border transition-all duration-500 ${
                      active
                        ? "border-violet-500/50 bg-violet-950/[0.35] shadow-[0_0_28px_rgba(124,58,237,0.18)]"
                        : done
                        ? "border-violet-900/30 bg-violet-950/[0.12]"
                        : "border-white/[0.04] bg-white/[0.015]"
                    }`}
                  >
                    {active && (
                      <div className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-violet-400 animate-pulse shadow-[0_0_8px_rgba(167,139,250,0.9)]" />
                    )}
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 ${
                        active
                          ? "bg-violet-600/35 shadow-[0_0_20px_rgba(124,58,237,0.4)]"
                          : done
                          ? "bg-violet-900/25"
                          : "bg-white/[0.025]"
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 transition-colors duration-500 ${
                          active ? "text-violet-300" : done ? "text-violet-700" : "text-[#2E2C4E]"
                        }`}
                      />
                    </div>
                    <span
                      className={`text-xs text-center transition-colors duration-500 ${
                        active ? "text-violet-300" : done ? "text-[#4E4C80]" : "text-[#2E2C4E]"
                      }`}
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {step.label}
                    </span>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Modules ─────────────────────────────────────────────────────────────────

function ModulesSection() {
  return (
    <section id="modules" className="py-24 border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="text-center mb-16">
          <Badge>Platform</Badge>
          <h2
            className="text-4xl font-bold mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Six specialized modules.{" "}
            <span className="text-[#4A4878]">One unified platform.</span>
          </h2>
          <p className="text-[#7874A0] text-lg max-w-xl mx-auto">
            Each module is purpose-built for its domain, deeply integrated, and independently swappable.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MODULES.map((mod, i) => {
            const Icon = mod.icon;
            return (
              <FadeIn key={mod.name} delay={i * 0.07}>
                <div
                  className={`group relative flex flex-col p-6 rounded-2xl border transition-all duration-300 cursor-pointer hover:-translate-y-0.5 ${
                    mod.isCore
                      ? "border-violet-500/35 bg-gradient-to-br from-violet-950/[0.4] to-purple-950/[0.15] hover:border-violet-400/50"
                      : "border-white/[0.05] bg-white/[0.015] hover:border-violet-500/30 hover:bg-violet-950/[0.12]"
                  }`}
                >
                  {mod.isCore && (
                    <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-full bg-violet-600/25 border border-violet-500/30 text-[10px] text-violet-300 uppercase tracking-wider" style={{ fontFamily: "var(--font-mono)" }}>
                      <Sparkles className="w-2.5 h-2.5" />
                      Core
                    </div>
                  )}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-violet-600/[0.15] border border-violet-500/[0.2] flex items-center justify-center flex-shrink-0 group-hover:bg-violet-600/[0.25] transition-colors duration-200">
                      <Icon className="w-5 h-5 text-violet-400" />
                    </div>
                    <div>
                      <h3
                        className="font-semibold text-white mb-0.5"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {mod.name}
                      </h3>
                      <div className="text-[11px] text-[#3E3C68]" style={{ fontFamily: "var(--font-mono)" }}>
                        {mod.tag}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-[#6A6898] leading-relaxed flex-1">{mod.desc}</p>
                  <div className="mt-5 flex items-center gap-1 text-xs text-[#3E3C68] group-hover:text-violet-400 transition-colors duration-200" style={{ fontFamily: "var(--font-mono)" }}>
                    <span>Explore module</span>
                    <ChevronRight className="w-3.5 h-3.5 translate-x-0 group-hover:translate-x-0.5 transition-transform duration-200" />
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Features ────────────────────────────────────────────────────────────────

function FeaturesSection() {
  return (
    <section id="features" className="py-24 border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-20 items-start">
          <FadeIn>
            <Badge>Features</Badge>
            <h2
              className="text-4xl font-bold leading-tight mb-6 text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Built for the way
              <br />
              filmmakers actually work
            </h2>
            <p className="text-[#7874A0] text-lg leading-relaxed mb-8">
              DirectorCraftAI is designed around the creative workflow — iterate fast, review
              often, and ship with confidence. Every architectural decision reflects the
              needs of a real production pipeline.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.07] text-sm text-[#C8C4E8] transition-colors duration-200"
              >
                <Play className="w-3.5 h-3.5" />
                Watch walkthrough
              </a>
              <Link
                to="/docs"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.07] text-sm text-[#C8C4E8] transition-colors duration-200"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Read the docs
              </Link>
            </div>
          </FadeIn>

          <div className="grid sm:grid-cols-2 gap-3">
            {FEATURES.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <FadeIn key={feature.title} delay={i * 0.07}>
                  <div className="group p-5 rounded-xl border border-white/[0.05] bg-white/[0.015] hover:border-violet-500/25 hover:bg-violet-950/[0.1] transition-all duration-300">
                    <div className="w-9 h-9 rounded-lg bg-violet-900/25 flex items-center justify-center mb-3.5 group-hover:bg-violet-600/20 transition-colors duration-200">
                      <Icon className="w-4 h-4 text-violet-400" />
                    </div>
                    <h4
                      className="font-semibold text-white text-sm mb-1.5"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {feature.title}
                    </h4>
                    <p className="text-xs text-[#5A5880] leading-relaxed">{feature.desc}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Technology ───────────────────────────────────────────────────────────────

function TechSection() {
  return (
    <section id="technology" className="py-24 border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="text-center mb-14">
          <Badge>Technology</Badge>
          <h2
            className="text-4xl font-bold mb-4 text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Powered by leading AI models
          </h2>
          <p className="text-[#7874A0] text-lg max-w-xl mx-auto">
            DirectorCraftAI integrates best-in-class AI components and gives you full control
            over which providers you use at every stage.
          </p>
        </FadeIn>

        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {TECH_STACK.map((tech, i) => (
            <FadeIn key={tech.name} delay={i * 0.04}>
              <div className="group flex flex-col items-center gap-2 p-4 rounded-xl border border-white/[0.05] bg-white/[0.015] hover:border-violet-500/25 hover:bg-violet-950/[0.12] transition-all duration-200 text-center cursor-default">
                <span className="text-sm font-medium text-[#C0BCDF] group-hover:text-white transition-colors duration-200">
                  {tech.name}
                </span>
                <span
                  className="text-[10px] text-[#3A385E] uppercase tracking-wider group-hover:text-violet-500 transition-colors duration-200"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {tech.category}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Architecture ────────────────────────────────────────────────────────────

function ArchitectureSection() {
  return (
    <section id="architecture" className="py-24 border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <FadeIn>
            <Badge>Architecture</Badge>
            <h2
              className="text-4xl font-bold leading-tight mb-6 text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Layered design for
              <br />
              maximum flexibility
            </h2>
            <p className="text-[#7874A0] text-lg leading-relaxed mb-8">
              A clean four-layer architecture separates concerns while keeping the system
              tightly integrated. Each layer is independently testable, swappable, and
              deployable.
            </p>
            <div className="flex items-center gap-3 flex-wrap">
              <Link
                to="/docs#architecture"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.07] text-sm text-[#C8C4E8] transition-colors duration-200"
              >
                <BookOpen className="w-4 h-4" />
                Architecture docs
              </Link>
              <a
                href="#"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.07] text-sm text-[#C8C4E8] transition-colors duration-200"
              >
                <Github className="w-4 h-4" />
                View source
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="space-y-3">
              {ARCH_LAYERS.map((layer, i) => (
                <div
                  key={layer.label}
                  className={`group p-5 rounded-xl border transition-all duration-300 hover:scale-[1.015] ${
                    i === 0
                      ? "border-violet-500/40 bg-violet-950/[0.3]"
                      : i === 1
                      ? "border-violet-800/25 bg-violet-950/[0.15]"
                      : i === 2
                      ? "border-purple-800/20 bg-purple-950/[0.1]"
                      : "border-white/[0.05] bg-white/[0.015]"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className="text-xs text-[#3A385E] w-6 pt-0.5 flex-shrink-0"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {layer.level}
                    </span>
                    <div>
                      <div
                        className="text-sm font-semibold text-white mb-1"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {layer.label}
                      </div>
                      <div
                        className="text-xs text-[#4A4870]"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {layer.desc}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <p
                className="text-center text-xs text-[#2E2C50] pt-1"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                ↑ each layer is independently swappable
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ─── Docs / CTA ───────────────────────────────────────────────────────────────

function DocsSection() {
  const cards = [
    {
      icon: BookOpen,
      title: "Documentation",
      desc: "Full guides for installation, pipeline configuration, module extension, and API reference.",
      link: "Read the docs",
      href: "/docs",
    },
    {
      icon: Github,
      title: "GitHub",
      desc: "Browse the source, open issues, contribute new modules, or fork for your own production.",
      link: "github.com/directorcraftai",
      href: "#",
    },
    {
      icon: ExternalLink,
      title: "Contact",
      desc: "Questions, partnerships, or want to talk shop about AI video production and automation.",
      link: "Get in touch",
      href: "#",
    },
  ];

  return (
    <section id="docs" className="py-24 border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="text-center mb-12">
          <h2
            className="text-4xl font-bold mb-4 text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Ready to start directing?
          </h2>
          <p className="text-[#7874A0] text-lg">
            Everything you need to build, extend, and ship with DirectorCraftAI.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-4 mb-10">
          {cards.map((card, i) => {
            const Icon = card.icon;
            const className =
              "group flex flex-col p-6 rounded-2xl border border-white/[0.05] bg-white/[0.015] hover:border-violet-500/30 hover:bg-violet-950/[0.15] transition-all duration-300";
            const inner = (
              <>
                <div className="w-11 h-11 rounded-xl bg-violet-900/20 border border-violet-500/[0.18] flex items-center justify-center mb-4 group-hover:bg-violet-600/20 transition-colors duration-200">
                  <Icon className="w-5 h-5 text-violet-400" />
                </div>
                <h3
                  className="font-semibold text-white mb-2"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {card.title}
                </h3>
                <p className="text-sm text-[#5E5C88] leading-relaxed flex-1 mb-5">{card.desc}</p>
                <div className="flex items-center gap-1.5 text-sm text-violet-400 group-hover:gap-2.5 transition-all duration-200" style={{ fontFamily: "var(--font-mono)" }}>
                  <span>{card.link}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </>
            );
            return (
              <FadeIn key={card.title} delay={i * 0.1}>
                {card.href.startsWith("/") ? (
                  <Link to={card.href} className={className}>
                    {inner}
                  </Link>
                ) : (
                  <a href={card.href} className={className}>
                    {inner}
                  </a>
                )}
              </FadeIn>
            );
          })}
        </div>

        {/* Big CTA banner */}
        <FadeIn>
          <div className="relative overflow-hidden rounded-2xl border border-violet-500/25 p-12 text-center" style={{ background: "linear-gradient(135deg, rgba(109,40,217,0.12) 0%, rgba(124,58,237,0.06) 50%, rgba(10,10,21,1) 100%)" }}>
            <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(124,58,237,0.15), transparent)" }} />
            <div className="relative">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/[0.08] text-violet-300 text-xs uppercase tracking-widest mb-6"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                Open source · MIT License
              </div>
              <h2
                className="text-3xl font-bold text-white mb-4"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Start your first cinematic project today
              </h2>
              <p className="text-[#7874A0] mb-8 max-w-lg mx-auto text-lg">
                DirectorCraftAI is free, open source, and built by engineers who care deeply
                about the craft of filmmaking and AI-driven production.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href="#"
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-medium transition-all duration-200 hover:shadow-[0_0_40px_rgba(124,58,237,0.55)]"
                >
                  <Play className="w-4 h-4" />
                  Launch Demo
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.07] text-white font-medium transition-colors duration-200"
                >
                  <Github className="w-4 h-4" />
                  View on GitHub
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ─── Root ────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const [activeStep, setActiveStep] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
    const id = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PIPELINE_STEPS.length);
    }, 1500);
    return () => clearInterval(id);
  }, []);

  return (
    <SiteLayout>
      <main>
        <HeroSection activeStep={activeStep} loaded={loaded} />
        <PipelineSection activeStep={activeStep} />
        <ModulesSection />
        <FeaturesSection />
        <TechSection />
        <ArchitectureSection />
        <DocsSection />
      </main>
    </SiteLayout>
  );
}
