"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Clapperboard, Film, Layers3, Palette, Sparkles, Users, WandSparkles } from "lucide-react";

type Mode = "story" | "explainer" | "motion";
type Format = "youtube" | "vertical";

const MODES: { id: Mode; title: string; description: string; icon: typeof Film }[] = [
  { id: "story", title: "Story mode", description: "Character-led stories, dialogue and expressive acting.", icon: Users },
  { id: "explainer", title: "Explainer mode", description: "Illustrated characters, visual metaphors and diagrams.", icon: Layers3 },
  { id: "motion", title: "Motion graphics", description: "Kinetic typography, icons, charts and transitions.", icon: Clapperboard },
];

export default function VectorDirectorPage() {
  const [brief, setBrief] = useState("");
  const [mode, setMode] = useState<Mode>("story");
  const [format, setFormat] = useState<Format>("youtube");
  const [duration, setDuration] = useState("3");
  const [language, setLanguage] = useState("English");
  const [styleNotes, setStyleNotes] = useState("Professional editorial flat 2D vector illustration; expressive story-specific characters; layered environments; warm considered palette; subtle gradients and restrained texture.");
  const [showBrief, setShowBrief] = useState(false);
  const ready = brief.trim().length >= 20;
  const summary = useMemo(() => ({
    format: format === "youtube" ? "YouTube · 16:9" : "Shorts / Reels · 9:16",
    mode: MODES.find((item) => item.id === mode)?.title ?? "Story mode",
    duration: duration + (duration === "1" ? " minute" : " minutes"),
  }), [duration, format, mode]);

  return (
    <div className="mx-auto grid max-w-6xl gap-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="grid gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent"><Sparkles size={14} /> New production workspace</div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">VectorDirector <span className="text-muted">Studio</span></h1>
          <p className="max-w-2xl text-sm leading-6 text-muted">Turn a topic, story or narration into a carefully directed 2D illustrated video. Start with the creative brief; approve the script, art direction and storyboard before production.</p>
        </div>
        <Link href="/episodes/new" className="btn-ghost">Open classic video workflow</Link>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,.65fr)]">
        <section className="card grid content-start gap-5">
          <div className="flex items-center gap-2"><Film className="text-accent" size={18} /><h2 className="font-semibold">1. Your story brief</h2></div>
          <label className="grid gap-2">
            <span className="label">Topic, story, narration or screenplay</span>
            <textarea value={brief} onChange={(event) => { setBrief(event.target.value); setShowBrief(false); }} rows={8} maxLength={12000} placeholder="Describe the story or paste your narration. You can start with just an idea — the director will help shape it into scenes." className="field min-h-44 resize-y leading-6" />
            <span className="text-right text-xs text-muted">{brief.length.toLocaleString()} / 12,000</span>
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
            <label className="grid gap-1 sm:col-span-2"><span className="label">Language</span><select className="field" value={language} onChange={(event) => setLanguage(event.target.value)}><option>English</option><option>Hindi</option><option>Spanish</option><option>Portuguese</option><option>French</option><option>German</option></select></label>
          </div>

          <div className="grid gap-2">
            <label className="label" htmlFor="art-direction">Art direction notes</label>
            <textarea id="art-direction" className="field min-h-24 resize-y leading-6" rows={4} value={styleNotes} onChange={(event) => setStyleNotes(event.target.value)} />
            <p className="text-xs leading-5 text-muted">New characters will be designed for this story. These rules keep their appearance and the overall visual language consistent across scenes.</p>
          </div>

          <button type="button" disabled={!ready} onClick={() => setShowBrief(true)} className="btn-primary justify-center py-3 disabled:cursor-not-allowed">
            <WandSparkles size={16} /> Review creative brief
          </button>
          {!ready && <p className="text-xs text-muted">Add at least 20 characters to your story brief to continue.</p>}
          {showBrief && <div role="status" className="rounded-xl border border-ok/40 bg-ok/5 p-4 text-sm">
            <p className="font-semibold text-ok">Brief captured in this workspace preview</p>
            <p className="mt-2 text-muted">{summary.mode} · {summary.format} · {summary.duration} · {language}</p>
            <p className="mt-2 text-muted">The next milestone connects this brief to the existing AI agent and project persistence. No generation, API call or paid service has been started.</p>
          </div>}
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
            <p className="text-xs leading-5 text-muted">A visual target, not a fixed template. Each project gets its own cast, palette and illustrated world.</p>
          </section>

          <section className="card grid gap-3">
            <h2 className="font-semibold">Production checkpoints</h2>
            {["Script & narration approval", "Art direction & character sheets", "Storyboard & shot approval", "Animation, voice & captions", "Final quality review & export"].map((step, index) => (
              <div key={step} className="flex items-start gap-3 text-sm"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line text-xs text-muted">{index + 1}</span><span className="pt-1 text-muted">{step}</span></div>
            ))}
            <div className="mt-1 rounded-lg border border-accent/30 bg-accent/5 p-3 text-xs leading-5 text-muted">Nothing is published automatically. You approve each creative milestone and the final export.</div>
          </section>
        </aside>
      </div>
      <p className="text-center text-xs text-muted">VectorDirector is being added as a separate workflow. Your existing AI Video Factory projects and production routes remain unchanged.</p>
    </div>
  );
}
