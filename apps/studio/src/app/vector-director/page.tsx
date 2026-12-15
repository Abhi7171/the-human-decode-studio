"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Clapperboard, Film, Layers3, Palette, Sparkles, Users, WandSparkles, LoaderCircle, ShieldCheck } from "lucide-react";

type Mode = "story" | "explainer" | "motion";
type Format = "youtube" | "vertical";

const MODES: { id: Mode; title: string; description: string; icon: typeof Film }[] = [
  { id: "story", title: "Story mode", description: "Character-led stories, dialogue and expressive acting.", icon: Users },
  { id: "explainer", title: "Explainer mode", description: "Illustrated characters, visual metaphors and diagrams.", icon: Layers3 },
  { id: "motion", title: "Motion graphics", description: "Kinetic typography, icons, charts and transitions.", icon: Clapperboard },
];

const LANGUAGES = [
  { label: "English", code: "en" },
  { label: "Hindi", code: "hi" },
  { label: "Spanish", code: "es" },
  { label: "Portuguese", code: "pt" },
  { label: "French", code: "fr" },
  { label: "German", code: "de" },
];

export default function VectorDirectorPage() {
  const router = useRouter();
  const [brief, setBrief] = useState("");
  const [mode, setMode] = useState<Mode>("story");
  const [format, setFormat] = useState<Format>("youtube");
  const [duration, setDuration] = useState("3");
  const [language, setLanguage] = useState("en");
  const [budgetUsd, setBudgetUsd] = useState("10");
  const [styleNotes, setStyleNotes] = useState("Premium editorial flat 2D vector animation. Design a distinct cast for this story; lock each character's face, hair, silhouette, proportions, clothing and colour accents across every scene. Use a coherent limited palette, layered environments, expressive poses, cinematic composition, motivated camera movement, subtle gradients and restrained texture. Avoid generic clip-art, stock-slide layouts, visual repetition and text baked into illustrations.");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [showBrief, setShowBrief] = useState(false);
  const ready = brief.trim().length >= 20;
  const summary = useMemo(() => ({
    format: format === "youtube" ? "YouTube · 16:9" : "Shorts / Reels · 9:16",
    mode: MODES.find((item) => item.id === mode)?.title ?? "Story mode",
    duration: duration + (duration === "1" ? " minute" : " minutes"),
  }), [duration, format, mode]);

  async function createProduction() {
    if (!ready || busy) return;
    setBusy(true);
    setError("");
    try {
      const direction = [
        `Production mode: ${mode === "story" ? "character-led narrative story with expressive acting and dialogue" : mode === "explainer" ? "visual explainer using memorable metaphors, diagrams and purposeful character moments" : "motion-graphics-led film using kinetic typography, iconography and designed transitions"}.`,
        `Output target: ${format === "youtube" ? "YouTube landscape 16:9, 1920x1080" : "vertical Shorts/Reels 9:16, 1080x1920"}.`,
        "Create new story-specific characters unless an exact recurring character is explicitly requested. Maintain a character identity bible and consistent art direction across all shots. Design each scene with a clear visual idea, deliberate composition, readable action and motivated camera movement. Use original, premium editorial 2D vector artwork; do not make a slideshow.",
        styleNotes.trim(),
      ].join("\n\n");

      const response = await fetch("/api/episodes", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          topic: brief.trim(),
          lang: language,
          minutes: Number(duration),
          tier: "standard",
          motionMode: "vector",
          budgetUsd: Number(budgetUsd),
          vertical: format === "vertical",
          qa: true,
          realism: true,
          sideViews: true,
          world: false,
          reverseViews: true,
          setDressing: true,
          captions: true,
          sfx: true,
          music: true,
          short: format === "youtube",
          styleHint: direction,
          stylePack: "auto",
        }),
      });
      const payload = await response.json().catch(() => ({})) as { id?: string; error?: string };
      if (!response.ok || !payload.id) {
        setError(payload.error || "The production could not be created. Check your provider configuration and try again.");
        setBusy(false);
        return;
      }
      router.push(`/episodes/${payload.id}`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to connect to the production server. Please try again.");
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="grid gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent"><Sparkles size={14} /> Production workspace</div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">VectorDirector <span className="text-muted">Studio</span></h1>
          <p className="max-w-2xl text-sm leading-6 text-muted">Turn a topic or story into a directed 2D animated production. The existing AI Video Factory agents create the story, screenplay, cast, visual assets and storyboard, then pause for your approval at each creative checkpoint.</p>
        </div>
        <Link href="/episodes/new" className="btn-ghost">Open classic video workflow</Link>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,.65fr)]">
        <section className="card grid content-start gap-5">
          <div className="flex items-center gap-2"><Film className="text-accent" size={18} /><h2 className="font-semibold">1. Your story brief</h2></div>
          <label className="grid gap-2">
            <span className="label">Topic, story idea or creative brief</span>
            <textarea value={brief} onChange={(event) => { setBrief(event.target.value); setShowBrief(false); setError(""); }} rows={8} maxLength={2000} placeholder="Example: Why do intelligent people sometimes sabotage their own success? Explore the psychology through an original character-led story with a surprising reveal..." className="field min-h-44 resize-y leading-6" />
            <span className="text-right text-xs text-muted">{brief.length.toLocaleString()} / 2,000</span>
          </label>

          <div className="grid gap-3">
            <span className="label">Production direction</span>
            <div className="grid gap-2 sm:grid-cols-3">
              {MODES.map(({ id, title, description, icon: Icon }) => (
                <button type="button" key={id} onClick={() => setMode(id)} aria-pressed={mode === id} className={`grid content-start gap-2 rounded-xl border p-3 text-left transition ${mode === id ? "border-accent bg-accent/10" : "border-line bg-panel-2 hover:border-muted"}`}>
                  <Icon size={18} className={mode === id ? "text-accent" : "text-muted"} />
                  <span className="text-sm font-semibold">{title}</span>
                  <span className="text-xs leading-5 text-muted">{description}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="grid gap-1"><span className="label">Output format</span><select className="field" value={format} onChange={(event) => setFormat(event.target.value as Format)}><option value="youtube">YouTube · 16:9</option><option value="vertical">Shorts / Reels · 9:16</option></select></label>
            <label className="grid gap-1"><span className="label">Target duration</span><select className="field" value={duration} onChange={(event) => setDuration(event.target.value)}><option value="1">About 1 minute</option><option value="3">About 3 minutes</option><option value="5">About 5 minutes</option><option value="8">About 8 minutes</option><option value="10">About 10 minutes</option></select></label>
            <label className="grid gap-1"><span className="label">Narration language</span><select className="field" value={language} onChange={(event) => setLanguage(event.target.value)}>{LANGUAGES.map((item) => <option key={item.code} value={item.code}>{item.label}</option>)}</select></label>
            <label className="grid gap-1"><span className="label">AI production budget per video</span><select className="field" value={budgetUsd} onChange={(event) => setBudgetUsd(event.target.value)}><option value="5">Up to $5 · economical</option><option value="10">Up to $10 · balanced</option><option value="15">Up to $15 · premium</option><option value="20">Up to $20 · highest allowance</option></select></label>
          </div>

          <div className="grid gap-2">
            <label className="label" htmlFor="art-direction">Professional art direction</label>
            <textarea id="art-direction" className="field min-h-32 resize-y leading-6" rows={5} maxLength={2500} value={styleNotes} onChange={(event) => setStyleNotes(event.target.value)} />
            <p className="text-xs leading-5 text-muted">These direction notes accompany the story brief into the existing vector production pipeline.</p>
          </div>

          <button type="button" disabled={!ready || busy} onClick={() => setShowBrief(true)} className="btn-ghost justify-center py-3 disabled:cursor-not-allowed">Review production brief</button>
          {showBrief && <div role="status" className="rounded-xl border border-line bg-panel-2 p-4 text-sm">
            <p className="font-semibold">Production settings confirmed</p>
            <p className="mt-2 text-muted">{summary.mode} · {summary.format} · {summary.duration} · {LANGUAGES.find((item) => item.code === language)?.label} · ${budgetUsd} budget ceiling</p>
            <p className="mt-2 text-muted">The production will be created in your existing episode library and will stop at the script approval checkpoint. No publishing happens automatically.</p>
          </div>}
          {error && <p role="alert" className="rounded-lg border border-red-500/40 bg-red-500/5 p-3 text-sm text-red-300">{error}</p>}
          <button type="button" disabled={!ready || busy} onClick={createProduction} className="btn-primary justify-center py-3 disabled:cursor-not-allowed">
            {busy ? <><LoaderCircle size={16} className="animate-spin" /> Creating production…</> : <><WandSparkles size={16} /> Create animated production</>}
          </button>
          <p className="text-xs leading-5 text-muted">Creating a production starts the configured AI agents and may incur provider charges within the selected budget. You will be taken to the episode workspace to review the generated screenplay before continuing.</p>
        </section>

        <aside className="grid content-start gap-4">
          <section className="card grid gap-3">
            <div className="flex items-center gap-2"><Palette size={18} className="text-accent" /><h2 className="font-semibold">Creative direction</h2></div>
            <div className="aspect-[4/3] overflow-hidden rounded-xl border border-line bg-[#f6e8d7] p-4 text-[#35213b]">
              <div className="flex h-full flex-col justify-between rounded-lg border border-[#35213b]/15 p-3">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[.2em]"><span>Art direction</span><span>01 / 04</span></div>
                <div className="relative flex items-center justify-center">
                  <div className="absolute h-28 w-28 rounded-full bg-[#efb65d]" />
                  <div className="relative flex h-24 w-16 items-center justify-center rounded-[45%_45%_30%_30%] bg-[#e46e50] shadow-[inset_-10px_-4px_0_#bd5144]"><div className="absolute -top-4 h-10 w-16 rounded-t-full bg-[#493044]" /><div className="mt-2 flex gap-3"><i className="h-1.5 w-1.5 rounded-full bg-[#35213b]" /><i className="h-1.5 w-1.5 rounded-full bg-[#35213b]" /></div></div>
                </div>
                <div><p className="text-lg font-black leading-none">STORY FIRST.</p><p className="mt-1 text-[10px]">Character · Colour · Composition</p></div>
              </div>
            </div>
            <p className="text-xs leading-5 text-muted">Each episode receives its own cast, locations and style bible. The vector pipeline keeps character design and art direction consistent from shot to shot.</p>
          </section>

          <section className="card grid gap-3">
            <h2 className="font-semibold">Production checkpoints</h2>
            {["AI screenplay & narration", "Character and art direction", "Storyboard & shot planning", "Animation, voice & captions", "Final quality review & export"].map((step, index) => (
              <div key={step} className="flex items-start gap-3 text-sm"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line text-xs text-muted">{index + 1}</span><span className="pt-1 text-muted">{step}</span></div>
            ))}
            <div className="mt-1 flex gap-2 rounded-lg border border-accent/30 bg-accent/5 p-3 text-xs leading-5 text-muted"><ShieldCheck size={16} className="mt-0.5 shrink-0 text-accent" />Every creative approval remains in your hands. Final publishing is never automatic.</div>
          </section>
        </aside>
      </div>
      <p className="text-center text-xs text-muted">VectorDirector uses the existing AI Video Factory episode, agent, media-provider and rendering infrastructure. Your classic workflow remains available and unchanged.</p>
    </div>
  );
}
