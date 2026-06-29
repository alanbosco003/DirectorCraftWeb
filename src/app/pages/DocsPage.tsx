import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen } from "lucide-react";
import { SiteLayout, FadeIn, Badge } from "../shared/Layout";
import { DOC_PIPELINE, AI_TOOLS, ARCH_LAYERS, MODULES } from "../shared/data";
import { WorkflowDiagram } from "../components/WorkflowDiagram";

export default function DocsPage() {
  return (
    <SiteLayout>
      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-6">
          {/* Header */}
          <FadeIn>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-[#8885AA] hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to home
            </Link>

            <Badge>
              <BookOpen className="w-3.5 h-3.5" />
              Documentation
            </Badge>

            <h1
              className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              How DirectorCraftAI generates videos
            </h1>
            <p className="text-lg text-[#7874A0] leading-relaxed max-w-2xl">
              DirectorCraftAI turns a single creative prompt into a fully produced cinematic video.
              This guide walks through every stage of the pipeline, the modules involved, and the
              AI tools used at each step.
            </p>
          </FadeIn>

          {/* Overview */}
          <section id="overview" className="mt-16 scroll-mt-24">
            <FadeIn>
              <h2
                className="text-2xl font-bold text-white mb-4"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Overview
              </h2>
              <div className="space-y-4 text-[#9A96B8] leading-relaxed">
                <p>
                  DirectorCraftAI is an orchestration layer that coordinates six specialized modules
                  — VoiceCraft, FrameCraft, MusicCraft, VidCraft, CaptionCraft, and the core
                  DirectorCraftAI engine — to automate end-to-end video production.
                </p>
                <p>
                  You provide a natural language brief (topic, tone, length, visual style). The
                  orchestrator breaks it into a production plan, runs each module in sequence (with
                  optional review gates between steps), and delivers a final video with narration,
                  music, visuals, and captions.
                </p>
                <p>
                  Every module is swappable: use local models or cloud APIs, pause to edit any
                  stage, and re-run individual steps without restarting the full pipeline.
                </p>
              </div>
            </FadeIn>
          </section>

          {/* Workflow diagram */}
          <section id="workflow" className="mt-16 scroll-mt-24">
            <FadeIn>
              <h2
                className="text-2xl font-bold text-white mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Workflow diagram
              </h2>
              <p className="text-[#7874A0] mb-8">
                Data flows from your prompt through the orchestrator, eight pipeline stages, and
                out as a finished video.
              </p>
              <WorkflowDiagram />
            </FadeIn>
          </section>

          {/* Pipeline steps */}
          <section id="pipeline" className="mt-16 scroll-mt-24">
            <FadeIn>
              <h2
                className="text-2xl font-bold text-white mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Pipeline stages
              </h2>
              <p className="text-[#7874A0] mb-8">
                Each stage has a dedicated module, specific AI tools, and a defined output that
                feeds the next step.
              </p>
            </FadeIn>

            <div className="space-y-4">
              {DOC_PIPELINE.map((stage, i) => (
                <FadeIn key={stage.id} delay={i * 0.04}>
                  <article
                    id={stage.id}
                    className="rounded-2xl border border-white/[0.06] bg-white/[0.015] p-6 scroll-mt-24"
                  >
                    <div className="flex flex-wrap items-start gap-4 mb-4">
                      <span
                        className="flex-shrink-0 w-8 h-8 rounded-lg bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-sm font-medium text-violet-300"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {stage.step}
                      </span>
                      <div className="flex-1 min-w-[200px]">
                        <h3
                          className="text-lg font-semibold text-white mb-1"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {stage.title}
                        </h3>
                        <p className="text-sm text-violet-400/80">{stage.summary}</p>
                      </div>
                      <div
                        className="text-xs text-[#4A4878] px-2.5 py-1 rounded-md border border-white/[0.06] bg-[#0E0E1C]"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {stage.module}
                      </div>
                    </div>

                    <p className="text-sm text-[#7874A0] leading-relaxed mb-4">{stage.detail}</p>

                    <div className="flex flex-wrap gap-4 text-xs" style={{ fontFamily: "var(--font-mono)" }}>
                      <div>
                        <span className="text-[#3A3860] uppercase tracking-wider">Tools · </span>
                        <span className="text-[#9090C8]">{stage.tools.join(" · ")}</span>
                      </div>
                      <div className="hidden sm:block text-[#2E2C50]">|</div>
                      <div>
                        <span className="text-[#3A3860] uppercase tracking-wider">Output · </span>
                        <span className="text-[#9090C8]">{stage.output}</span>
                      </div>
                    </div>
                  </article>
                </FadeIn>
              ))}
            </div>
          </section>

          {/* Modules */}
          <section id="modules" className="mt-16 scroll-mt-24">
            <FadeIn>
              <h2
                className="text-2xl font-bold text-white mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Modules
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {MODULES.map((mod) => {
                  const Icon = mod.icon;
                  return (
                    <div
                      key={mod.name}
                      className={`p-5 rounded-xl border ${
                        mod.isCore
                          ? "border-violet-500/35 bg-violet-950/20"
                          : "border-white/[0.05] bg-white/[0.015]"
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-9 h-9 rounded-lg bg-violet-900/25 flex items-center justify-center">
                          <Icon className="w-4 h-4 text-violet-400" />
                        </div>
                        <div>
                          <div className="font-semibold text-white text-sm">{mod.name}</div>
                          <div className="text-[10px] text-[#4A4878]" style={{ fontFamily: "var(--font-mono)" }}>
                            {mod.tag}
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-[#6A6898] leading-relaxed">{mod.desc}</p>
                    </div>
                  );
                })}
              </div>
            </FadeIn>
          </section>

          {/* AI Tools */}
          <section id="tools" className="mt-16 scroll-mt-24">
            <FadeIn>
              <h2
                className="text-2xl font-bold text-white mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                AI tools reference
              </h2>
              <div className="rounded-2xl border border-white/[0.06] overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/[0.06] bg-white/[0.02]">
                      <th
                        className="text-left px-5 py-3 text-[#8885AA] font-medium"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        Tool
                      </th>
                      <th className="text-left px-5 py-3 text-[#8885AA] font-medium">Role in pipeline</th>
                    </tr>
                  </thead>
                  <tbody>
                    {AI_TOOLS.map((tool, i) => (
                      <tr
                        key={tool.name}
                        className={i < AI_TOOLS.length - 1 ? "border-b border-white/[0.04]" : ""}
                      >
                        <td
                          className="px-5 py-3.5 text-violet-300 font-medium whitespace-nowrap"
                          style={{ fontFamily: "var(--font-mono)" }}
                        >
                          {tool.name}
                        </td>
                        <td className="px-5 py-3.5 text-[#7874A0]">{tool.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </FadeIn>
          </section>

          {/* Architecture */}
          <section id="architecture" className="mt-16 scroll-mt-24">
            <FadeIn>
              <h2
                className="text-2xl font-bold text-white mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Architecture
              </h2>
              <div className="space-y-3">
                {ARCH_LAYERS.map((layer, i) => (
                  <div
                    key={layer.label}
                    className={`p-5 rounded-xl border ${
                      i === 0
                        ? "border-violet-500/40 bg-violet-950/30"
                        : "border-white/[0.05] bg-white/[0.015]"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span className="text-xs text-[#3A385E] w-6" style={{ fontFamily: "var(--font-mono)" }}>
                        {layer.level}
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-white mb-1">{layer.label}</div>
                        <div className="text-xs text-[#4A4870]" style={{ fontFamily: "var(--font-mono)" }}>
                          {layer.desc}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </section>
        </div>
      </main>
    </SiteLayout>
  );
}
