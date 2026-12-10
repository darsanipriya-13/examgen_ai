import React, { useState } from 'react';
import { NavPage, Subject } from '../types/examgen';
import {
  CheckCircle2,
  Network,
  Plus,
  RefreshCw,
  Sparkles,
} from 'lucide-react';

interface SyllabusAnalysisPageProps {
  subjects: Subject[];
  selectedSubjectId: string;
  onSelectSubject: (id: string) => void;
  onMarkSubjectAnalyzed: (subjectId: string) => void;
  onAddSubtopic: (subjectId: string, unitId: string, topicId: string, subtopic: string) => void;
  onJumpToGenerator: (subjectId: string, unitId: string, topicTitle: string) => void;
  onNavigate: (page: NavPage) => void;
}

export const SyllabusAnalysisPage: React.FC<SyllabusAnalysisPageProps> = ({
  subjects,
  selectedSubjectId,
  onSelectSubject,
  onMarkSubjectAnalyzed,
  onAddSubtopic,
  onJumpToGenerator,
}) => {
  const subject = subjects.find((s) => s.id === selectedSubjectId) || subjects[0];
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState('');
  const [addingSubtopicFor, setAddingSubtopicFor] = useState<string | null>(null);
  const [subtopicDraft, setSubtopicDraft] = useState('');

  const totalTopics = subject.units.reduce((acc, u) => acc + u.topics.length, 0);
  const totalSubtopics = subject.units.reduce(
    (acc, u) => acc + u.topics.reduce((tAcc, t) => tAcc + t.subtopics.length, 0),
    0
  );
  const totalHours = subject.units.reduce(
    (acc, u) => acc + u.topics.reduce((tAcc, t) => tAcc + t.hours, 0),
    0
  );

  const handleRunAnalysis = () => {
    setIsAnalyzing(true);
    setAnalysisStep('Parsing syllabus structure & unit boundaries...');
    setTimeout(() => {
      setAnalysisStep('Mapping topics to Course Outcomes (CO1–CO5)...');
    }, 350);
    setTimeout(() => {
      setAnalysisStep('Finalizing subtopic taxonomy & weightage distribution...');
    }, 700);
    setTimeout(() => {
      onMarkSubjectAnalyzed(subject.id);
      setIsAnalyzing(false);
      setAnalysisStep('');
    }, 1050);
  };

  const handleSaveSubtopic = (unitId: string, topicId: string) => {
    if (!subtopicDraft.trim()) return;
    onAddSubtopic(subject.id, unitId, topicId, subtopicDraft.trim());
    setSubtopicDraft('');
    setAddingSubtopicFor(null);
  };

  return (
    <div className="space-y-6">
      {/* Header & Subject Selector */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-mono font-semibold text-indigo-700">{subject.code}</span>
            <span aria-hidden="true">·</span>
            <span>Semester {subject.semester}</span>
            <span aria-hidden="true">·</span>
            {subject.syllabusStatus === 'Analyzed' ? (
              <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Syllabus Analyzed
              </span>
            ) : (
              <span className="text-amber-700 font-medium">Pending AI Extraction</span>
            )}
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            {subject.name}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Choose subject to analyze"
            value={subject.id}
            onChange={(e) => onSelectSubject(e.target.value)}
            className="px-3.5 py-2 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-800 cursor-pointer"
          >
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.code} · {s.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            disabled={isAnalyzing}
            onClick={handleRunAnalysis}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isAnalyzing ? 'animate-spin' : ''}`} />
            {isAnalyzing ? 'Analyzing Syllabus...' : 'Re-run AI Extraction'}
          </button>
        </div>
      </div>

      {isAnalyzing && (
        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 flex items-center gap-3 text-xs font-medium text-indigo-900">
          <Network className="w-4 h-4 text-indigo-700 shrink-0" />
          <span>{analysisStep}</span>
        </div>
      )}

      {/* Summary Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500">Extracted Units</div>
          <div className="font-mono text-2xl font-bold tabular-nums text-slate-900 mt-1">
            {subject.units.length}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500">Core Topics</div>
          <div className="font-mono text-2xl font-bold tabular-nums text-slate-900 mt-1">
            {totalTopics}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500">Granular Subtopics</div>
          <div className="font-mono text-2xl font-bold tabular-nums text-indigo-700 mt-1">
            {totalSubtopics}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500">Instructional Hours</div>
          <div className="font-mono text-2xl font-bold tabular-nums text-slate-900 mt-1">
            {totalHours} hrs
          </div>
        </div>
      </div>

      {/* Extracted Unit Cards */}
      <div className="space-y-4">
        {subject.units.map((unit) => (
          <div
            key={unit.id}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/60">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-slate-900 text-white">
                  Unit {unit.number}
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    {unit.title}
                  </h3>
                  <div className="text-xs text-slate-500 font-mono tabular-nums mt-0.5">
                    {unit.topics.length} topics · Recommended Exam Weightage: {unit.weightagePercent}%
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onJumpToGenerator(
                    subject.id,
                    unit.id,
                    unit.topics[0]?.title ?? unit.title
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Generate from Unit {unit.number}
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {unit.topics.map((topic) => (
                <div
                  key={topic.id}
                  className="p-5 flex flex-col lg:flex-row lg:items-start justify-between gap-4"
                >
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-semibold text-indigo-700">
                        {topic.courseOutcome}
                      </span>
                      <span className="text-slate-300" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-semibold text-slate-900 text-sm">
                        {topic.title}
                      </span>
                      <span className="text-slate-300" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-mono tabular-nums text-slate-500">
                        {topic.hours} lecture hrs
                      </span>
                    </div>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-1.5 pt-1">
                      {topic.subtopics.map((sub, idx) => (
                        <li
                          key={`${topic.id}-sub-${idx}`}
                          className="text-xs text-slate-700 flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-xs bg-indigo-500 shrink-0" />
                          <span>{sub}</span>
                        </li>
                      ))}
                    </ul>

                    {addingSubtopicFor === topic.id && (
                      <div className="pt-2 flex items-center gap-2 max-w-md">
                        <input
                          type="text"
                          value={subtopicDraft}
                          onChange={(e) => setSubtopicDraft(e.target.value)}
                          placeholder="New subtopic name..."
                          className="flex-1 px-3 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:border-indigo-600"
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveSubtopic(unit.id, topic.id)}
                          className="px-3 py-1.5 rounded-md bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setAddingSubtopicFor(null)}
                          className="px-2 py-1.5 text-xs text-slate-500 cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setAddingSubtopicFor(topic.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700 cursor-pointer whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Subtopic
                    </button>
                    <button
                      type="button"
                      onClick={() => onJumpToGenerator(subject.id, unit.id, topic.title)}
                      className="px-2.5 py-1.5 rounded-md bg-indigo-50 hover:bg-indigo-100 text-xs font-semibold text-indigo-700 cursor-pointer whitespace-nowrap"
                    >
                      Generate Qs
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
