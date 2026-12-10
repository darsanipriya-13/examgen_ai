import React, { useMemo, useState } from 'react';
import {
  BloomLevel,
  DifficultyLevel,
  MarkValue,
  QuestionItem,
  QuestionStatus,
  QuestionType,
  Subject,
} from '../types/examgen';
import {
  BloomBadge,
  DifficultyIndicator,
  DiversityIndicator,
  StatusIndicator,
} from '../components/ui/Badges';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Edit3,
  FilePlus2,
  RefreshCw,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';

interface QuestionBankPageProps {
  subjects: Subject[];
  questions: QuestionItem[];
  onUpdateQuestion: (updated: QuestionItem) => void;
  onRegenerateQuestion: (questionId: string) => void;
  onAddToPaperBuilder: (questionId: string) => void;
  queuedForPaperIds: string[];
}

export const QuestionBankPage: React.FC<QuestionBankPageProps> = ({
  subjects,
  questions,
  onUpdateQuestion,
  onRegenerateQuestion,
  onAddToPaperBuilder,
  queuedForPaperIds,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [marksFilter, setMarksFilter] = useState<MarkValue | 'all'>('all');
  const [bloomFilter, setBloomFilter] = useState<BloomLevel | 'all'>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyLevel | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<QuestionType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<QuestionStatus | 'all'>('all');

  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [editingQuestion, setEditingQuestion] = useState<QuestionItem | null>(null);

  const subjectMap = useMemo(
    () => Object.fromEntries(subjects.map((s) => [s.id, s])),
    [subjects]
  );

  const filteredQuestions = useMemo(() => {
    const qLower = searchQuery.trim().toLowerCase();
    return questions.filter((item) => {
      if (subjectFilter !== 'all' && item.subjectId !== subjectFilter) return false;
      if (marksFilter !== 'all' && item.marks !== marksFilter) return false;
      if (bloomFilter !== 'all' && item.bloomLevel !== bloomFilter) return false;
      if (difficultyFilter !== 'all' && item.difficulty !== difficultyFilter) return false;
      if (typeFilter !== 'all' && item.questionType !== typeFilter) return false;
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (qLower) {
        const sub = subjectMap[item.subjectId];
        const haystack = `${item.id} ${item.prompt} ${item.topicName} ${item.courseOutcome} ${sub?.code ?? ''} ${sub?.shortName ?? ''}`.toLowerCase();
        if (!haystack.includes(qLower)) return false;
      }
      return true;
    });
  }, [
    questions,
    searchQuery,
    subjectFilter,
    marksFilter,
    bloomFilter,
    difficultyFilter,
    typeFilter,
    statusFilter,
    subjectMap,
  ]);

  const resetFilters = () => {
    setSearchQuery('');
    setSubjectFilter('all');
    setMarksFilter('all');
    setBloomFilter('all');
    setDifficultyFilter('all');
    setTypeFilter('all');
    setStatusFilter('all');
  };

  const handleToggleApprove = (item: QuestionItem) => {
    onUpdateQuestion({
      ...item,
      status: item.status === 'Approved' ? 'Pending Review' : 'Approved',
    });
  };

  const handleSaveModalEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingQuestion) return;
    onUpdateQuestion(editingQuestion);
    setEditingQuestion(null);
  };

  return (
    <div className="space-y-5">
      {/* Search & Multi-Facet Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions by keyword, topic, course code, or ID..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-indigo-600"
            />
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto shrink-0">
            {(['all', 'Approved', 'Pending Review', 'Draft'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  statusFilter === st
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {st === 'all' ? 'All Status' : st}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 items-center">
          <select
            aria-label="Filter by subject"
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            className="px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-700"
          >
            <option value="all">All Subjects</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.code} · {s.shortName}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by marks"
            value={marksFilter}
            onChange={(e) =>
              setMarksFilter(e.target.value === 'all' ? 'all' : (Number(e.target.value) as MarkValue))
            }
            className="px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-700"
          >
            <option value="all">All Marks</option>
            {[1, 2, 8, 10, 16].map((m) => (
              <option key={m} value={m}>
                {m} Marks
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by Bloom level"
            value={bloomFilter}
            onChange={(e) => setBloomFilter(e.target.value as BloomLevel | 'all')}
            className="px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-700"
          >
            <option value="all">All Bloom Levels</option>
            {(['Remember', 'Understand', 'Apply', 'Analyze', 'Evaluate', 'Create'] as BloomLevel[]).map(
              (b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              )
            )}
          </select>

          <select
            aria-label="Filter by difficulty"
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value as DifficultyLevel | 'all')}
            className="px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-700"
          >
            <option value="all">All Difficulties</option>
            {(['Easy', 'Medium', 'Hard'] as DifficultyLevel[]).map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by question type"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as QuestionType | 'all')}
            className="px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-700"
          >
            <option value="all">All Formats</option>
            {(['Theory', 'Numerical', 'Scenario-based'] as QuestionType[]).map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset ({filteredQuestions.length})
          </button>
        </div>
      </div>

      {/* Question Cards List */}
      {filteredQuestions.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-2">
          <p className="font-display text-base font-semibold text-slate-900">
            No matching questions found
          </p>
          <p className="text-xs text-slate-500">
            Try clearing one or more filters or generate new questions for this topic.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredQuestions.map((item) => {
            const sub = subjectMap[item.subjectId];
            const isExpanded = !!expandedIds[item.id];
            const inPaperQueue = queuedForPaperIds.includes(item.id);

            return (
              <article
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-3.5 hover:border-slate-300 transition-colors"
              >
                {/* Header Metadata */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-slate-900">
                      {item.id}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono font-semibold text-indigo-700">
                      {sub?.code} ({sub?.shortName})
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Unit {item.unitNumber} · {item.topicName}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono font-semibold text-slate-900">
                      {item.marks} Marks
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.questionType}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <BloomBadge level={item.bloomLevel} />
                    <DifficultyIndicator difficulty={item.difficulty} />
                    <StatusIndicator status={item.status} />
                  </div>
                </div>

                {/* Question Body */}
                <p className="text-sm text-slate-900 leading-relaxed font-medium">
                  {item.prompt}
                </p>

                {/* Footer & Interactive Controls */}
                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                    <DiversityIndicator score={item.diversityScore} />
                    <span className="font-mono tabular-nums">
                      {item.courseOutcome} · Used {item.usageCount}×
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                      }
                      className="inline-flex items-center gap-1 font-semibold text-indigo-700 hover:text-indigo-800 cursor-pointer"
                    >
                      {isExpanded ? (
                        <>
                          <ChevronUp className="w-3.5 h-3.5" />
                          Hide Answer
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-3.5 h-3.5" />
                          Answer Preview
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingQuestion(item)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onRegenerateQuestion(item.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Regenerate
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleApprove(item)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        item.status === 'Approved'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                          : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {item.status === 'Approved' ? 'Approved' : 'Approve'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToPaperBuilder(item.id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        inPaperQueue
                          ? 'bg-indigo-100 text-indigo-800 border border-indigo-200'
                          : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                      }`}
                    >
                      <FilePlus2 className="w-3.5 h-3.5" />
                      {inPaperQueue ? 'In Paper' : 'Add to Paper'}
                    </button>
                  </div>
                </div>

                {/* Expandable Answer Preview */}
                {isExpanded && (
                  <div className="pt-3 border-t border-slate-100 space-y-2.5 text-xs">
                    <div className="font-semibold text-slate-800">
                      Detailed Answer Key
                    </div>
                    <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3.5 text-slate-700 whitespace-pre-line leading-relaxed">
                      {item.answerKey}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {item.rubric.map((r, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between px-3 py-1.5 bg-slate-50 rounded border border-slate-200/70"
                        >
                          <span className="text-slate-700 truncate pr-2">{r.step}</span>
                          <span className="font-mono tabular-nums font-semibold text-indigo-700 shrink-0">
                            {r.marks}M
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Edit Question Modal */}
      {editingQuestion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50">
          <div className="bg-white border border-slate-200 rounded-xl w-full max-w-2xl p-6 shadow-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-display text-base font-bold text-slate-900">
                Edit Question · {editingQuestion.id}
              </h3>
              <button
                type="button"
                onClick={() => setEditingQuestion(null)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveModalEdit} className="mt-4 space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Marks
                  </label>
                  <select
                    value={editingQuestion.marks}
                    onChange={(e) =>
                      setEditingQuestion({
                        ...editingQuestion,
                        marks: Number(e.target.value) as MarkValue,
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white font-mono"
                  >
                    {[1, 2, 8, 10, 16].map((m) => (
                      <option key={m} value={m}>
                        {m} Marks
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Bloom&apos;s Level
                  </label>
                  <select
                    value={editingQuestion.bloomLevel}
                    onChange={(e) =>
                      setEditingQuestion({
                        ...editingQuestion,
                        bloomLevel: e.target.value as BloomLevel,
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
                  >
                    {(
                      ['Remember', 'Understand', 'Apply', 'Analyze', 'Evaluate', 'Create'] as BloomLevel[]
                    ).map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Difficulty
                  </label>
                  <select
                    value={editingQuestion.difficulty}
                    onChange={(e) =>
                      setEditingQuestion({
                        ...editingQuestion,
                        difficulty: e.target.value as DifficultyLevel,
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
                  >
                    {(['Easy', 'Medium', 'Hard'] as DifficultyLevel[]).map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Question Prompt
                </label>
                <textarea
                  rows={4}
                  required
                  value={editingQuestion.prompt}
                  onChange={(e) =>
                    setEditingQuestion({ ...editingQuestion, prompt: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Model Answer Key
                </label>
                <textarea
                  rows={5}
                  required
                  value={editingQuestion.answerKey}
                  onChange={(e) =>
                    setEditingQuestion({ ...editingQuestion, answerKey: e.target.value })
                  }
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-600"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingQuestion(null)}
                  className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
                >
                  Save Question
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
