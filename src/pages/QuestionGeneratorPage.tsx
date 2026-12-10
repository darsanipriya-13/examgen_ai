import React, { useEffect, useState } from 'react';
import {
  BloomLevel,
  DifficultyLevel,
  MarkValue,
  QuestionItem,
  QuestionType,
  Subject,
  UserProfile,
} from '../types/examgen';
import { BLOOM_METADATA, synthesizeMockQuestions } from '../data/mockData';
import {
  BloomBadge,
  DifficultyIndicator,
  DiversityIndicator,
} from '../components/ui/Badges';
import {
  Check,
  CheckCheck,
  ChevronDown,
  ChevronUp,
  Edit3,
  RefreshCw,
  Sparkles,
} from 'lucide-react';

interface QuestionGeneratorPageProps {
  user: UserProfile;
  subjects: Subject[];
  initialSubjectId: string;
  initialUnitId?: string;
  initialTopicTitle?: string;
  onSaveQuestions: (questions: QuestionItem[], approveImmediately: boolean) => void;
}

const MARKS_OPTIONS: MarkValue[] = [1, 2, 8, 10, 16];
const DIFFICULTY_OPTIONS: DifficultyLevel[] = ['Easy', 'Medium', 'Hard'];
const BLOOM_OPTIONS: BloomLevel[] = [
  'Remember',
  'Understand',
  'Apply',
  'Analyze',
  'Evaluate',
  'Create',
];
const TYPE_OPTIONS: QuestionType[] = ['Theory', 'Numerical', 'Scenario-based'];

export const QuestionGeneratorPage: React.FC<QuestionGeneratorPageProps> = ({
  user,
  subjects,
  initialSubjectId,
  initialUnitId,
  initialTopicTitle,
  onSaveQuestions,
}) => {
  const [subjectId, setSubjectId] = useState(initialSubjectId);
  const subject = subjects.find((s) => s.id === subjectId) || subjects[0];

  const [unitId, setUnitId] = useState(initialUnitId || subject.units[0]?.id || '');
  const activeUnit = subject.units.find((u) => u.id === unitId) || subject.units[0];

  const [topicName, setTopicName] = useState(
    initialTopicTitle || activeUnit?.topics[0]?.title || ''
  );

  const [marks, setMarks] = useState<MarkValue>(10);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('Medium');
  const [bloomLevel, setBloomLevel] = useState<BloomLevel>('Apply');
  const [questionType, setQuestionType] = useState<QuestionType>('Numerical');
  const [count, setCount] = useState<number>(3);

  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedList, setGeneratedList] = useState<QuestionItem[]>([]);
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [expandedAnswerIds, setExpandedAnswerIds] = useState<Record<string, boolean>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editPromptDraft, setEditPromptDraft] = useState('');
  const [editAnswerDraft, setEditAnswerDraft] = useState('');

  // Keep unit and topic synced when subject changes
  useEffect(() => {
    const firstUnit = subject.units[0];
    if (!subject.units.some((u) => u.id === unitId) && firstUnit) {
      setUnitId(firstUnit.id);
      setTopicName(firstUnit.topics[0]?.title ?? firstUnit.title);
    }
  }, [subject, unitId]);

  const handleUnitChange = (newUnitId: string) => {
    setUnitId(newUnitId);
    const u = subject.units.find((item) => item.id === newUnitId);
    setTopicName(u?.topics[0]?.title ?? u?.title ?? '');
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setSavedIds({});
    setTimeout(() => {
      const items = synthesizeMockQuestions({
        subject,
        unitId: activeUnit?.id || '',
        topicName: topicName || activeUnit?.title || '',
        marks,
        difficulty,
        bloomLevel,
        questionType,
        count,
        authorName: user.name,
      });
      setGeneratedList(items);
      setIsGenerating(false);
    }, 450);
  };

  const handleRegenerateSingle = (index: number) => {
    const replacement = synthesizeMockQuestions({
      subject,
      unitId: activeUnit?.id || '',
      topicName: topicName || activeUnit?.title || '',
      marks,
      difficulty,
      bloomLevel,
      questionType,
      count: 1,
      authorName: user.name,
    })[0];
    setGeneratedList((prev) => prev.map((q, idx) => (idx === index ? replacement : q)));
  };

  const handleSaveOne = (q: QuestionItem) => {
    if (savedIds[q.id]) return;
    onSaveQuestions([q], true);
    setSavedIds((prev) => ({ ...prev, [q.id]: true }));
  };

  const handleSaveAll = () => {
    const unsaved = generatedList.filter((q) => !savedIds[q.id]);
    if (unsaved.length === 0) return;
    onSaveQuestions(unsaved, true);
    const nextSaved = { ...savedIds };
    unsaved.forEach((q) => {
      nextSaved[q.id] = true;
    });
    setSavedIds(nextSaved);
  };

  const startEdit = (q: QuestionItem) => {
    setEditingId(q.id);
    setEditPromptDraft(q.prompt);
    setEditAnswerDraft(q.answerKey);
  };

  const saveEdit = (id: string) => {
    setGeneratedList((prev) =>
      prev.map((q) =>
        q.id === id ? { ...q, prompt: editPromptDraft, answerKey: editAnswerDraft } : q
      )
    );
    setEditingId(null);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* Left Configuration Panel */}
      <div className="xl:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div className="pb-3 border-b border-slate-100">
          <h2 className="font-display text-base font-bold text-slate-900">
            Question Generation Parameters
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure marks, Bloom&apos;s cognitive level, difficulty, and question format.
          </p>
        </div>

        {/* Subject & Unit */}
        <div className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Subject
            </label>
            <select
              value={subject.id}
              onChange={(e) => setSubjectId(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-600"
            >
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.code} — {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Syllabus Unit
              </label>
              <select
                value={activeUnit?.id || ''}
                onChange={(e) => handleUnitChange(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-600"
              >
                {subject.units.map((u) => (
                  <option key={u.id} value={u.id}>
                    Unit {u.number}: {u.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Target Topic
              </label>
              <select
                value={topicName}
                onChange={(e) => setTopicName(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-600"
              >
                {(activeUnit?.topics ?? []).map((t) => (
                  <option key={t.id} value={t.title}>
                    {t.courseOutcome} · {t.title}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Marks Tier */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Marks Allocation
          </label>
          <div className="grid grid-cols-5 gap-1.5 p-1 bg-slate-100 rounded-lg">
            {MARKS_OPTIONS.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMarks(m)}
                className={`py-2 text-xs font-mono font-semibold rounded-md transition-colors cursor-pointer ${
                  marks === m
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {m}M
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty & Question Type */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Difficulty Level
            </label>
            <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
              {DIFFICULTY_OPTIONS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDifficulty(d)}
                  className={`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    difficulty === d
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Question Format
            </label>
            <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
              {TYPE_OPTIONS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setQuestionType(t)}
                  className={`py-1.5 px-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer truncate ${
                    questionType === t
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t === 'Scenario-based' ? 'Scenario' : t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bloom's Taxonomy Level (All 6 Levels) */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold text-slate-700">
              Bloom&apos;s Taxonomy Level
            </label>
            <span className="text-[11px] font-mono text-indigo-700">
              {BLOOM_METADATA[bloomLevel].code} · {bloomLevel}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {BLOOM_OPTIONS.map((lvl) => {
              const meta = BLOOM_METADATA[lvl];
              const isSelected = bloomLevel === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setBloomLevel(lvl)}
                  className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-900">
                    <span>{lvl}</span>
                    <span className="font-mono text-[11px] text-slate-500">
                      {meta.code}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 truncate mt-0.5">
                    {meta.verbs.slice(0, 2).join(', ')}
                  </div>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-slate-500 mt-2">
            {BLOOM_METADATA[bloomLevel].description}
          </p>
        </div>

        {/* Question Count */}
        <div>
          <div className="flex items-center justify-between text-xs mb-1.5">
            <label className="font-semibold text-slate-700">
              Number of Questions
            </label>
            <span className="font-mono tabular-nums font-bold text-indigo-700">
              {count} questions
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={8}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-full accent-indigo-600 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] font-mono text-slate-400">
            <span>1</span>
            <span>4</span>
            <span>8</span>
          </div>
        </div>

        <button
          type="button"
          disabled={isGenerating}
          onClick={handleGenerate}
          className="w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-slate-900 to-indigo-800 hover:from-slate-800 hover:to-indigo-700 disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <Sparkles className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
          <span>{isGenerating ? 'Synthesizing Questions...' : 'Generate Questions'}</span>
        </button>
      </div>

      {/* Right Generated Output Workspace */}
      <div className="xl:col-span-7 space-y-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">
              Generated Question Preview
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Review, edit, regenerate, or approve generated items into your Question Bank.
            </p>
          </div>
          {generatedList.length > 0 && (
            <button
              type="button"
              onClick={handleSaveAll}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <CheckCheck className="w-4 h-4" />
              Approve &amp; Save All ({generatedList.filter((q) => !savedIds[q.id]).length})
            </button>
          )}
        </div>

        {generatedList.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
            <div className="w-12 h-12 rounded-xl bg-slate-100 text-indigo-700 flex items-center justify-center mx-auto">
              <Sparkles className="w-6 h-6" />
            </div>
            <h4 className="font-display text-base font-semibold text-slate-900">
              Ready to synthesize {subject.shortName} questions
            </h4>
            <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
              Select your target unit, marks tier ({marks}M), Bloom&apos;s level (
              {bloomLevel}), and click &ldquo;Generate Questions&rdquo; to produce
              syllabus-grounded exam items with step-by-step marking rubrics.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {generatedList.map((q, index) => {
              const isSaved = !!savedIds[q.id];
              const isExpanded = !!expandedAnswerIds[q.id];
              const isEditing = editingId === q.id;

              return (
                <div
                  key={q.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 space-y-4"
                >
                  {/* Top Metadata Strip (unboxed text + semantic badges) */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-slate-900">
                        #{index + 1} · {q.id}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono font-semibold text-indigo-700">
                        {q.marks} Marks
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        Unit {q.unitNumber} ({q.courseOutcome})
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{q.questionType}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <BloomBadge level={q.bloomLevel} />
                      <DifficultyIndicator difficulty={q.difficulty} />
                    </div>
                  </div>

                  {/* Prompt or Edit Form */}
                  {isEditing ? (
                    <div className="space-y-3 bg-slate-50 border border-slate-200 rounded-lg p-3.5">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          Question Prompt
                        </label>
                        <textarea
                          rows={3}
                          value={editPromptDraft}
                          onChange={(e) => setEditPromptDraft(e.target.value)}
                          className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-600"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          Answer Key Solution
                        </label>
                        <textarea
                          rows={3}
                          value={editAnswerDraft}
                          onChange={(e) => setEditAnswerDraft(e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-600"
                        />
                      </div>
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="px-3 py-1.5 text-xs text-slate-600 cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => saveEdit(q.id)}
                          className="px-3 py-1.5 rounded-md bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
                        >
                          Save Changes
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-slate-900 leading-relaxed font-medium">
                      {q.prompt}
                    </p>
                  )}

                  {/* Diversity + Action Footer */}
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-4">
                      <DiversityIndicator score={q.diversityScore} />
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedAnswerIds((prev) => ({
                            ...prev,
                            [q.id]: !prev[q.id],
                          }))
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-indigo-700 cursor-pointer"
                      >
                        {isExpanded ? (
                          <>
                            <ChevronUp className="w-3.5 h-3.5" />
                            Hide Answer Key
                          </>
                        ) : (
                          <>
                            <ChevronDown className="w-3.5 h-3.5" />
                            Answer Key &amp; Rubric
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => startEdit(q)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRegenerateSingle(index)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700 cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Regenerate
                      </button>
                      <button
                        type="button"
                        disabled={isSaved}
                        onClick={() => handleSaveOne(q)}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          isSaved
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-slate-900 hover:bg-slate-800 text-white'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                        {isSaved ? 'Saved to Bank' : 'Approve & Save'}
                      </button>
                    </div>
                  </div>

                  {/* Expanded Answer Key & Rubric */}
                  {isExpanded && (
                    <div className="pt-3 border-t border-slate-100 space-y-3 text-xs">
                      <div>
                        <div className="font-semibold text-slate-800 mb-1">
                          Model Solution
                        </div>
                        <p className="text-slate-700 whitespace-pre-line leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-200/70">
                          {q.answerKey}
                        </p>
                      </div>
                      <div>
                        <div className="font-semibold text-slate-800 mb-1.5">
                          Marking Scheme Breakdown ({q.marks} Marks)
                        </div>
                        <div className="divide-y divide-slate-100 border border-slate-200/70 rounded-lg overflow-hidden">
                          {q.rubric.map((r, rIdx) => (
                            <div
                              key={rIdx}
                              className="flex items-center justify-between px-3 py-2 bg-white"
                            >
                              <span className="text-slate-700">{r.step}</span>
                              <span className="font-mono tabular-nums font-semibold text-indigo-700 ml-3 shrink-0">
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
            })}
          </div>
        )}
      </div>
    </div>
  );
};
