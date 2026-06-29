import { ArrowDown, Wand2 } from "lucide-react";
import { PIPELINE_STEPS } from "../shared/data";

const MODULE_BY_STEP: Record<string, string> = {
  prompt: "DirectorCraftAI",
  voice: "VoiceCraft",
  storyboard: "FrameCraft",
  images: "FrameCraft",
  music: "MusicCraft",
  video: "VidCraft",
  captions: "CaptionCraft",
  export: "DirectorCraftAI",
};

export function WorkflowDiagram() {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0A0A15] p-6 md:p-10 overflow-x-auto">
      <div className="min-w-[320px] max-w-3xl mx-auto flex flex-col items-center gap-0">
        {/* Input */}
        <div className="w-full max-w-md text-center">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs uppercase tracking-widest mb-3"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            Input
          </div>
          <div className="rounded-xl border border-violet-500/25 bg-violet-950/20 p-4">
            <p className="text-sm text-[#C0BCDF] leading-relaxed">
              Natural language prompt — topic, tone, duration, style
            </p>
          </div>
        </div>

        <FlowArrow />

        {/* Orchestrator */}
        <div className="w-full max-w-sm">
          <div className="rounded-xl border border-violet-500/50 bg-gradient-to-br from-violet-950/50 to-purple-950/20 p-5 text-center shadow-[0_0_32px_rgba(124,58,237,0.15)]">
            <div className="w-10 h-10 rounded-xl bg-violet-600/30 border border-violet-500/30 flex items-center justify-center mx-auto mb-3">
              <Wand2 className="w-5 h-5 text-violet-300" />
            </div>
            <div className="font-semibold text-white mb-1" style={{ fontFamily: "var(--font-display)" }}>
              DirectorCraftAI
            </div>
            <div className="text-xs text-[#6B6898]" style={{ fontFamily: "var(--font-mono)" }}>
              Orchestrator · GPT-4o · Claude 3.5
            </div>
          </div>
        </div>

        <FlowArrow label="Pipeline stages" />

        {/* Pipeline grid */}
        <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-3">
          {PIPELINE_STEPS.map((step, i) => {
            const Icon = step.icon;
            const module = MODULE_BY_STEP[step.id];
            return (
              <div key={step.id} className="relative flex flex-col items-center">
                <div
                  className={`w-full rounded-xl border p-3 text-center transition-colors ${
                    i === 0 || i === PIPELINE_STEPS.length - 1
                      ? "border-violet-500/35 bg-violet-950/25"
                      : "border-white/[0.06] bg-white/[0.02]"
                  }`}
                >
                  <div className="w-9 h-9 rounded-lg bg-violet-900/30 flex items-center justify-center mx-auto mb-2">
                    <Icon className="w-4 h-4 text-violet-400" />
                  </div>
                  <div className="text-xs font-medium text-white mb-0.5">{step.label}</div>
                  <div
                    className="text-[9px] text-[#4A4878] uppercase tracking-wide"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {module}
                  </div>
                </div>
                {i < PIPELINE_STEPS.length - 1 && (
                  <div className="hidden sm:block absolute top-1/2 -right-1.5 w-3 h-px bg-violet-700/40 z-10" />
                )}
              </div>
            );
          })}
        </div>

        <FlowArrow />

        {/* Output */}
        <div className="w-full max-w-md text-center">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-xs uppercase tracking-widest mb-3"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            Output
          </div>
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/10 p-4">
            <p className="text-sm text-[#C0BCDF] leading-relaxed">
              Final cinematic video · captions · platform-ready exports
            </p>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-wrap justify-center gap-6 text-xs text-[#5A5880]" style={{ fontFamily: "var(--font-mono)" }}>
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-violet-500" />
          Orchestration
        </span>
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-purple-400" />
          Module processing
        </span>
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          Deliverable
        </span>
      </div>
    </div>
  );
}

function FlowArrow({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center py-3 text-[#3A3860]">
      {label && (
        <span className="text-[10px] uppercase tracking-widest mb-1" style={{ fontFamily: "var(--font-mono)" }}>
          {label}
        </span>
      )}
      <ArrowDown className="w-4 h-4 text-violet-600/60" />
    </div>
  );
}
