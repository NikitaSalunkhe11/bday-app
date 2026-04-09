"use client";

import { Button } from "@/components/ui/button";
import { Volume2, VolumeX } from "lucide-react";
import { memo, useEffect, useRef, useState } from "react";

function midiToHz(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function scheduleNote({ ctx, out, t0, midi, dur, type = "sine" }) {
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(midiToHz(midi), t0);

  // Gentle envelope (avoid clicks)
  const a = 0.02;
  const r = 0.09;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(0.22, t0 + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + Math.max(a + 0.02, dur - r));

  osc.connect(g);
  g.connect(out);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

function createHappyBirthdayPlayer(ctx) {
  const bus = ctx.createGain();
  bus.gain.value = 0.0;
  bus.connect(ctx.destination);

  // "Happy Birthday" melody in C major (instrumental).
  // MIDI notes: C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, Bb4=70, C5=72
  // Durations are in beats; we’ll convert to seconds using tempo.
  const melody = [
    // Happy birthday to you
    { n: 67, b: 1 },
    { n: 67, b: 1 },
    { n: 69, b: 2 },
    { n: 67, b: 2 },
    { n: 72, b: 2 },
    { n: 71, b: 4 },
    // Happy birthday to you
    { n: 67, b: 1 },
    { n: 67, b: 1 },
    { n: 69, b: 2 },
    { n: 67, b: 2 },
    { n: 74, b: 2 },
    { n: 72, b: 4 },
    // Happy birthday dear Sarthak
    { n: 67, b: 1 },
    { n: 67, b: 1 },
    { n: 79, b: 2 }, // G5
    { n: 76, b: 2 }, // E5
    { n: 72, b: 2 },
    { n: 71, b: 2 },
    { n: 69, b: 4 },
    // Happy birthday to you
    { n: 77, b: 1 }, // F5
    { n: 77, b: 1 },
    { n: 76, b: 2 },
    { n: 72, b: 2 },
    { n: 74, b: 2 },
    { n: 72, b: 4 },
  ];

  const tempoBpm = 145;
  const beat = 60 / tempoBpm;
  const gap = 0.045; // tiny separation for clarity
  const phraseLenSec = melody.reduce((sum, x) => sum + x.b * beat + gap, 0) + 0.75;

  let timer = 0;
  let playing = false;
  let gen = 0;

  const start = () => {
    if (playing) return;
    playing = true;
    gen += 1;
    const myGen = gen;

    const schedule = () => {
      if (!playing || myGen !== gen) return;
      const now = ctx.currentTime;
      const lead = 0.18; // schedule ahead
      let t = now + lead;
      for (const m of melody) {
        if (!playing || myGen !== gen) return;
        scheduleNote({
          ctx,
          out: bus,
          t0: t,
          midi: m.n,
          dur: m.b * beat,
          type: "triangle",
        });
        t += m.b * beat + gap;
      }
      timer = window.setTimeout(schedule, phraseLenSec * 1000);
    };

    schedule();
  };

  const stopLoop = () => {
    playing = false;
    gen += 1;
    if (timer) window.clearTimeout(timer);
    timer = 0;
  };

  return {
    out: bus,
    start,
    stopLoop,
    stop() {
      stopLoop();
      bus.disconnect();
    },
  };
}

const MusicToggle = memo(function MusicToggle() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef(null);
  const nodeRef = useRef(null);

  useEffect(() => {
    return () => {
      try {
        nodeRef.current?.stop?.();
      } catch {}
      try {
        ctxRef.current?.close?.();
      } catch {}
    };
  }, []);

  const toggle = async () => {
    try {
      if (!on) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        const ctx = ctxRef.current ?? new Ctx();
        ctxRef.current = ctx;

        if (ctx.state === "suspended") await ctx.resume();
        nodeRef.current = nodeRef.current ?? createHappyBirthdayPlayer(ctx);
        nodeRef.current.start?.();

        const g = nodeRef.current.out.gain;
        g.cancelScheduledValues(ctx.currentTime);
        g.setValueAtTime(g.value, ctx.currentTime);
        g.linearRampToValueAtTime(0.06, ctx.currentTime + 0.35);

        setOn(true);
        return;
      }

      const ctx = ctxRef.current;
      const node = nodeRef.current;
      if (ctx && node) {
        const g = node.out.gain;
        g.cancelScheduledValues(ctx.currentTime);
        // Hard-mute immediately so already-scheduled notes become inaudible.
        g.setValueAtTime(0.0, ctx.currentTime);
        node.stopLoop?.();

        // Optional: suspend the context for battery savings.
        window.setTimeout(() => {
          try {
            if (ctx.state === "running") ctx.suspend();
          } catch {}
        }, 120);
      }
      setOn(false);
    } catch {
      setOn(false);
    }
  };

  return (
    <Button
      type="button"
      onClick={toggle}
      variant="secondary"
      className="h-10 rounded-full bg-white/8 text-white/85 hover:bg-white/12 border border-white/10"
      aria-pressed={on}
      aria-label={on ? "Turn music off" : "Turn music on"}
    >
      <span className="flex items-center gap-2">
        {on ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        <span className="hidden sm:inline">{on ? "Music on" : "Music off"}</span>
      </span>
    </Button>
  );
});

export default MusicToggle;

