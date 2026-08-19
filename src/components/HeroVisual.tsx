import { useEffect, useState } from 'react';
import {
  Activity,
  HeartPulse,
  Brain,
  Bone,
  ScanLine,
  Stethoscope,
  Crosshair,
  Layers,
} from 'lucide-react';

export function HeroVisual() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      {/* Ambient glow */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-500/20 via-cyan-500/10 to-violet-500/20 blur-3xl" />

      {/* Rotating rings */}
      <div className="absolute inset-6 animate-spin-slow rounded-full border border-white/5" />
      <div className="absolute inset-16 rounded-full border border-dashed border-white/10" />

      {/* Central platform */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
          {/* Platform disc */}
          <div className="absolute bottom-2 h-6 w-56 rounded-[50%] bg-gradient-to-r from-brand-500/40 via-cyan-400/40 to-violet-500/40 blur-md sm:w-64" />
          <div className="absolute bottom-3 h-3 w-48 rounded-[50%] border border-cyan-400/30 sm:w-56" />
          <div className="absolute bottom-4 h-1.5 w-40 rounded-[50%] bg-cyan-400/20 blur-sm sm:w-48" />

          {/* Anatomical model (human figure silhouette) */}
          <svg
            viewBox="0 0 120 200"
            className="relative h-52 animate-float drop-shadow-[0_0_25px_rgba(34,211,238,0.3)] sm:h-60"
            fill="none"
          >
            <defs>
              <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#74c0ff" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.6" />
              </linearGradient>
              <linearGradient id="bodyFill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1b82f5" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.05" />
              </linearGradient>
            </defs>

            {/* Body silhouette */}
            <path
              d="M60 12c-8 0-14 6-14 14 0 5 2 9 6 12-10 3-18 10-20 22l-4 28c-1 4 2 7 6 7h4l3 30c0 3 2 5 5 5h28c3 0 5-2 5-5l3-30h4c4 0 7-3 6-7l-4-28c-2-12-10-19-20-22 4-3 6-7 6-12 0-8-6-14-14-14z"
              fill="url(#bodyFill)"
              stroke="url(#bodyGrad)"
              strokeWidth="1.5"
            />

            {/* Internal structures — abstract anatomy lines */}
            <g stroke="url(#bodyGrad)" strokeWidth="0.8" opacity="0.6">
              {/* Ribcage */}
              <path d="M44 62c-2 4-3 8-3 14M50 60c-1 5-2 10-2 16M56 59v18M64 59v18M70 60c1 5 2 10 2 16M76 62c2 4 3 8 3 14" />
              {/* Spine */}
              <line x1="60" y1="40" x2="60" y2="120" strokeDasharray="2 2" />
              {/* Circulatory hints */}
              <path d="M52 70c-3 8-4 18-2 28M68 70c3 8 4 18 2 28" strokeDasharray="1 3" opacity="0.5" />
            </g>

            {/* Scan line */}
            <rect
              x="30"
              y={60 + ((tick * 12) % 80)}
              width="60"
              height="2"
              fill="#22d3ee"
              opacity="0.6"
            >
              <animate attributeName="opacity" values="0.6;0.2;0.6" dur="1.8s" repeatCount="indefinite" />
            </rect>

            {/* Highlight points */}
            <circle cx="60" cy="28" r="2.5" fill="#22d3ee">
              <animate attributeName="r" values="2.5;4;2.5" dur="2s" repeatCount="indefinite" />
            </circle>
            <circle cx="60" cy="75" r="2" fill="#a78bfa">
              <animate attributeName="r" values="2;3.5;2" dur="2.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="60" cy="110" r="2" fill="#74c0ff">
              <animate attributeName="r" values="2;3;2" dur="2.2s" repeatCount="indefinite" />
            </circle>
          </svg>

          {/* Orbiting icons */}
          <div className="absolute inset-0 animate-spin-slow">
            <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
              <FloatIcon icon={Brain} tone="violet" />
            </div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
              <FloatIcon icon={Bone} tone="cyan" />
            </div>
            <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <FloatIcon icon={HeartPulse} tone="brand" />
            </div>
            <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2">
              <FloatIcon icon={Stethoscope} tone="teal" />
            </div>
          </div>
        </div>
      </div>

      {/* Floating HUD panels */}
      <div className="absolute left-0 top-8 animate-float-slow rounded-2xl border border-white/10 bg-ink-850/80 p-3.5 backdrop-blur-xl shadow-card sm:left-2">
        <div className="flex items-center gap-2 text-cyan-400">
          <ScanLine className="h-4 w-4" />
          <span className="text-xs font-semibold uppercase tracking-wider">Scanning</span>
        </div>
        <div className="mt-2 flex items-end gap-1">
          {[6, 10, 7, 14, 9, 12, 5, 11, 8].map((h, i) => (
            <div
              key={i}
              className="w-1.5 rounded-full bg-gradient-to-t from-brand-500 to-cyan-400"
              style={{ height: `${h + (tick % 4)}px` }}
            />
          ))}
        </div>
        <p className="mt-2 text-[10px] text-slate-500">Anatomy mapping</p>
      </div>

      <div className="absolute right-0 top-20 animate-float rounded-2xl border border-white/10 bg-ink-850/80 p-3.5 backdrop-blur-xl shadow-card sm:right-2" style={{ animationDelay: '1.5s' }}>
        <div className="flex items-center gap-2 text-violet-400">
          <Crosshair className="h-4 w-4" />
          <span className="text-xs font-semibold uppercase tracking-wider">Target</span>
        </div>
        <p className="mt-1.5 font-display text-lg font-bold text-white">3D Model</p>
        <p className="text-[10px] text-slate-500">Interactive visualization</p>
      </div>

      <div className="absolute bottom-10 left-4 animate-float rounded-2xl border border-white/10 bg-ink-850/80 p-3.5 backdrop-blur-xl shadow-card sm:left-8" style={{ animationDelay: '0.8s' }}>
        <div className="flex items-center gap-2 text-teal-400">
          <Layers className="h-4 w-4" />
          <span className="text-xs font-semibold uppercase tracking-wider">Layers</span>
        </div>
        <div className="mt-2 space-y-1.5">
          {['Skeletal', 'Muscular', 'Vascular'].map((layer, i) => (
            <div key={layer} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-400" style={{ opacity: 1 - i * 0.25 }} />
              <span className="text-[10px] text-slate-400">{layer}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-24 right-2 animate-float-slow rounded-2xl border border-white/10 bg-ink-850/80 p-3.5 backdrop-blur-xl shadow-card sm:right-6" style={{ animationDelay: '2s' }}>
        <div className="flex items-center gap-2 text-brand-300">
          <Activity className="h-4 w-4" />
          <span className="text-xs font-semibold uppercase tracking-wider">VR Active</span>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-400" />
          </span>
          <span className="text-[10px] text-slate-500">Environment loaded</span>
        </div>
      </div>
    </div>
  );
}

function FloatIcon({
  icon: Icon,
  tone,
}: {
  icon: typeof Activity;
  tone: 'brand' | 'cyan' | 'violet' | 'teal';
}) {
  const tones: Record<string, string> = {
    brand: 'border-brand-400/40 bg-brand-500/15 text-brand-200 shadow-glow-sm',
    cyan: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200 shadow-glow-cyan',
    violet: 'border-violet-400/40 bg-violet-500/15 text-violet-200 shadow-glow-violet',
    teal: 'border-teal-400/40 bg-teal-500/15 text-teal-200',
  };
  return (
    <div
      className={`flex h-11 w-11 items-center justify-center rounded-xl border backdrop-blur-md ${tones[tone]}`}
    >
      <Icon className="h-5 w-5" />
    </div>
  );
}
