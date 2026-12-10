import React, { useState } from 'react';
import { NavPage, Subject, UserProfile } from '../types/examgen';
import {
  BarChart3,
  BookMarked,
  BrainCircuit,
  Database,
  FileCheck2,
  FileSpreadsheet,
  FileUp,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Network,
  Plus,
  Settings2,
  X,
} from 'lucide-react';

interface LayoutProps {
  user: UserProfile;
  activePage: NavPage;
  onNavigate: (page: NavPage) => void;
  onLogout: () => void;
  subjects: Subject[];
  selectedSubjectId: string;
  onSelectSubject: (id: string) => void;
  pendingApprovalCount: number;
  children: React.ReactNode;
}

interface NavGroup {
  label: string;
  items: {
    id: NavPage;
    label: string;
    icon: React.FC<{ className?: string }>;
    badge?: number;
  }[];
}

const PAGE_TITLES: Record<NavPage, { section: string; title: string }> = {
  dashboard: { section: 'Overview', title: 'Academic Dashboard' },
  subjects: { section: 'Curriculum', title: 'Subjects & Syllabus Units' },
  upload: { section: 'Curriculum', title: 'Document Upload Center' },
  analysis: { section: 'AI Intelligence', title: 'Syllabus Analysis' },
  generator: { section: 'AI Intelligence', title: 'Smart Question Generator' },
  'question-bank': { section: 'Assessment Studio', title: 'Question Bank' },
  'paper-builder': { section: 'Assessment Studio', title: 'Exam Paper Builder' },
  'answer-keys': { section: 'Assessment Studio', title: 'Answer Key Management' },
  analytics: { section: 'Insights', title: 'Question & Coverage Analytics' },
  admin: { section: 'Governance', title: 'HOD & Admin Panel' },
};

export const Layout: React.FC<LayoutProps> = ({
  user,
  activePage,
  onNavigate,
  onLogout,
  subjects,
  selectedSubjectId,
  onSelectSubject,
  pendingApprovalCount,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navGroups: NavGroup[] = [
    {
      label: 'Overview',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'analytics', label: 'Analytics', icon: BarChart3 },
      ],
    },
    {
      label: 'Curriculum & AI',
      items: [
        { id: 'subjects', label: 'Subjects & Units', icon: BookMarked },
        { id: 'upload', label: 'Document Upload', icon: FileUp },
        { id: 'analysis', label: 'Syllabus Analysis', icon: Network },
        { id: 'generator', label: 'Question Generator', icon: BrainCircuit },
      ],
    },
    {
      label: 'Assessment Studio',
      items: [
        {
          id: 'question-bank',
          label: 'Question Bank',
          icon: Database,
          badge: pendingApprovalCount > 0 ? pendingApprovalCount : undefined,
        },
        { id: 'paper-builder', label: 'Exam Paper Builder', icon: FileSpreadsheet },
        { id: 'answer-keys', label: 'Answer Keys', icon: FileCheck2 },
      ],
    },
    {
      label: 'Governance',
      items: [{ id: 'admin', label: 'HOD / Admin Panel', icon: Settings2 }],
    },
  ];

  const currentTitle = PAGE_TITLES[activePage];

  const handleNavClick = (page: NavPage) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-slate-950 text-slate-200 select-none">
      {/* Brand Header */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-slate-800/80 shrink-0">
        <button
          type="button"
          onClick={() => handleNavClick('dashboard')}
          className="flex items-center gap-2.5 text-left cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shrink-0">
            <GraduationCap className="w-4 h-4 text-white" />
          </div>
          <span className="font-display text-base font-bold tracking-tight text-white whitespace-nowrap">
            ExamGen AI
          </span>
        </button>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-1.5 text-slate-400 hover:text-white cursor-pointer"
          aria-label="Close navigation menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
        {navGroups.map((group) => (
          <div key={group.label}>
            <div className="px-3 mb-2 text-[11px] font-semibold tracking-wide text-slate-400">
              {group.label}
            </div>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'text-slate-300 hover:text-white hover:bg-slate-900'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? 'text-white' : 'text-slate-400'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.badge !== undefined && (
                      <span
                        className={`font-mono tabular-nums text-[11px] px-1.5 py-0.5 rounded ${
                          isActive
                            ? 'bg-indigo-500 text-white'
                            : 'bg-slate-800 text-amber-300'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User Account Footer */}
      <div className="p-4 border-t border-slate-800/80 shrink-0">
        <div className="flex items-center gap-3">
          <img
            src={user.avatarUrl}
            alt={user.name}
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-lg object-cover border border-slate-700 shrink-0"
          />
          <div className="min-w-0 flex-1">
            <div className="text-xs font-semibold text-white truncate">{user.name}</div>
            <div className="text-[11px] text-slate-400 truncate">
              {user.role} · CSE Dept
            </div>
          </div>
          <button
            type="button"
            onClick={onLogout}
            title="Sign out or switch role"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 no-print">
        <div className="fixed inset-y-0 left-0 w-64 z-30">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div
            className="fixed inset-0 bg-slate-950/60"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-64 max-w-full h-full z-10">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar (3-zone contract) */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between gap-4 sticky top-0 z-20 no-print">
          {/* Left: Hamburger + Breadcrumb Title */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer shrink-0"
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="hidden sm:inline text-slate-400 whitespace-nowrap">
                {currentTitle.section}
              </span>
              <span className="hidden sm:inline text-slate-300" aria-hidden="true">
                /
              </span>
              <h1 className="font-display font-semibold text-slate-900 truncate">
                {currentTitle.title}
              </h1>
            </div>
          </div>

          {/* Right: Active Subject Selector + Primary CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <select
              aria-label="Active subject filter"
              value={selectedSubjectId}
              onChange={(e) => onSelectSubject(e.target.value)}
              className="hidden md:block text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 cursor-pointer max-w-[220px]"
            >
              {subjects.map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {sub.code} · {sub.shortName} (Sem {sub.semester})
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() =>
                onNavigate(activePage === 'generator' ? 'paper-builder' : 'generator')
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>
                {activePage === 'generator' ? 'Build Exam Paper' : 'Generate Questions'}
              </span>
            </button>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
