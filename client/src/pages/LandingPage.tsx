import React from 'react';
import {
  AlertTriangle,
  Database,
  MapPin,
  Radio,
  RefreshCw,
  Server,
  ShieldCheck,
  Users,
  CheckCircle2,
  XCircle,
  Loader2,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { StatusBadge } from '../components/ui/StatusBadge';
import { useHealthCheck } from '../hooks/useHealthCheck';
import { API_BASE_URL } from '../utils/constants';

interface PlannedModule {
  phase: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
}

const PLANNED_MODULES: PlannedModule[] = [
  {
    phase: 'Phase 02',
    title: 'MongoDB & Geospatial Indexes',
    description: 'Mongoose schemas for users, incidents, responders, and live locations with 2dsphere and TTL indexes.',
    icon: Database,
    accent: 'text-emerald-400 bg-emerald-500/12 border-emerald-500/25',
  },
  {
    phase: 'Phase 03',
    title: 'JWT Auth & Google OAuth',
    description: 'Secure email/password authentication with bcrypt, rotating refresh cookies, and server-verified Google sign-in.',
    icon: ShieldCheck,
    accent: 'text-blue-400 bg-blue-500/12 border-blue-500/25',
  },
  {
    phase: 'Phase 04',
    title: 'SOS & Incident REST API',
    description: 'Geospatial nearby search, atomic responder tracking, idempotent karma rewards, and safe photo uploads.',
    icon: AlertTriangle,
    accent: 'text-red-400 bg-red-500/12 border-red-500/25',
  },
  {
    phase: 'Phase 05',
    title: 'Socket.IO Live Dispatch',
    description: 'Authenticated spatial rooms for instant incident alerts and throttled live helper location streaming.',
    icon: Radio,
    accent: 'text-amber-400 bg-amber-500/12 border-amber-500/25',
  },
  {
    phase: 'Phase 07',
    title: 'Interactive Radar Map',
    description: 'Responsive Leaflet dark map with live GPS tracking, vector category markers, and radius filtering.',
    icon: MapPin,
    accent: 'text-amber-400 bg-amber-500/12 border-amber-500/25',
  },
  {
    phase: 'Phase 08',
    title: 'Active Rescue Missions',
    description: 'Database-backed mission HUD, ETA updates, emergency call gating, and complete assist history.',
    icon: Users,
    accent: 'text-emerald-400 bg-emerald-500/12 border-emerald-500/25',
  },
];

export const LandingPage: React.FC = () => {
  const { status, data, errorMessage, lastCheckedAt, recheck } = useHealthCheck();

  const statusBadge =
    status === 'connected' ? (
      <StatusBadge tone="emerald" pulse>
        API Connected
      </StatusBadge>
    ) : status === 'error' ? (
      <StatusBadge tone="red">API Unavailable</StatusBadge>
    ) : (
      <StatusBadge tone="amber" pulse>
        Checking API…
      </StatusBadge>
    );

  return (
    <div className="flex flex-col gap-10">
      {/* Hero Section */}
      <section className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="space-y-5 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-border-tactical bg-surface-1 px-3 py-1.5 text-xs font-medium text-slate-300">
            <span className="h-2 w-2 rounded-full bg-amber-400" aria-hidden="true" />
            <span>MERN Stack Rebuild · Independent Implementation</span>
          </div>

          <h1 className="text-3xl leading-tight font-extrabold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
            Community-powered{' '}
            <span className="text-amber-400">road safety</span> &amp; emergency
            assistance network.
          </h1>

          <p className="max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            RoadMitra connects stranded motorists with nearby citizen responders
            for accidents, breakdowns, medical emergencies, fuel shortages, and
            road hazards. This Phase 01 workspace establishes the frontend,
            Express API, and verified live connection before building core
            features.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              variant="primary"
              onClick={recheck}
              isLoading={status === 'loading'}
              leftIcon={<RefreshCw className="h-4 w-4" />}
            >
              Test Backend Connection
            </Button>
            <span className="text-xs text-slate-500">
              Target API:{' '}
              <code className="rounded bg-surface-2 px-1.5 py-0.5 text-slate-300">
                {API_BASE_URL}/health
              </code>
            </span>
          </div>
        </div>

        {/* Live Backend Connectivity Panel */}
        <Card className="p-5 sm:p-6 lg:col-span-5" variant="elevated">
          <div className="flex items-start justify-between gap-3 border-b border-border-tactical pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-tactical bg-surface-1 text-amber-400">
                <Server className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-100">
                  Backend Health Check
                </h2>
                <p className="text-xs text-slate-400">GET /api/health</p>
              </div>
            </div>
            {statusBadge}
          </div>

          <div className="mt-4 min-h-[120px]" aria-live="polite">
            {status === 'loading' && (
              <div className="flex flex-col items-center justify-center gap-2.5 rounded-xl border border-border-tactical bg-surface-1 p-5 text-center">
                <Loader2
                  className="h-5 w-5 animate-spin text-amber-400"
                  aria-hidden="true"
                />
                <p className="text-sm font-medium text-slate-200">
                  Contacting Express API…
                </p>
                <p className="text-xs text-slate-400">
                  Waiting for response from {API_BASE_URL}/health
                </p>
              </div>
            )}

            {status === 'connected' && data && (
              <div className="space-y-3 rounded-xl border border-emerald-500/30 bg-emerald-500/8 p-4">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-emerald-200">
                      {data.message}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-300">
                      Environment:{' '}
                      <code className="rounded bg-surface-1 px-1.5 py-0.5 font-semibold text-emerald-300">
                        {data.environment}
                      </code>
                    </p>
                  </div>
                </div>
                <pre className="overflow-x-auto rounded-lg border border-border-tactical bg-canvas/80 p-3 text-[11px] leading-relaxed text-slate-300">
                  {JSON.stringify(data, null, 2)}
                </pre>
              </div>
            )}

            {status === 'error' && (
              <div className="space-y-3 rounded-xl border border-red-500/35 bg-red-500/10 p-4">
                <div className="flex items-start gap-2.5">
                  <XCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-red-400"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-red-200">
                      Backend Connection Failed
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-red-100/85">
                      {errorMessage}
                    </p>
                  </div>
                </div>
                <p className="text-[11px] text-slate-300">
                  Start the backend with{' '}
                  <code className="rounded bg-surface-1 px-1.5 py-0.5 text-amber-300">
                    npm run dev:server
                  </code>{' '}
                  and retry.
                </p>
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-border-tactical pt-3 text-[11px] text-slate-400">
            <span>
              {lastCheckedAt
                ? `Last checked: ${lastCheckedAt.toLocaleTimeString()}`
                : 'Initial check in progress'}
            </span>
            <button
              type="button"
              onClick={recheck}
              disabled={status === 'loading'}
              className="cursor-pointer font-semibold text-amber-400 transition-colors hover:text-amber-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Retry check
            </button>
          </div>
        </Card>
      </section>

      {/* Architecture Roadmap Section (Explicitly Planned) */}
      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-slate-100 sm:text-xl">
              Upcoming Platform Modules
            </h2>
            <p className="text-xs text-slate-400 sm:text-sm">
              Planned architecture milestones — not yet implemented in Phase 01.
            </p>
          </div>
          <StatusBadge tone="neutral">Scaffolding Only</StatusBadge>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PLANNED_MODULES.map((module) => {
            const Icon = module.icon;
            return (
              <Card key={module.title} className="flex flex-col gap-3 p-5">
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border ${module.accent}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="rounded-md border border-border-tactical bg-surface-2 px-2 py-0.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                    {module.phase} · Planned
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-100">
                    {module.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {module.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
};
