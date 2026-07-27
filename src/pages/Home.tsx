import { useState } from 'react';
import {
  Search,
  Bell,
  ChevronDown,
  CheckCircle2,
  MapPin,
  Landmark,
  TrendingUp,
  ArrowRight,
  FileText,
  ChevronRight,
  Info,
  Shield,
  Download,
  Heart,
  Home as HomeIcon,
  Utensils,
  Users,
  HandHeart,
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import CircularProgress from '../components/CircularProgress';

/* Status Badge */
function StatusBadge({ status }: { status: 'ready' | 'conditional' | 'not-ready' }) {
  const styles = {
    ready: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
    conditional: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
    'not-ready': 'bg-rose-500/15 text-rose-400 border-rose-500/25',
  };
  const labels = {
    ready: 'MISSION READY',
    conditional: 'GROWING',
    'not-ready': 'BUILDING',
  };
  return (
    <span
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold tracking-wide border ${styles[status]}`}
    >
      <Shield className="w-4 h-4" />
      {labels[status]}
    </span>
  );
}

/* Source Verification Item */
interface SourceItemProps {
  icon: React.ElementType;
  title: string;
  status: 'verified' | 'review' | 'in-progress';
  source: string;
  date: string;
}

function SourceItem({ icon: Icon, title, status, source, date }: SourceItemProps) {
  const statusStyles = {
    verified: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
    review: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
    'in-progress': 'bg-sky-500/15 text-sky-400 border-sky-500/25',
  };
  const statusLabels = {
    verified: 'Verified',
    review: 'Review required',
    'in-progress': 'In progress',
  };

  return (
    <div className="flex items-center gap-4 py-3.5 group cursor-pointer hover:bg-white/[0.02] -mx-4 px-4 rounded-lg transition-colors">
      <div className="w-9 h-9 rounded-lg bg-[hsl(222,30%,14%)] border border-[hsl(222,30%,18%)] flex items-center justify-center shrink-0">
        <Icon className="w-4 h-4 text-[hsl(174,72%,45%)]" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white">{title}</p>
      </div>
      <span
        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${statusStyles[status]}`}
      >
        {statusLabels[status]}
      </span>
      <div className="hidden sm:block text-right min-w-[140px]">
        <p className="text-xs text-[hsl(215,16%,57%)]">{source}</p>
        <p className="text-[11px] text-[hsl(215,16%,45%)]">{date}</p>
      </div>
      <ChevronRight className="w-4 h-4 text-[hsl(215,16%,45%)] group-hover:text-white transition-colors" />
    </div>
  );
}

/* Income Stream Step */
interface StreamStepProps {
  number: number;
  title: string;
  description: string;
  active?: boolean;
  completed?: boolean;
  isLast?: boolean;
}

function StreamStep({
  number,
  title,
  description,
  active,
  completed,
  isLast,
}: StreamStepProps) {
  return (
    <div className="relative flex gap-3 flex-1">
      <div className="flex flex-col items-center">
        <div
          className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 border-2 ${
            completed
              ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
              : active
              ? 'bg-[hsl(174,72%,45%)]/20 border-[hsl(174,72%,45%)] text-[hsl(174,72%,45%)]'
              : 'bg-[hsl(222,30%,14%)] border-[hsl(222,30%,22%)] text-[hsl(215,16%,57%)]'
          }`}
        >
          {completed ? <CheckCircle2 className="w-4 h-4" /> : number}
        </div>
        {!isLast && (
          <div className="w-0.5 flex-1 min-h-[20px] bg-[hsl(222,30%,18%)] mt-1" />
        )}
      </div>
      <div className="pb-5">
        <p className={`text-sm font-semibold ${active ? 'text-white' : completed ? 'text-emerald-300' : 'text-[hsl(215,16%,57%)]'}`}>
          {title}
        </p>
        <p className="text-xs text-[hsl(215,16%,57%)] mt-0.5 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

/* Blocker Item */
interface BlockerProps {
  icon: React.ElementType;
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
}

function BlockerItem({ icon: Icon, title, description, impact }: BlockerProps) {
  const impactStyles = {
    high: 'bg-rose-500/15 text-rose-400 border-rose-500/25',
    medium: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
    low: 'bg-sky-500/15 text-sky-400 border-sky-500/25',
  };

  return (
    <div className="flex items-start gap-3 py-3 group cursor-pointer hover:bg-white/[0.02] -mx-4 px-4 rounded-lg transition-colors">
      <div className="w-9 h-9 rounded-lg bg-[hsl(222,30%,14%)] border border-[hsl(222,30%,18%)] flex items-center justify-center shrink-0 mt-0.5">
        <Icon className="w-4 h-4 text-[hsl(174,72%,45%)]" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white">{title}</p>
        <p className="text-xs text-[hsl(215,16%,57%)] mt-0.5 leading-relaxed">{description}</p>
      </div>
      <span
        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border shrink-0 ${impactStyles[impact]}`}
      >
        {impact.charAt(0).toUpperCase() + impact.slice(1)} impact
      </span>
    </div>
  );
}

/* Mission Impact Card */
function MissionImpactCard() {
  return (
    <div className="col-span-12 rounded-xl p-0.5 bg-gradient-to-r from-[hsl(174,72%,35%)] via-[hsl(174,72%,45%)] to-[hsl(190,72%,50%)]">
      <div className="rounded-[10px] bg-[hsl(222,47%,5%)] p-5 h-full">
        <div className="flex flex-col lg:flex-row lg:items-center gap-5">
          {/* Left: Icon + Title */}
          <div className="flex items-start gap-4 flex-1">
            <div className="w-12 h-12 rounded-xl bg-[hsl(174,72%,45%)]/15 border border-[hsl(174,72%,45%)]/25 flex items-center justify-center shrink-0">
              <Heart className="w-6 h-6 text-[hsl(174,72%,45%)]" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-400 text-[10px] font-bold uppercase tracking-wider">
                  Church Mission
                </span>
              </div>
              <h3 className="text-base font-bold text-white">
                Your Income Streams Fuel the Mission
              </h3>
              <p className="text-sm text-[hsl(215,16%,57%)] mt-1 leading-relaxed">
                As each member builds 7 streams of income, a portion flows directly to the church's mission — outreach, community, and Kingdom impact.
              </p>
            </div>
          </div>

          {/* Middle: Mission stats */}
          <div className="flex gap-6 lg:gap-8 shrink-0">
            <div className="text-center">
              <p className="text-xl font-extrabold text-white">12</p>
              <p className="text-[10px] text-[hsl(215,16%,57%)] uppercase tracking-wider mt-0.5">Families served</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-extrabold text-white">340</p>
              <p className="text-[10px] text-[hsl(215,16%,57%)] uppercase tracking-wider mt-0.5">Outreach events</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-extrabold text-white">$4,200</p>
              <p className="text-[10px] text-[hsl(215,16%,57%)] uppercase tracking-wider mt-0.5">Monthly giving</p>
            </div>
          </div>

          {/* Right: CTA */}
          <div className="shrink-0">
            <a
              href="/business-credit-report.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[hsl(174,72%,45%)] text-[hsl(222,47%,4%)] text-sm font-bold hover:bg-[hsl(174,72%,50%)] transition-colors shadow-lg shadow-[hsl(174,72%,45%)]/20"
            >
              <Download className="w-4 h-4" />
              Download Free Guide
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Main Home Page */
export default function Home() {
  const [member] = useState('Deacon Marcus Johnson');

  return (
    <div className="min-h-screen bg-[hsl(222,47%,4%)]">
      <Sidebar />

      {/* Main Content */}
      <div className="ml-[240px]">
        {/* Top Header */}
        <header className="sticky top-0 z-40 glass border-b border-[hsl(222,30%,14%)] px-6 py-3 flex items-center justify-between">
          <div className="relative w-[380px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[hsl(215,16%,45%)]" />
            <input
              type="text"
              placeholder="Search income streams, documents, or actions"
              className="w-full bg-[hsl(222,30%,10%)] border border-[hsl(222,30%,18%)] rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder:text-[hsl(215,16%,45%)] focus:outline-none focus:border-[hsl(174,72%,45%)]/50 focus:ring-1 focus:ring-[hsl(174,72%,45%)]/20 transition-all"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative w-9 h-9 rounded-lg bg-[hsl(222,30%,10%)] border border-[hsl(222,30%,18%)] flex items-center justify-center hover:border-[hsl(174,72%,45%)]/30 transition-colors">
              <Bell className="w-4 h-4 text-[hsl(215,16%,57%)]" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">
                2
              </span>
            </button>
            <div className="flex items-center gap-2.5 pl-4 border-l border-[hsl(222,30%,18%)]">
              <div className="w-8 h-8 rounded-full bg-[hsl(174,72%,45%)]/20 border border-[hsl(174,72%,45%)]/30 flex items-center justify-center">
                <span className="text-xs font-bold text-[hsl(174,72%,45%)]">MJ</span>
              </div>
              <div className="hidden md:flex items-center gap-1 cursor-pointer">
                <span className="text-sm font-medium text-white">Deacon Marcus</span>
                <ChevronDown className="w-3.5 h-3.5 text-[hsl(215,16%,57%)]" />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6 max-w-[1400px]">
          {/* Title Row */}
          <div className="flex items-start justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white mb-1">Income Stream Readiness</h1>
              <p className="text-sm text-[hsl(215,16%,57%)]">
                Building 7 streams. Fueling the mission. Changing lives.
              </p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="text-[11px] uppercase tracking-wider text-[hsl(215,16%,57%)] font-medium">
                Church Member
              </span>
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[hsl(222,30%,10%)] border border-[hsl(222,30%,18%)] text-sm text-white hover:border-[hsl(174,72%,45%)]/30 transition-colors">
                {member}
                <ChevronDown className="w-3.5 h-3.5 text-[hsl(215,16%,57%)]" />
              </button>
            </div>
          </div>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-12 gap-5">
            {/* Mission Impact Card */}
            <MissionImpactCard />

            {/* Readiness Overview Card */}
            <div className="col-span-12 lg:col-span-7 card-gradient border border-[hsl(222,30%,14%)] rounded-xl p-5">
              <div className="flex items-center gap-2 mb-5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[hsl(215,16%,57%)]">
                  Readiness Overview
                </h2>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <StatusBadge status="conditional" />
              </div>

              <div className="grid grid-cols-2 gap-6">
                {/* Score */}
                <div className="relative">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[hsl(215,16%,57%)] mb-2">
                    Income Readiness Score
                  </p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-6xl font-extrabold text-white text-glow-teal">72</span>
                    <span className="text-xl text-[hsl(215,16%,45%)] font-medium">/100</span>
                  </div>
                  <p className="text-sm text-[hsl(215,16%,57%)] mt-2 leading-relaxed">
                    4 of 7 income streams active.<br />
                    Address gaps to unlock full mission giving.
                  </p>
                </div>

                {/* Evidence Completeness */}
                <div className="flex justify-center">
                  <CircularProgress
                    percentage={68}
                    size={130}
                    strokeWidth={10}
                    color="hsl(174, 72%, 45%)"
                    label="Stream Documentation"
                  />
                </div>
              </div>

              <div className="flex items-center gap-4 mt-6 pt-4 border-t border-[hsl(222,30%,14%)]">
                <div className="flex items-center gap-1.5 text-xs text-[hsl(215,16%,57%)]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Last updated: July 27, 2026
                </div>
                <div className="text-xs text-[hsl(215,16%,45%)]">
                  Next review: August 3, 2026
                </div>
              </div>
            </div>

            {/* Source Verification Card */}
            <div className="col-span-12 lg:col-span-5 card-gradient border border-[hsl(222,30%,14%)] rounded-xl p-5">
              <div className="flex items-center justify-between mb-1">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[hsl(215,16%,57%)]">
                  Income Verification
                </h2>
                <button className="text-xs font-medium text-[hsl(174,72%,45%)] hover:text-[hsl(174,72%,55%)] transition-colors flex items-center gap-1">
                  View all sources <ChevronRight className="w-3 h-3" />
                </button>
              </div>

              <div className="mt-3 divide-y divide-[hsl(222,30%,14%)]">
                <SourceItem
                  icon={Landmark}
                  title="Primary employment"
                  status="verified"
                  source="Delta Airlines"
                  date="Verified"
                />
                <SourceItem
                  icon={Landmark}
                  title="Side business (landscaping)"
                  status="verified"
                  source="Self-employed"
                  date="Verified"
                />
                <SourceItem
                  icon={TrendingUp}
                  title="Investment dividends"
                  status="in-progress"
                  source="Fidelity"
                  date="In progress"
                />
                <SourceItem
                  icon={MapPin}
                  title="Rental property income"
                  status="review"
                  source="Zillow / Lease docs"
                  date="Review required"
                />
              </div>
            </div>

            {/* 7 Streams of Income */}
            <div className="col-span-12 lg:col-span-7 card-gradient border border-[hsl(222,30%,14%)] rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[hsl(215,16%,57%)]">
                    7 Streams of Income
                  </h2>
                  <Info className="w-3.5 h-3.5 text-[hsl(215,16%,45%)]" />
                </div>
                <button className="text-xs font-medium text-[hsl(174,72%,45%)] hover:text-[hsl(174,72%,55%)] transition-colors flex items-center gap-1">
                  View all streams <ChevronRight className="w-3 h-3" />
                </button>
              </div>

              <div className="flex gap-4">
                <div className="flex-1">
                  <StreamStep
                    number={1}
                    title="Primary Employment"
                    description="Full-time job / career income"
                    completed
                  />
                  <StreamStep
                    number={2}
                    title="Side Business"
                    description="Landscaping & lawn care service"
                    completed
                  />
                  <StreamStep
                    number={3}
                    title="Investment Dividends"
                    description="Stocks, bonds, mutual funds"
                    active
                  />
                  <StreamStep
                    number={4}
                    title="Rental Property"
                    description="Single-family rental income"
                    isLast
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-4">
                <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[hsl(174,72%,45%)] text-[hsl(222,47%,4%)] text-sm font-semibold hover:bg-[hsl(174,72%,50%)] transition-colors">
                  <ArrowRight className="w-4 h-4" />
                  Activate next stream
                </button>
                <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[hsl(222,30%,14%)] border border-[hsl(222,30%,18%)] text-white text-sm font-medium hover:bg-[hsl(222,30%,18%)] transition-colors">
                  <FileText className="w-4 h-4 text-[hsl(215,16%,57%)]" />
                  View income ledger
                </button>
              </div>
            </div>

            {/* What Blocks Mission Growth */}
            <div className="col-span-12 lg:col-span-5 card-gradient border border-[hsl(222,30%,14%)] rounded-xl p-5">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[hsl(215,16%,57%)]">
                    What Blocks Mission Growth
                  </h2>
                  <Info className="w-3.5 h-3.5 text-[hsl(215,16%,45%)]" />
                </div>
              </div>

              <div className="mt-3 divide-y divide-[hsl(222,30%,14%)]">
                <BlockerItem
                  icon={HomeIcon}
                  title="Rental property not documented"
                  description="Lease agreement and property deed need review for income verification."
                  impact="high"
                />
                <BlockerItem
                  icon={TrendingUp}
                  title="Investment account not linked"
                  description="Fidelity brokerage account connection pending authorization."
                  impact="medium"
                />
              </div>

              <button className="mt-3 w-full text-xs font-medium text-[hsl(174,72%,45%)] hover:text-[hsl(174,72%,55%)] transition-colors flex items-center justify-center gap-1 py-2">
                View all blockers <ChevronRight className="w-3 h-3" />
              </button>
            </div>

            {/* Mission Metrics Row */}
            <div className="col-span-12 grid grid-cols-4 gap-4">
              <div className="card-gradient border border-[hsl(222,30%,14%)] rounded-xl p-4 text-center">
                <HomeIcon className="w-5 h-5 text-[hsl(174,72%,45%)] mx-auto mb-2" />
                <p className="text-2xl font-extrabold text-white">12</p>
                <p className="text-[11px] text-[hsl(215,16%,57%)] uppercase tracking-wider">Families served</p>
              </div>
              <div className="card-gradient border border-[hsl(222,30%,14%)] rounded-xl p-4 text-center">
                <Utensils className="w-5 h-5 text-[hsl(174,72%,45%)] mx-auto mb-2" />
                <p className="text-2xl font-extrabold text-white">340</p>
                <p className="text-[11px] text-[hsl(215,16%,57%)] uppercase tracking-wider">Outreach events</p>
              </div>
              <div className="card-gradient border border-[hsl(222,30%,14%)] rounded-xl p-4 text-center">
                <Users className="w-5 h-5 text-[hsl(174,72%,45%)] mx-auto mb-2" />
                <p className="text-2xl font-extrabold text-white">28</p>
                <p className="text-[11px] text-[hsl(215,16%,57%)] uppercase tracking-wider">Members Active</p>
              </div>
              <div className="card-gradient border border-[hsl(222,30%,14%)] rounded-xl p-4 text-center">
                <HandHeart className="w-5 h-5 text-[hsl(174,72%,45%)] mx-auto mb-2" />
                <p className="text-2xl font-extrabold text-white">$4,200</p>
                <p className="text-[11px] text-[hsl(215,16%,57%)] uppercase tracking-wider">Monthly Giving</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
