import {
  Mic2, Music, Video, Wand2, AlignLeft, LayoutGrid,
  Terminal, Download, Image,
} from "lucide-react";

export const PIPELINE_STEPS = [
  { id: "prompt",     label: "Prompt",     icon: Terminal   },
  { id: "voice",      label: "Voice",      icon: Mic2       },
  { id: "storyboard", label: "Storyboard", icon: LayoutGrid },
  { id: "images",     label: "Images",     icon: Image      },
  { id: "music",      label: "Music",      icon: Music      },
  { id: "video",      label: "Video",      icon: Video      },
  { id: "captions",   label: "Captions",   icon: AlignLeft  },
  { id: "export",     label: "Export",     icon: Download   },
];

export const MODULES = [
  {
    name: "VoiceCraft",
    desc: "AI script writing and natural narration synthesis across multiple voices, styles, and languages.",
    icon: Mic2,
    tag: "ElevenLabs · Whisper",
  },
  {
    name: "FrameCraft",
    desc: "Automatic scene breakdowns, visual storyboarding, and AI image generation for every shot.",
    icon: LayoutGrid,
    tag: "SD Turbo · DALL-E 3",
  },
  {
    name: "MusicCraft",
    desc: "Adaptive AI background music that matches mood, pacing, and narrative arc of your story.",
    icon: Music,
    tag: "MusicGen · AudioCraft",
  },
  {
    name: "VidCraft",
    desc: "Video composition with intelligent timing, transitions, and synchronized multi-track mixing.",
    icon: Video,
    tag: "FFmpeg · RunwayML",
  },
  {
    name: "CaptionCraft",
    desc: "Cinematic subtitle design with animated word highlighting, typography, and style presets.",
    icon: AlignLeft,
    tag: "Whisper · GPT-4o",
  },
  {
    name: "DirectorCraftAI",
    desc: "Intelligent orchestration that coordinates every module from a single prompt to final cut.",
    icon: Wand2,
    tag: "GPT-4o · Claude 3.5",
    isCore: true,
  },
];

export const ARCH_LAYERS = [
  { label: "Orchestration", desc: "DirectorCraftAI engine · LLM router · pipeline state machine", level: "01" },
  { label: "Modules",       desc: "VoiceCraft · FrameCraft · MusicCraft · VidCraft · CaptionCraft", level: "02" },
  { label: "AI Providers",  desc: "OpenAI · ElevenLabs · Replicate · HuggingFace · local models", level: "03" },
  { label: "Runtime",       desc: "Electron desktop · Browser PWA · CLI · Docker container", level: "04" },
];

export const DOC_PIPELINE = [
  {
    step: 1,
    id: "prompt",
    title: "Prompt intake",
    module: "DirectorCraftAI",
    tools: ["GPT-4o", "Claude 3.5"],
    summary: "Your creative brief enters the pipeline as natural language.",
    detail:
      "DirectorCraftAI parses the prompt into structured production metadata: target duration, tone, audience, visual style, narration voice, and export format. The orchestrator builds a pipeline plan and assigns tasks to each module.",
    output: "Structured project spec · scene outline · provider configuration",
  },
  {
    step: 2,
    id: "voice",
    title: "Script & narration",
    module: "VoiceCraft",
    tools: ["GPT-4o", "ElevenLabs", "Whisper"],
    summary: "Generate a full script and synthesize cinematic narration.",
    detail:
      "VoiceCraft expands the outline into a timed script with scene markers. GPT-4o handles dialogue and narration copy; ElevenLabs renders the voice track. Whisper validates timing and can transcribe reference audio for style matching.",
    output: "Final script · WAV/MP3 narration · word-level timestamps",
  },
  {
    step: 3,
    id: "storyboard",
    title: "Storyboard",
    module: "FrameCraft",
    tools: ["GPT-4o", "SD Turbo"],
    summary: "Break the story into shots with visual direction for each scene.",
    detail:
      "FrameCraft converts the script into a shot list: composition, camera movement, lighting, and duration per scene. Each shot gets a detailed image prompt aligned with the narrative arc and visual style from step 1.",
    output: "Shot list · per-scene prompts · timing map",
  },
  {
    step: 4,
    id: "images",
    title: "Image generation",
    module: "FrameCraft",
    tools: ["SD Turbo", "DALL-E 3", "Replicate"],
    summary: "Generate keyframe images for every shot in the storyboard.",
    detail:
      "Images are produced in parallel per scene. FrameCraft maintains visual consistency across shots using shared style tokens and reference frames. You can review, regenerate, or edit any frame before video assembly.",
    output: "PNG/JPEG keyframes · scene asset library",
  },
  {
    step: 5,
    id: "music",
    title: "Music & sound",
    module: "MusicCraft",
    tools: ["MusicGen", "AudioCraft"],
    summary: "Compose adaptive background music matched to mood and pacing.",
    detail:
      "MusicCraft analyzes the script's emotional beats and scene durations to generate a score that rises and falls with the story. Stems can be mixed separately — dialogue, music, and ambient layers — for fine control in VidCraft.",
    output: "Background score · optional SFX stems · mix metadata",
  },
  {
    step: 6,
    id: "video",
    title: "Video assembly",
    module: "VidCraft",
    tools: ["FFmpeg", "RunwayML"],
    summary: "Compose images, motion, narration, and music into a timed video.",
    detail:
      "VidCraft applies Ken Burns motion, crossfades, and optional AI video generation (RunwayML) to static frames. FFmpeg handles encoding, multi-track audio mixing, and synchronization using narration timestamps from VoiceCraft.",
    output: "Draft MP4/WebM · preview proxies · edit decision list",
  },
  {
    step: 7,
    id: "captions",
    title: "Captions",
    module: "CaptionCraft",
    tools: ["Whisper", "GPT-4o"],
    summary: "Generate styled, word-accurate subtitles with cinematic typography.",
    detail:
      "Whisper transcribes the final audio track for frame-accurate captions. GPT-4o formats line breaks and emphasis; CaptionCraft applies preset styles (documentary, social, cinematic) with optional word-by-word highlight animation.",
    output: "SRT/VTT subtitles · burned-in caption layer",
  },
  {
    step: 8,
    id: "export",
    title: "Export",
    module: "DirectorCraftAI",
    tools: ["FFmpeg"],
    summary: "Render platform-optimized deliverables from the final timeline.",
    detail:
      "The orchestrator runs export presets for YouTube (16:9), Reels/TikTok (9:16), or custom dimensions. FFmpeg encodes with platform-specific bitrates, embeds captions, and packages metadata. All intermediate assets remain available for re-export.",
    output: "Final video files · captions sidecar · production manifest",
  },
];

export const AI_TOOLS = [
  { name: "GPT-4o", role: "Script writing, scene planning, caption formatting, orchestration logic" },
  { name: "Claude 3.5", role: "Alternative LLM for planning, review gates, and complex narrative structure" },
  { name: "ElevenLabs", role: "Natural text-to-speech narration with voice cloning and style control" },
  { name: "Whisper", role: "Speech-to-text for transcription, timing validation, and caption sync" },
  { name: "SD Turbo", role: "Fast local/stable-diffusion image generation for storyboard frames" },
  { name: "DALL-E 3", role: "Cloud image generation for high-fidelity or stylized keyframes" },
  { name: "MusicGen", role: "AI music composition aligned to mood, tempo, and scene length" },
  { name: "AudioCraft", role: "Extended audio generation and stem separation" },
  { name: "RunwayML", role: "Optional AI video motion and clip generation from still frames" },
  { name: "FFmpeg", role: "Video encoding, multi-track mixing, transcoding, and export" },
];
