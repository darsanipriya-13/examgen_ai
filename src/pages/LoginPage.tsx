import React, { useState } from 'react';
import { LOGIN_HERO_IMAGE, ROLE_USERS } from '../data/mockData';
import { UserProfile, UserRole } from '../types/examgen';
import {
  ArrowRight,
  BookOpen,
  Check,
  GraduationCap,
  Lock,
  Mail,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';

interface LoginPageProps {
  onLogin: (user: UserProfile) => void;
}

const ROLE_OPTIONS: {
  role: UserRole;
  title: string;
  subtitle: string;
  capabilities: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  {
    role: 'Faculty',
    title: 'Faculty Member',
    subtitle: 'Course authoring & paper assembly',
    capabilities: 'Upload syllabi · Generate questions · Build exam papers',
    icon: BookOpen,
  },
  {
    role: 'HOD',
    title: 'Head of Department',
    subtitle: 'Curriculum oversight & quality review',
    capabilities: 'Approve question banks · Audit Bloom balance · Assign faculty',
    icon: UserCheck,
  },
  {
    role: 'Admin',
    title: 'Exam Controller / Admin',
    subtitle: 'Institutional patterns & governance',
    capabilities: 'Configure exam blueprints · Manage departments · Finalize schedules',
    icon: ShieldCheck,
  },
];

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('Faculty');
  const [email, setEmail] = useState<string>(ROLE_USERS.Faculty.email);
  const [password, setPassword] = useState<string>('••••••••••••');
  const [imageFailed, setImageFailed] = useState(false);

  const activePersona = ROLE_USERS[selectedRole];

  const handleSelectRole = (role: UserRole) => {
    setSelectedRole(role);
    setEmail(ROLE_USERS[role].email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({
      ...activePersona,
      email: email.trim() || activePersona.email,
    });
  };

  return (
    <div className="min-h-screen bg-white grid grid-cols-1 lg:grid-cols-12">
      {/* Left Architectural Panel */}
      <div className="relative lg:col-span-5 xl:col-span-6 bg-slate-950 text-white flex flex-col justify-between p-8 lg:p-12 overflow-hidden min-h-[340px]">
        {!imageFailed && (
          <img
            src={LOGIN_HERO_IMAGE}
            alt="Modern university computer science atrium"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-indigo-950/60"
          aria-hidden="true"
        />

        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shadow-sm border border-indigo-400/30">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-display text-lg font-bold tracking-tight text-white">
              ExamGen AI
            </span>
          </div>
        </div>

        <div className="relative z-10 max-w-xl my-10 lg:my-0 space-y-6">
          <h1 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight [text-wrap:balance]">
            Intelligent Question Bank &amp; Exam Paper Generator
          </h1>
          <p className="text-slate-200 text-base leading-relaxed max-w-lg">
            Built for Computer Science &amp; Engineering departments to extract structured
            syllabi, synthesize Bloom-calibrated questions, and assemble balanced university
            question papers with verified answer keys.
          </p>

          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/15">
            <div>
              <div className="font-mono text-2xl font-bold tabular-nums text-white">
                6 Levels
              </div>
              <div className="text-xs text-slate-300 mt-1">
                Bloom&apos;s Taxonomy alignment
              </div>
            </div>
            <div>
              <div className="font-mono text-2xl font-bold tabular-nums text-white">
                1–16M
              </div>
              <div className="text-xs text-slate-300 mt-1">
                Tiered rubric mark schemes
              </div>
            </div>
            <div>
              <div className="font-mono text-2xl font-bold tabular-nums text-white">
                100%
              </div>
              <div className="text-xs text-slate-300 mt-1">
                Unit &amp; CO traceability
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-slate-300 flex items-center gap-3">
          <span>Department of Computer Science &amp; Engineering</span>
          <span aria-hidden="true">·</span>
          <span>Academic Assessment Suite</span>
        </div>
      </div>

      {/* Right Authentication & Role Selector Panel */}
      <div className="lg:col-span-7 xl:col-span-6 flex items-center justify-center p-6 sm:p-10 lg:p-14 bg-white">
        <div className="w-full max-w-lg space-y-8">
          <div>
            <p className="text-xs font-medium text-indigo-700 mb-2">
              Institutional Access Portal
            </p>
            <h2 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
              Sign in to your academic workspace
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              Select your departmental role to preview permissions and workspace controls.
            </p>
          </div>

          {/* Role Selection */}
          <div className="space-y-3">
            <label className="block text-xs font-semibold text-slate-700">
              Select Institutional Role
            </label>
            <div className="grid grid-cols-1 gap-2.5">
              {ROLE_OPTIONS.map((item) => {
                const Icon = item.icon;
                const isSelected = selectedRole === item.role;
                const persona = ROLE_USERS[item.role];
                return (
                  <button
                    key={item.role}
                    type="button"
                    onClick={() => handleSelectRole(item.role)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all duration-150 flex items-center gap-3.5 cursor-pointer ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/50 ring-1 ring-indigo-600'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                    }`}
                  >
                    <img
                      src={persona.avatarUrl}
                      alt={persona.name}
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-lg object-cover border border-slate-200 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              isSelected ? 'text-indigo-700' : 'text-slate-500'
                            }`}
                          />
                          <span className="font-display text-sm font-semibold text-slate-900">
                            {item.title}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-slate-500 truncate">
                          {persona.name}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1 truncate">
                        {item.capabilities}
                      </p>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center border shrink-0 ${
                        isSelected
                          ? 'bg-indigo-600 border-indigo-600 text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Credentials Form */}
          <form onSubmit={handleSubmit} className="space-y-4 pt-2 border-t border-slate-100">
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Institutional Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-5 rounded-lg bg-gradient-to-r from-slate-900 to-indigo-900 hover:from-slate-800 hover:to-indigo-800 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-150 shadow-sm cursor-pointer"
            >
              <span>Continue as {selectedRole}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
