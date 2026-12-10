import React, { useMemo, useState } from 'react';
import { ExamPaper, QuestionItem, Subject } from '../types/examgen';
import { BloomBadge, DifficultyIndicator } from '../components/ui/Badges';
import { Edit3, FileCheck2, Printer, Save, Search, X } from 'lucide-react';

interface AnswerKeysPageProps {
  subjects: Subject[];
  questions: QuestionItem[];
  examPapers: ExamPaper[];
  onUpdateQuestion: (updated: QuestionItem) => void;
}

export const AnswerKeysPage: React.FC<AnswerKeysPageProps> = ({
  subjects,
  questions,
  examPapers,
  onUpdateQuestion,
}) => {
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [paperFilter, setPaperFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [answerDraft, setAnswerDraft] = useState('');

  const subjectMap = useMemo(
    () => Object.fromEntries(subjects.map((s) => [s.id, s])),
    [subjects]
  );

  const displayedQuestions = useMemo(() => {
    let base = questions;

    if (paperFilter !== 'all') {
      const selectedPaper = examPapers.find((p) => p.id === paperFilter);
      if (selectedPaper) {
        const paperQIds = new Set(selectedPaper.sections.flatMap((s) => s.questionIds));
        base = base.filter((q) => paperQIds.has(q.id));
      }
    }

    if (subjectFilter !== 'all') {
      base = base.filter((q) => q.subjectId === subjectFilter);
    }

    if (search.trim()) {
      const sLower = search.trim().toLowerCase();
      base = base.filter(
        (q) =>
          q.id.toLowerCase().includes(sLower) ||
          q.prompt.toLowerCase().includes(sLower) ||
          q.answerKey.toLowerCase().includes(sLower) ||
          q.topicName.toLowerCase().includes(sLower)
      );
    }

    return base;
  }, [questions, examPapers, paperFilter, subjectFilter, search]);

  const beginEdit = (q: QuestionItem) => {
    setEditingId(q.id);
    setAnswerDraft(q.answerKey);
  };

  const saveAnswer = (q: QuestionItem) => {
    onUpdateQuestion({ ...q, answerKey: answerDraft });
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      {/* Filter & Print Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 no-print">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search answer keys, formulas, or question ID..."
              className="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-indigo-600"
            />
          </div>

          <select
            aria-label="Filter by subject"
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-700"
          >
            <option value="all">All Subjects</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.code} · {s.shortName}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by exam paper"
            value={paperFilter}
            onChange={(e) => setPaperFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-700"
          >
            <option value="all">All Question Solutions</option>
            {examPapers.map((p) => (
              <option key={p.id} value={p.id}>
                Paper: {p.title}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
        >
          <Printer className="w-4 h-4" />
          Print Answer Key Booklet
        </button>
      </div>

      {/* Solution Cards */}
      <div className="space-y-4 print-only-container">
        {displayedQuestions.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-2">
            <FileCheck2 className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="font-display text-sm font-semibold text-slate-900">
              No matching answer keys
            </p>
            <p className="text-xs text-slate-500">
              Adjust the subject or exam paper filter to inspect solutions.
            </p>
          </div>
        ) : (
          displayedQuestions.map((q) => {
            const sub = subjectMap[q.subjectId];
            const isEditing = editingId === q.id;

            return (
              <div
                key={q.id}
                className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-bold text-slate-900">{q.id}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono font-semibold text-indigo-700">
                      {sub?.code} ({sub?.shortName})
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Unit {q.unitNumber} · {q.topicName}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono font-semibold text-slate-900">
                      {q.marks} Marks
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <BloomBadge level={q.bloomLevel} />
                    <DifficultyIndicator difficulty={q.difficulty} />
                    {!isEditing && (
                      <button
                        type="button"
                        onClick={() => beginEdit(q)}
                        className="no-print inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        Edit Key
                      </button>
                    )}
                  </div>
                </div>

                <div className="text-sm font-semibold text-slate-900 leading-relaxed">
                  {q.prompt}
                </div>

                {isEditing ? (
                  <div className="space-y-3 bg-slate-50 border border-indigo-200 rounded-lg p-4">
                    <label className="block text-xs font-semibold text-slate-700">
                      Edit Detailed Solution
                    </label>
                    <textarea
                      rows={5}
                      value={answerDraft}
                      onChange={(e) => setAnswerDraft(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-600"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-slate-200 bg-white text-xs text-slate-600 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => saveAnswer(q)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
                      >
                        <Save className="w-3.5 h-3.5" />
                        Save Solution
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    <div className="lg:col-span-8 bg-slate-50 border border-slate-200/80 rounded-lg p-4">
                      <div className="text-[11px] font-semibold text-slate-500 mb-1.5">
                        Model Answer &amp; Derivation
                      </div>
                      <p className="text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                        {q.answerKey}
                      </p>
                    </div>

                    <div className="lg:col-span-4 border border-slate-200 rounded-lg p-4 bg-white">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 mb-2">
                        <span>Marking Rubric</span>
                        <span className="font-mono text-indigo-700">{q.marks}M Total</span>
                      </div>
                      <div className="divide-y divide-slate-100">
                        {q.rubric.map((r, idx) => (
                          <div
                            key={idx}
                            className="py-2 first:pt-0 last:pb-0 flex items-start justify-between gap-2 text-xs"
                          >
                            <span className="text-slate-700 leading-snug">{r.step}</span>
                            <span className="font-mono tabular-nums font-semibold text-indigo-700 shrink-0">
                              {r.marks}M
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
