import React, { useMemo, useState } from 'react';
import {
  ExamPaper,
  ExamPaperSectionInstance,
  ExamPattern,
  QuestionItem,
  Subject,
} from '../types/examgen';
import { BloomBadge, DifficultyIndicator } from '../components/ui/Badges';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Eye,
  FileCheck2,
  FileSpreadsheet,
  GripVertical,
  Plus,
  Printer,
  Sparkles,
  Trash2,
} from 'lucide-react';

interface ExamPaperBuilderPageProps {
  subjects: Subject[];
  selectedSubjectId: string;
  questions: QuestionItem[];
  patterns: ExamPattern[];
  examPapers: ExamPaper[];
  onSavePaper: (paper: ExamPaper) => void;
  queuedQuestionIds: string[];
  onClearQueuedQuestion: (qId: string) => void;
}

type ViewMode = 'builder' | 'paper-preview' | 'key-preview';

export const ExamPaperBuilderPage: React.FC<ExamPaperBuilderPageProps> = ({
  subjects,
  selectedSubjectId,
  questions,
  patterns,
  examPapers,
  onSavePaper,
  queuedQuestionIds,
  onClearQueuedQuestion,
}) => {
  const [viewMode, setViewMode] = useState<ViewMode>('builder');
  const [subjectId, setSubjectId] = useState(selectedSubjectId);
  const [patternId, setPatternId] = useState(patterns[0]?.id ?? '');
  const [paperTitle, setPaperTitle] = useState('End-Semester University Examination — Set B');
  const [academicTerm, setAcademicTerm] = useState('Odd Semester 2026–27');
  const [examDate, setExamDate] = useState('2026-12-20');
  const [savedNotice, setSavedNotice] = useState(false);

  const activeSubject = subjects.find((s) => s.id === subjectId) || subjects[0];
  const activePattern = patterns.find((p) => p.id === patternId) || patterns[0];

  const [sections, setSections] = useState<ExamPaperSectionInstance[]>(() => {
    const firstPat = patterns[0];
    if (!firstPat) return [];
    const defaultQs = questions.filter((q) => q.subjectId === selectedSubjectId);
    return firstPat.sections.map((sec) => ({
      sectionId: sec.id,
      label: sec.label,
      title: sec.title,
      marksPerQuestion: sec.marksPerQuestion,
      targetCount: sec.questionCount,
      questionIds: defaultQs
        .filter((q) => q.marks === sec.marksPerQuestion)
        .slice(0, sec.questionCount)
        .map((q) => q.id),
    }));
  });

  // Drag-and-drop state
  const [draggedItem, setDraggedItem] = useState<{
    questionId: string;
    fromSectionId: string | null;
  } | null>(null);

  const [bankSearch, setBankSearch] = useState('');

  const questionMap = useMemo(
    () => Object.fromEntries(questions.map((q) => [q.id, q])),
    [questions]
  );

  const handlePatternChange = (newPatternId: string) => {
    setPatternId(newPatternId);
    const pat = patterns.find((p) => p.id === newPatternId);
    if (!pat) return;
    setSections(
      pat.sections.map((sec) => ({
        sectionId: sec.id,
        label: sec.label,
        title: sec.title,
        marksPerQuestion: sec.marksPerQuestion,
        targetCount: sec.questionCount,
        questionIds: [],
      }))
    );
  };

  const handleSubjectChange = (newSubId: string) => {
    setSubjectId(newSubId);
    setSections((prev) => prev.map((sec) => ({ ...sec, questionIds: [] })));
  };

  const handleAutoGenerate = () => {
    const subjectQs = questions.filter((q) => q.subjectId === activeSubject.id);
    const allOrdered = [
      ...subjectQs.filter((q) => q.status === 'Approved'),
      ...subjectQs.filter((q) => q.status !== 'Approved'),
    ];
    const usedIds = new Set<string>();

    const populated = sections.map((sec) => {
      // Exact mark match first, then closest marks
      const exactMatches = allOrdered.filter(
        (q) => q.marks === sec.marksPerQuestion && !usedIds.has(q.id)
      );
      const fallbackMatches = allOrdered.filter(
        (q) => q.marks !== sec.marksPerQuestion && !usedIds.has(q.id)
      );
      const chosen = [...exactMatches, ...fallbackMatches].slice(0, sec.targetCount);
      chosen.forEach((q) => usedIds.add(q.id));
      return {
        ...sec,
        questionIds: chosen.map((q) => q.id),
      };
    });
    setSections(populated);
  };

  const addQuestionToSection = (sectionId: string, questionId: string) => {
    setSections((prev) =>
      prev.map((sec) => {
        if (sec.sectionId !== sectionId) return sec;
        if (sec.questionIds.includes(questionId)) return sec;
        return { ...sec, questionIds: [...sec.questionIds, questionId] };
      })
    );
    if (queuedQuestionIds.includes(questionId)) {
      onClearQueuedQuestion(questionId);
    }
  };

  const removeQuestionFromSection = (sectionId: string, questionId: string) => {
    setSections((prev) =>
      prev.map((sec) =>
        sec.sectionId === sectionId
          ? { ...sec, questionIds: sec.questionIds.filter((id) => id !== questionId) }
          : sec
      )
    );
  };

  const moveQuestionInSection = (
    sectionId: string,
    index: number,
    direction: -1 | 1
  ) => {
    setSections((prev) =>
      prev.map((sec) => {
        if (sec.sectionId !== sectionId) return sec;
        const target = index + direction;
        if (target < 0 || target >= sec.questionIds.length) return sec;
        const nextIds = [...sec.questionIds];
        const temp = nextIds[index];
        nextIds[index] = nextIds[target];
        nextIds[target] = temp;
        return { ...sec, questionIds: nextIds };
      })
    );
  };

  const handleDropOnSection = (targetSectionId: string, targetIndex?: number) => {
    if (!draggedItem) return;
    const { questionId, fromSectionId } = draggedItem;

    setSections((prev) => {
      // Remove from source if dragged from another/same section
      const cleaned = prev.map((sec) => {
        if (fromSectionId && sec.sectionId === fromSectionId) {
          return {
            ...sec,
            questionIds: sec.questionIds.filter((id) => id !== questionId),
          };
        }
        return sec;
      });

      // Insert into target section
      return cleaned.map((sec) => {
        if (sec.sectionId !== targetSectionId) return sec;
        const filtered = sec.questionIds.filter((id) => id !== questionId);
        if (targetIndex !== undefined) {
          filtered.splice(targetIndex, 0, questionId);
        } else {
          filtered.push(questionId);
        }
        return { ...sec, questionIds: filtered };
      });
    });

    if (queuedQuestionIds.includes(questionId)) {
      onClearQueuedQuestion(questionId);
    }
    setDraggedItem(null);
  };

  const selectedIdsSet = useMemo(
    () => new Set(sections.flatMap((s) => s.questionIds)),
    [sections]
  );

  const currentMarksTotal = sections.reduce(
    (sum, sec) => sum + sec.questionIds.length * sec.marksPerQuestion,
    0
  );

  const selectedQuestionsList = sections.flatMap((s) =>
    s.questionIds.map((id) => questionMap[id]).filter(Boolean)
  );

  const coveredUnitsCount = new Set(selectedQuestionsList.map((q) => q.unitNumber)).size;

  const availablePool = useMemo(() => {
    const qLower = bankSearch.trim().toLowerCase();
    return questions.filter((q) => {
      const isQueued = queuedQuestionIds.includes(q.id);
      if (q.subjectId !== activeSubject.id && !isQueued) return false;
      if (qLower) {
        return (
          q.prompt.toLowerCase().includes(qLower) ||
          q.topicName.toLowerCase().includes(qLower) ||
          q.id.toLowerCase().includes(qLower)
        );
      }
      return true;
    });
  }, [questions, activeSubject.id, bankSearch, queuedQuestionIds]);

  const handleSavePaper = () => {
    const paper: ExamPaper = {
      id: `EP-${Date.now().toString().slice(-6)}`,
      title: paperTitle,
      subjectId: activeSubject.id,
      patternId: activePattern.id,
      academicTerm,
      examDate,
      durationMinutes: activePattern.durationMinutes,
      totalMarks: currentMarksTotal || activePattern.totalMarks,
      instructions: activePattern.instructions,
      sections,
      status: currentMarksTotal >= activePattern.totalMarks ? 'Finalized' : 'Draft',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    onSavePaper(paper);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleLoadSavedPaper = (paper: ExamPaper) => {
    setSubjectId(paper.subjectId);
    setPatternId(paper.patternId);
    setPaperTitle(paper.title);
    setAcademicTerm(paper.academicTerm);
    setExamDate(paper.examDate);
    setSections(paper.sections);
  };

  return (
    <div className="space-y-6">
      {/* Top Mode Bar & Saved Papers Strip */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 no-print">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit overflow-x-auto">
          <button
            type="button"
            onClick={() => setViewMode('builder')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'builder'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            Builder Workspace
          </button>
          <button
            type="button"
            onClick={() => setViewMode('paper-preview')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'paper-preview'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Question Paper Preview
          </button>
          <button
            type="button"
            onClick={() => setViewMode('key-preview')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'key-preview'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileCheck2 className="w-3.5 h-3.5" />
            Answer Key Preview
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {examPapers.length > 0 && (
            <select
              aria-label="Load saved exam paper"
              defaultValue=""
              onChange={(e) => {
                const found = examPapers.find((p) => p.id === e.target.value);
                if (found) handleLoadSavedPaper(found);
              }}
              className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700"
            >
              <option value="" disabled>
                Load Saved Paper ({examPapers.length})
              </option>
              {examPapers.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          )}

          <button
            type="button"
            onClick={handleAutoGenerate}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Auto-Generate Balanced Paper
          </button>

          <button
            type="button"
            onClick={handleSavePaper}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {savedNotice ? 'Paper Saved!' : 'Save Paper'}
          </button>
        </div>
      </div>

      {/* BUILDER VIEW */}
      {viewMode === 'builder' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left 8 cols: Metadata + Drag-and-Drop Sections */}
          <div className="xl:col-span-8 space-y-5">
            {/* Blueprint Settings */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Examination Title
                </label>
                <input
                  type="text"
                  value={paperTitle}
                  onChange={(e) => setPaperTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-medium border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-600"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Course / Subject
                </label>
                <select
                  value={activeSubject.id}
                  onChange={(e) => handleSubjectChange(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
                >
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.code} · {s.shortName}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Exam Pattern
                </label>
                <select
                  value={activePattern.id}
                  onChange={(e) => handlePatternChange(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
                >
                  {patterns.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.examType} ({p.totalMarks}M)
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Academic Term
                </label>
                <input
                  type="text"
                  value={academicTerm}
                  onChange={(e) => setAcademicTerm(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Exam Date
                </label>
                <input
                  type="date"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-mono border border-slate-200 rounded-lg"
                />
              </div>

              <div className="flex flex-col justify-end">
                <div className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                  <span className="text-slate-500">Target Marks</span>
                  <span className="font-mono tabular-nums font-bold text-indigo-700">
                    {currentMarksTotal} / {activePattern.totalMarks}M
                  </span>
                </div>
              </div>
            </div>

            {/* Drag-and-Drop Sections */}
            {sections.map((sec) => {
              const secTotal = sec.questionIds.length * sec.marksPerQuestion;
              const secTargetTotal = sec.targetCount * sec.marksPerQuestion;

              return (
                <div
                  key={sec.sectionId}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => handleDropOnSection(sec.sectionId)}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden"
                >
                  <div className="px-5 py-3.5 bg-slate-50/70 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-mono text-xs font-bold text-indigo-700 mr-2">
                        {sec.label}
                      </span>
                      <span className="font-display text-sm font-bold text-slate-900">
                        {sec.title}
                      </span>
                    </div>
                    <div className="font-mono tabular-nums text-xs text-slate-600">
                      {sec.questionIds.length}/{sec.targetCount} Qs ·{' '}
                      <span className="font-semibold text-slate-900">
                        {secTotal}/{secTargetTotal} Marks
                      </span>
                    </div>
                  </div>

                  <div className="p-4 space-y-2.5 min-h-[100px]">
                    {sec.questionIds.length === 0 ? (
                      <div className="border-2 border-dashed border-slate-200 rounded-lg p-6 text-center text-xs text-slate-400">
                        Drag questions here from the Question Pool or click &ldquo;+&rdquo;
                        to add {sec.marksPerQuestion}-mark questions.
                      </div>
                    ) : (
                      sec.questionIds.map((qId, idx) => {
                        const q = questionMap[qId];
                        if (!q) return null;
                        return (
                          <div
                            key={`${sec.sectionId}-${qId}`}
                            draggable
                            onDragStart={() =>
                              setDraggedItem({
                                questionId: qId,
                                fromSectionId: sec.sectionId,
                              })
                            }
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={(e) => {
                              e.stopPropagation();
                              handleDropOnSection(sec.sectionId, idx);
                            }}
                            className="border border-slate-200 rounded-lg p-3.5 bg-white hover:border-indigo-300 transition-colors flex items-start gap-3 cursor-grab active:cursor-grabbing"
                          >
                            <GripVertical className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                            <div className="flex-1 min-w-0 space-y-1.5">
                              <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                                <span className="font-mono font-bold text-slate-900">
                                  Q{idx + 1}
                                </span>
                                <span>·</span>
                                <span className="font-mono text-indigo-700 font-semibold">
                                  {sec.marksPerQuestion}M
                                </span>
                                <span>·</span>
                                <span>
                                  Unit {q.unitNumber} ({q.courseOutcome})
                                </span>
                                <BloomBadge level={q.bloomLevel} compact />
                                <DifficultyIndicator difficulty={q.difficulty} />
                              </div>
                              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                                {q.prompt}
                              </p>
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() =>
                                  moveQuestionInSection(sec.sectionId, idx, -1)
                                }
                                disabled={idx === 0}
                                className="p-1 rounded text-slate-400 hover:text-slate-800 disabled:opacity-30 cursor-pointer"
                                title="Move up"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  moveQuestionInSection(sec.sectionId, idx, 1)
                                }
                                disabled={idx === sec.questionIds.length - 1}
                                className="p-1 rounded text-slate-400 hover:text-slate-800 disabled:opacity-30 cursor-pointer"
                                title="Move down"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  removeQuestionFromSection(sec.sectionId, qId)
                                }
                                className="p-1 rounded text-slate-400 hover:text-rose-600 cursor-pointer"
                                title="Remove question"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right 4 cols: Live Balance Meter + Draggable Question Pool */}
          <div className="xl:col-span-4 space-y-5">
            {/* Marks & Coverage Summary */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <h3 className="font-display text-sm font-bold text-slate-900">
                Paper Balance &amp; Coverage
              </h3>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-600">Allocated Marks</span>
                  <span className="font-mono tabular-nums font-bold text-slate-900">
                    {currentMarksTotal} / {activePattern.totalMarks}M
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-sm overflow-hidden">
                  <div
                    className="h-full bg-indigo-600 transition-all"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.round((currentMarksTotal / (activePattern.totalMarks || 1)) * 100)
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 text-xs">
                <div>
                  <div className="text-slate-500">Questions Picked</div>
                  <div className="font-mono tabular-nums text-lg font-bold text-slate-900">
                    {selectedQuestionsList.length}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500">Units Covered</div>
                  <div className="font-mono tabular-nums text-lg font-bold text-indigo-700">
                    {coveredUnitsCount} / {activeSubject.units.length}
                  </div>
                </div>
              </div>
            </div>

            {/* Available Question Pool */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Available {activeSubject.shortName} Bank
                </h3>
                <span className="text-[11px] font-mono text-slate-500">
                  Drag or click +
                </span>
              </div>

              <input
                type="text"
                value={bankSearch}
                onChange={(e) => setBankSearch(e.target.value)}
                placeholder="Filter pool by topic or ID..."
                className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-600"
              />

              <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
                {availablePool.map((q) => {
                  const alreadyUsed = selectedIdsSet.has(q.id);
                  const isQueued = queuedQuestionIds.includes(q.id);
                  return (
                    <div
                      key={q.id}
                      draggable={!alreadyUsed}
                      onDragStart={() =>
                        setDraggedItem({ questionId: q.id, fromSectionId: null })
                      }
                      className={`border rounded-lg p-3 text-xs space-y-2 transition-colors ${
                        alreadyUsed
                          ? 'border-slate-100 bg-slate-50 opacity-60'
                          : isQueued
                            ? 'border-indigo-300 bg-indigo-50/40 cursor-grab'
                            : 'border-slate-200 bg-white hover:border-indigo-300 cursor-grab'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-semibold text-slate-800">
                          {q.id} · {q.marks}M · U{q.unitNumber}
                        </span>
                        <BloomBadge level={q.bloomLevel} compact />
                      </div>
                      <p className="text-slate-700 line-clamp-2 leading-relaxed">
                        {q.prompt}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {sections.map((sec) => (
                          <button
                            key={sec.sectionId}
                            type="button"
                            disabled={alreadyUsed}
                            onClick={() => addQuestionToSection(sec.sectionId, q.id)}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-100 hover:bg-indigo-600 hover:text-white disabled:opacity-40 text-[11px] font-medium text-slate-700 transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                            {sec.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* QUESTION PAPER PREVIEW */}
      {viewMode === 'paper-preview' && (
        <div className="space-y-4">
          <div className="flex justify-end no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Print / Export Question Paper
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-12 max-w-4xl mx-auto shadow-xs print-only-container space-y-6">
            {/* University Header */}
            <div className="text-center border-b-2 border-slate-900 pb-5 space-y-1.5">
              <div className="text-xs font-semibold tracking-wide text-slate-600">
                INSTITUTE OF ENGINEERING &amp; TECHNOLOGY · DEPARTMENT OF CSE
              </div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                {paperTitle}
              </h2>
              <div className="text-sm font-medium text-slate-800">
                {activeSubject.code} — {activeSubject.name} (Semester {activeSubject.semester})
              </div>
              <div className="flex flex-wrap justify-center gap-6 pt-2 text-xs font-mono text-slate-700">
                <span>Date: {examDate}</span>
                <span>Duration: {activePattern.durationMinutes} Minutes</span>
                <span>Maximum Marks: {currentMarksTotal || activePattern.totalMarks}</span>
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-xs text-slate-700 space-y-1">
              <div className="font-semibold text-slate-900 mb-1">
                General Instructions:
              </div>
              {activePattern.instructions.map((inst, idx) => (
                <div key={idx}>
                  {idx + 1}. {inst}
                </div>
              ))}
            </div>

            {/* Paper Sections */}
            <div className="space-y-7">
              {sections.map((sec) => (
                <div key={sec.sectionId} className="space-y-4">
                  <div className="border-b border-slate-300 pb-2 flex items-baseline justify-between">
                    <h3 className="font-display text-sm font-bold text-slate-900">
                      {sec.label} — {sec.title}
                    </h3>
                    <span className="font-mono text-xs font-semibold text-slate-700">
                      ({sec.questionIds.length} × {sec.marksPerQuestion} ={' '}
                      {sec.questionIds.length * sec.marksPerQuestion} Marks)
                    </span>
                  </div>

                  {sec.questionIds.length === 0 ? (
                    <p className="text-xs text-slate-400 italic">
                      No questions assigned to this section yet.
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {sec.questionIds.map((qId, idx) => {
                        const q = questionMap[qId];
                        if (!q) return null;
                        return (
                          <div
                            key={qId}
                            className="flex items-start justify-between gap-6 text-sm"
                          >
                            <div className="flex gap-3">
                              <span className="font-mono font-bold text-slate-900 shrink-0">
                                {idx + 1}.
                              </span>
                              <p className="text-slate-900 leading-relaxed">{q.prompt}</p>
                            </div>
                            <div className="font-mono text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0">
                              [{sec.marksPerQuestion}M · {q.courseOutcome}]
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SEPARATE ANSWER KEY PREVIEW */}
      {viewMode === 'key-preview' && (
        <div className="space-y-4">
          <div className="flex justify-end no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Print / Export Answer Key Booklet
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-12 max-w-4xl mx-auto shadow-xs print-only-container space-y-6">
            <div className="border-b-2 border-indigo-900 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <div className="text-xs font-semibold text-indigo-700">
                  CONFIDENTIAL · FACULTY EVALUATION &amp; MARKING SCHEME
                </div>
                <h2 className="font-display text-xl font-bold text-slate-900 mt-1">
                  Answer Key: {paperTitle}
                </h2>
                <div className="text-xs text-slate-600 mt-1">
                  {activeSubject.code} — {activeSubject.name} · {academicTerm}
                </div>
              </div>
              <div className="font-mono text-xs font-semibold text-slate-800">
                Total Marks: {currentMarksTotal || activePattern.totalMarks}
              </div>
            </div>

            <div className="space-y-7">
              {sections.map((sec) => (
                <div key={sec.sectionId} className="space-y-4">
                  <h3 className="font-display text-sm font-bold text-indigo-900 border-b border-slate-200 pb-1.5">
                    {sec.label} — Detailed Solutions &amp; Rubrics
                  </h3>

                  {sec.questionIds.map((qId, idx) => {
                    const q = questionMap[qId];
                    if (!q) return null;
                    return (
                      <div
                        key={qId}
                        className="border border-slate-200 rounded-lg p-4 space-y-3"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="text-xs font-semibold text-slate-900">
                            <span className="font-mono text-indigo-700 mr-2">
                              Q{idx + 1} ({q.id})
                            </span>
                            {q.prompt}
                          </div>
                          <span className="font-mono text-xs font-bold text-slate-800 shrink-0">
                            {sec.marksPerQuestion}M
                          </span>
                        </div>

                        <div className="bg-slate-50 border border-slate-200/70 rounded p-3 text-xs text-slate-800 whitespace-pre-line leading-relaxed">
                          {q.answerKey}
                        </div>

                        <div className="text-xs">
                          <div className="font-semibold text-slate-700 mb-1">
                            Step-by-Step Mark Allocation:
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                            {q.rubric.map((r, rIdx) => (
                              <div
                                key={rIdx}
                                className="flex justify-between px-2.5 py-1 bg-indigo-50/50 rounded text-[11px]"
                              >
                                <span className="text-slate-700">{r.step}</span>
                                <span className="font-mono font-semibold text-indigo-700 ml-2">
                                  {r.marks}M
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
