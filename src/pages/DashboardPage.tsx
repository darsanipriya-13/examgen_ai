import React from 'react';
import {
  ActivityLogItem,
  ExamPaper,
  NavPage,
  QuestionItem,
  Subject,
  UploadedDocument,
  UserProfile,
} from '../types/examgen';
import {
  BloomDistributionChart,
  DifficultyBreakdownChart,
} from '../components/ui/Charts';
import { ArrowRight, BookOpen, FileCheck2, FileUp, Sparkles } from 'lucide-react';

interface DashboardPageProps {
  user: UserProfile;
  subjects: Subject[];
  questions: QuestionItem[];
  examPapers: ExamPaper[];
  documents: UploadedDocument[];
  activities: ActivityLogItem[];
  onNavigate: (page: NavPage) => void;
  onSelectSubjectAndGo: (subjectId: string, page: NavPage) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  user,
  subjects,
  questions,
  examPapers,
  documents,
  activities,
  onNavigate,
  onSelectSubjectAndGo,
}) => {
  const approvedCount = questions.filter((q) => q.status === 'Approved').length;
  const approvedPct = questions.length
    ? Math.round((approvedCount / questions.length) * 100)
    : 0;
  const analyzedSubjects = subjects.filter((s) => s.syllabusStatus === 'Analyzed').length;
  const totalUnits = subjects.reduce((acc, s) => acc + s.units.length, 0);
  const coveredUnits = new Set(questions.map((q) => q.unitId)).size;
  const coveragePct = totalUnits ? Math.round((coveredUnits / totalUnits) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Top Welcome Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
            Welcome back, {user.name}
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            {user.designation} · {user.department} · {subjects.length} active CSE courses
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('upload')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <FileUp className="w-3.5 h-3.5 text-slate-500" />
            Upload Syllabus
          </button>
          <button
            type="button"
            onClick={() => onNavigate('paper-builder')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <FileCheck2 className="w-3.5 h-3.5" />
            Open Paper Builder
          </button>
        </div>
      </div>

      {/* 4-Column KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs font-medium text-slate-500">Question Bank Total</div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-mono text-3xl font-bold tabular-nums text-slate-900">
              {questions.length}
            </span>
            <span className="text-xs font-medium text-indigo-700">
              {approvedPct}% approved
            </span>
          </div>
          <div className="mt-3 text-xs text-slate-500">
            <span className="font-mono tabular-nums font-medium text-slate-700">
              {approvedCount}
            </span>{' '}
            verified ·{' '}
            <span className="font-mono tabular-nums font-medium text-slate-700">
              {questions.length - approvedCount}
            </span>{' '}
            in review
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs font-medium text-slate-500">Unit Syllabus Coverage</div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-mono text-3xl font-bold tabular-nums text-slate-900">
              {coveragePct}%
            </span>
            <span className="text-xs font-medium text-emerald-700">
              {coveredUnits}/{totalUnits} units
            </span>
          </div>
          <div className="mt-3 h-1.5 w-full bg-slate-100 rounded-sm overflow-hidden">
            <div
              className="h-full bg-indigo-600"
              style={{ width: `${coveragePct}%` }}
            />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs font-medium text-slate-500">Exam Papers Built</div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-mono text-3xl font-bold tabular-nums text-slate-900">
              {examPapers.length}
            </span>
            <span className="text-xs font-medium text-slate-600">
              {examPapers.filter((p) => p.status === 'Finalized').length} finalized
            </span>
          </div>
          <div className="mt-3 text-xs text-slate-500">
            Ready for question paper &amp; key export
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs font-medium text-slate-500">Analyzed Documents</div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-mono text-3xl font-bold tabular-nums text-slate-900">
              {documents.length}
            </span>
            <span className="text-xs font-medium text-indigo-700">
              {analyzedSubjects}/{subjects.length} courses
            </span>
          </div>
          <div className="mt-3 text-xs text-slate-500">
            Syllabi, past papers &amp; lecture notes
          </div>
        </div>
      </div>

      {/* Subject Overview Grid */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900">
              CSE Subject Overview
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Select a course to inspect syllabus units or launch smart question generation.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('subjects')}
            className="text-xs font-semibold text-indigo-700 hover:text-indigo-800 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            Manage all subjects
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 pt-5">
          {subjects.map((sub) => {
            const subQs = questions.filter((q) => q.subjectId === sub.id);
            const subApproved = subQs.filter((q) => q.status === 'Approved').length;
            const unitIds = new Set(subQs.map((q) => q.unitId));
            const subCov = sub.units.length
              ? Math.round((unitIds.size / sub.units.length) * 100)
              : 0;

            return (
              <div
                key={sub.id}
                className="border border-slate-200 rounded-xl p-4 hover:border-indigo-300 transition-colors flex flex-col justify-between bg-slate-50/40"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span className="font-mono font-semibold text-indigo-700">
                      {sub.code}
                    </span>
                    <span>Sem {sub.semester} · {sub.credits} Credits</span>
                  </div>
                  <h4 className="font-display text-sm font-semibold text-slate-900 leading-snug">
                    {sub.name}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">{sub.coordinator}</p>

                  <div className="mt-4 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-600">Unit coverage</span>
                      <span className="font-mono tabular-nums font-semibold text-slate-900">
                        {subCov}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-200/70 rounded-sm overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-slate-800 to-indigo-600"
                        style={{ width: `${subCov}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs text-slate-600 font-mono tabular-nums">
                    <span>{sub.units.length} units</span>
                    <span>{subQs.length} Qs ({subApproved} ok)</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectSubjectAndGo(sub.id, 'analysis')}
                    className="text-xs font-medium text-slate-700 hover:text-indigo-700 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Syllabus
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectSubjectAndGo(sub.id, 'generator')}
                    className="text-xs font-semibold text-indigo-700 hover:text-indigo-800 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Generate
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Analytics + Activity Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
            <div>
              <h3 className="font-display text-base font-semibold text-slate-900">
                Bloom&apos;s Taxonomy Distribution
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Cognitive level spread across all question banks
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('analytics')}
              className="text-xs font-semibold text-indigo-700 hover:text-indigo-800 cursor-pointer"
            >
              Details
            </button>
          </div>
          <BloomDistributionChart questions={questions} />
        </div>

        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
          <div className="pb-4 mb-4 border-b border-slate-100">
            <h3 className="font-display text-base font-semibold text-slate-900">
              Difficulty Mix
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Easy, Medium &amp; Hard calibration balance
            </p>
          </div>
          <DifficultyBreakdownChart questions={questions} />
        </div>

        <div className="lg:col-span-3 bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
          <div className="pb-4 mb-4 border-b border-slate-100">
            <h3 className="font-display text-base font-semibold text-slate-900">
              Recent Activity
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Latest departmental updates
            </p>
          </div>
          <div className="divide-y divide-slate-100">
            {activities.slice(0, 5).map((act) => (
              <div key={act.id} className="py-3 first:pt-0 last:pb-0">
                <p className="text-xs text-slate-800 leading-relaxed">
                  <span className="font-semibold">{act.actor}</span> {act.action}{' '}
                  <span className="font-medium text-indigo-700">{act.target}</span>
                </p>
                <div className="text-[11px] text-slate-400 mt-1">{act.timestamp}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
