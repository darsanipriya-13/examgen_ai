import React, { useMemo, useState } from 'react';
import {
  FacultyMember,
  MarkValue,
  QuestionItem,
  QuestionType,
  Subject,
} from '../types/examgen';
import {
  BloomDistributionChart,
  DifficultyBreakdownChart,
  UnitCoverageChart,
} from '../components/ui/Charts';

interface AnalyticsPageProps {
  subjects: Subject[];
  questions: QuestionItem[];
  faculty: FacultyMember[];
}

const MARKS_TIERS: MarkValue[] = [1, 2, 8, 10, 16];
const QUESTION_TYPES: QuestionType[] = ['Theory', 'Numerical', 'Scenario-based'];

export const AnalyticsPage: React.FC<AnalyticsPageProps> = ({
  subjects,
  questions,
  faculty,
}) => {
  const [subjectFilter, setSubjectFilter] = useState<string>('all');

  const scopedQuestions = useMemo(
    () =>
      subjectFilter === 'all'
        ? questions
        : questions.filter((q) => q.subjectId === subjectFilter),
    [questions, subjectFilter]
  );

  const selectedSubject =
    subjects.find((s) => s.id === subjectFilter) || subjects[0];

  const highOrderCount = scopedQuestions.filter((q) =>
    ['Analyze', 'Evaluate', 'Create'].includes(q.bloomLevel)
  ).length;
  const highOrderPct = scopedQuestions.length
    ? Math.round((highOrderCount / scopedQuestions.length) * 100)
    : 0;

  const avgDiversity = scopedQuestions.length
    ? Math.round(
        scopedQuestions.reduce((acc, q) => acc + q.diversityScore, 0) /
          scopedQuestions.length
      )
    : 0;

  const approvedCount = scopedQuestions.filter((q) => q.status === 'Approved').length;
  const approvedPct = scopedQuestions.length
    ? Math.round((approvedCount / scopedQuestions.length) * 100)
    : 0;

  return (
    <div className="space-y-6">
      {/* Scope Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900">
            Curriculum &amp; Assessment Analytics
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Track Bloom&apos;s cognitive balance, difficulty spread, unit coverage, and mark
            tier readiness.
          </p>
        </div>

        <select
          aria-label="Filter analytics by subject"
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          className="px-3.5 py-2 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-800 cursor-pointer"
        >
          <option value="all">All CSE Subjects ({questions.length} Qs)</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.code} — {s.name}
            </option>
          ))}
        </select>
      </div>

      {/* 4 KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Scoped Questions</div>
          <div className="font-mono text-3xl font-bold tabular-nums text-slate-900 mt-1.5">
            {scopedQuestions.length}
          </div>
          <div className="text-xs text-slate-500 mt-2">
            Across{' '}
            <span className="font-mono font-semibold text-slate-800">
              {new Set(scopedQuestions.map((q) => q.unitId)).size}
            </span>{' '}
            active units
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Higher-Order Thinking (L4–L6)</div>
          <div className="font-mono text-3xl font-bold tabular-nums text-indigo-700 mt-1.5">
            {highOrderPct}%
          </div>
          <div className="text-xs text-slate-500 mt-2">
            Analyze, Evaluate &amp; Create ({highOrderCount} Qs)
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Mean Question Diversity</div>
          <div className="font-mono text-3xl font-bold tabular-nums text-slate-900 mt-1.5">
            {avgDiversity}%
          </div>
          <div className="text-xs text-slate-500 mt-2">
            Low semantic overlap across bank
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Approval Readiness</div>
          <div className="font-mono text-3xl font-bold tabular-nums text-emerald-700 mt-1.5">
            {approvedPct}%
          </div>
          <div className="text-xs text-slate-500 mt-2">
            {approvedCount} approved · {scopedQuestions.length - approvedCount} pending
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
          <h3 className="font-display text-base font-semibold text-slate-900 mb-1">
            Bloom&apos;s Taxonomy Distribution
          </h3>
          <p className="text-xs text-slate-500 mb-5">
            All six cognitive levels from Remember (L1) to Create (L6)
          </p>
          <BloomDistributionChart questions={scopedQuestions} />
        </div>

        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
          <h3 className="font-display text-base font-semibold text-slate-900 mb-1">
            Difficulty Distribution
          </h3>
          <p className="text-xs text-slate-500 mb-5">
            Proportional balance of Easy, Medium, and Hard questions
          </p>
          <DifficultyBreakdownChart questions={scopedQuestions} />
        </div>
      </div>

      {/* Unit Coverage & Marks Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display text-base font-semibold text-slate-900">
                Unit Coverage · {selectedSubject.code}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Question density across all 5 syllabus units
              </p>
            </div>
          </div>
          <UnitCoverageChart subject={selectedSubject} questions={questions} />
        </div>

        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
          <h3 className="font-display text-base font-semibold text-slate-900 mb-1">
            Marks Tier × Format Matrix
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Count of questions available by mark weight and style
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-semibold text-slate-500">
                  <th className="py-2.5 pr-4">Marks Tier</th>
                  {QUESTION_TYPES.map((t) => (
                    <th key={t} className="py-2.5 px-3 text-right">
                      {t}
                    </th>
                  ))}
                  <th className="py-2.5 pl-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs font-mono tabular-nums">
                {MARKS_TIERS.map((m) => {
                  const rowQs = scopedQuestions.filter((q) => q.marks === m);
                  return (
                    <tr key={m} className="hover:bg-slate-50/70">
                      <td className="py-2.5 pr-4 font-semibold text-slate-900">
                        {m} Marks
                      </td>
                      {QUESTION_TYPES.map((t) => (
                        <td key={t} className="py-2.5 px-3 text-right text-slate-600">
                          {rowQs.filter((q) => q.questionType === t).length}
                        </td>
                      ))}
                      <td className="py-2.5 pl-3 text-right font-bold text-indigo-700">
                        {rowQs.length}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Faculty Contribution Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <h3 className="font-display text-base font-semibold text-slate-900">
            Faculty Authoring Contributions
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Departmental question bank throughput by coordinator
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold text-slate-500">
                <th className="py-3 px-5">Faculty Member</th>
                <th className="py-3 px-4">Designation</th>
                <th className="py-3 px-4">Assigned Courses</th>
                <th className="py-3 px-5 text-right">Questions Authored</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {faculty.map((f) => (
                <tr key={f.id} className="hover:bg-slate-50/60">
                  <td className="py-3 px-5 font-semibold text-slate-900">{f.name}</td>
                  <td className="py-3 px-4 text-slate-600">{f.designation}</td>
                  <td className="py-3 px-4 font-mono text-indigo-700">
                    {f.assignedSubjectIds
                      .map((id) => subjects.find((s) => s.id === id)?.shortName)
                      .filter(Boolean)
                      .join(' · ')}
                  </td>
                  <td className="py-3 px-5 text-right font-mono tabular-nums font-bold text-slate-900">
                    {f.questionsAuthored}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
