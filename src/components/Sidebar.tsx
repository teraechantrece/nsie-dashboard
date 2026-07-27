import { useState } from 'react';
import {
  LayoutDashboard,
  ShieldCheck,
  GitBranch,
  BarChart3,
  ClipboardList,
  FolderOpen,
  MessageSquare,
  HelpCircle,
  Settings,
  Heart,
  ChevronRight,
  Cross,
} from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', active: true },
  { icon: GitBranch, label: '7 Income Streams' },
  { icon: BarChart3, label: 'Mission Impact' },
  { icon: ShieldCheck, label: 'Source Verification' },
  { icon: ClipboardList, label: 'Action Plan' },
  { icon: FolderOpen, label: 'Document Center' },
  { icon: MessageSquare, label: 'Communications' },
  { icon: HelpCircle, label: 'Help & Resources' },
  { icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  const [active, setActive] = useState('Overview');

  return (
    <aside className="fixed left-0 top-0 h-screen w-[240px] bg-[hsl(222,47%,5%)] border-r border-[hsl(222,30%,14%)] flex flex-col z-50">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-[hsl(222,30%,14%)]">
        <div className="w-9 h-9 rounded-lg bg-[hsl(174,72%,45%)] flex items-center justify-center">
          <Cross className="w-5 h-5 text-[hsl(222,47%,4%)]" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-bold tracking-wide text-white">NSIE</span>
          <span className="text-[10px] uppercase tracking-wider text-[hsl(215,16%,57%)]">
            Kingdom Wealth
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-3">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = active === item.label;
            return (
              <li key={item.label}>
                <button
                  onClick={() => setActive(item.label)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group ${
                    isActive
                      ? 'bg-[hsl(174,72%,45%)]/10 text-[hsl(174,72%,45%)]'
                      : 'text-[hsl(215,16%,57%)] hover:text-white hover:bg-[hsl(222,30%,14%)]'
                  }`}
                >
                  <item.icon className={`w-4.5 h-4.5 ${isActive ? 'text-[hsl(174,72%,45%)]' : ''}`} />
                  <span>{item.label}</span>
                  {isActive && (
                    <ChevronRight className="w-3.5 h-3.5 ml-auto opacity-60" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mission Card */}
      <div className="p-4 mx-3 mb-4 rounded-xl bg-[hsl(222,30%,14%)] border border-[hsl(222,30%,18%)]">
        <div className="flex items-center gap-2 mb-2">
          <Heart className="w-4 h-4 text-rose-400" />
          <span className="text-xs font-semibold text-white">Church Mission</span>
        </div>
        <p className="text-[11px] text-[hsl(215,16%,57%)] mb-3 leading-relaxed">
          Every income stream fuels the church's mission — outreach, community, and Kingdom impact.
        </p>
        <div className="w-full bg-[hsl(222,30%,10%)] rounded-full h-1.5 mb-2">
          <div className="bg-[hsl(174,72%,45%)] h-1.5 rounded-full" style={{ width: '68%' }} />
        </div>
        <p className="text-[10px] text-[hsl(174,72%,45%)] font-semibold">68% of monthly goal</p>
      </div>
    </aside>
  );
}
