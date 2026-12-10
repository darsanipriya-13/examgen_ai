import React, { useState } from 'react';
import { NavPage, QuestionItem, Subject, TopicItem, UnitItem } from '../types/examgen';
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  FolderPlus,
  Network,
  Plus,
  Sparkles,
  X,
} from 'lucide-react';

interface SubjectsPageProps {
  subjects: Subject[];
  questions: QuestionItem[];
  onAddSubject: (subject: Subject) => void;
  onAddUnit: (subjectId: string, unit: UnitItem) => void;
  onAddTopic: (subjectId: string, unitId: string, topic: TopicItem) => void;
  onSelectSubjectAndGo: (subjectId: string, page: NavPage) => void;
}

export const SubjectsPage: React.FC<SubjectsPageProps> = ({
  subjects,
  questions,
  onAddSubject,
  onAddUnit,
  onAddTopic,
  onSelectSubjectAndGo,
}) => {
  const [semesterFilter, setSemesterFilter] = useState<number | 'all'>('all');
  const [expandedSubjectIds, setExpandedSubjectIds] = useState<Record<string, boolean>>({
    [subjects[0]?.id ?? '']: true,
  });
  const [showSubjectModal, setShowSubjectModal] = useState(false);

  // Add Subject form state
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [shortName, setShortName] = useState('');
  const [semester, setSemester] = useState(6);
  const [credits, setCredits] = useState(4);
  const [coordinator, setCoordinator] = useState('Dr. Ananya Rao');

  // Inline Add Unit / Add Topic states
  const [addingUnitFor, setAddingUnitFor] = useState<string | null>(null);
  const [newUnitTitle, setNewUnitTitle] = useState('');
  const [newUnitWeight, setNewUnitWeight] = useState(20);

  const [addingTopicFor, setAddingTopicFor] = useState<string | null>(null);
  const [newTopicTitle, setNewTopicTitle] = useState('');
  const [newTopicSubtopics, setNewTopicSubtopics] = useState('');
  const [newTopicCO, setNewTopicCO] = useState('CO1');

  const semesters = Array.from(new Set(subjects.map((s) => s.semester))).sort(
    (a, b) => a - b
  );
  const filteredSubjects =
    semesterFilter === 'all'
      ? subjects
      : subjects.filter((s) => s.semester === semesterFilter);

  const toggleExpand = (id: string) => {
    setExpandedSubjectIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCreateSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !name.trim()) return;
    const newSub: Subject = {
      id: `sub-${Date.now()}`,
      code: code.trim().toUpperCase(),
      name: name.trim(),
      shortName: (shortName.trim() || code.trim()).toUpperCase(),
      semester,
      credits,
      department: 'CSE',
      coordinator: coordinator.trim() || 'Dr. Ananya Rao',
      syllabusStatus: 'Pending Analysis',
      units: [
        {
          id: `u-${Date.now()}-1`,
          number: 1,
          title: 'Foundations & Core Principles',
          weightagePercent: 20,
          topics: [
            {
              id: `t-${Date.now()}-1`,
              title: 'Introduction & Architectural Overview',
              subtopics: ['Core Terminology', 'System Models'],
              hours: 4,
              courseOutcome: 'CO1',
            },
          ],
        },
      ],
    };
    onAddSubject(newSub);
    setExpandedSubjectIds((prev) => ({ ...prev, [newSub.id]: true }));
    setCode('');
    setName('');
    setShortName('');
    setShowSubjectModal(false);
  };

  const handleCreateUnit = (subject: Subject) => {
    if (!newUnitTitle.trim()) return;
    const nextNum = subject.units.length + 1;
    onAddUnit(subject.id, {
      id: `unit-${Date.now()}`,
      number: nextNum,
      title: newUnitTitle.trim(),
      weightagePercent: newUnitWeight,
      topics: [],
    });
    setNewUnitTitle('');
    setAddingUnitFor(null);
  };

  const handleCreateTopic = (subjectId: string, unitId: string) => {
    if (!newTopicTitle.trim()) return;
    const subs = newTopicSubtopics
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    onAddTopic(subjectId, unitId, {
      id: `topic-${Date.now()}`,
      title: newTopicTitle.trim(),
      subtopics: subs.length > 0 ? subs : ['Core Concepts', 'Worked Examples'],
      hours: 4,
      courseOutcome: newTopicCO,
    });
    setNewTopicTitle('');
    setNewTopicSubtopics('');
    setAddingTopicFor(null);
  };

  return (
    <div className="space-y-6">
      {/* Header Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit overflow-x-auto">
          <button
            type="button"
            onClick={() => setSemesterFilter('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              semesterFilter === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All Semesters ({subjects.length})
          </button>
          {semesters.map((sem) => (
            <button
              key={sem}
              type="button"
              onClick={() => setSemesterFilter(sem)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                semesterFilter === sem
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sem {sem}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowSubjectModal(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add Subject
        </button>
      </div>

      {/* Subjects List */}
      <div className="space-y-4">
        {filteredSubjects.map((subject) => {
          const isExpanded = !!expandedSubjectIds[subject.id];
          const subQs = questions.filter((q) => q.subjectId === subject.id);
          const totalTopics = subject.units.reduce((a, u) => a + u.topics.length, 0);

          return (
            <div
              key={subject.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden"
            >
              {/* Subject Header Row */}
              <div className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => toggleExpand(subject.id)}
                  className="flex items-start gap-3 text-left cursor-pointer group flex-1 min-w-0"
                >
                  <span className="mt-0.5 p-1 rounded-md bg-slate-100 text-slate-600 group-hover:bg-indigo-50 group-hover:text-indigo-700 transition-colors">
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-indigo-700">
                        {subject.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Semester {subject.semester}</span>
                      <span aria-hidden="true">·</span>
                      <span>{subject.credits} Credits</span>
                      <span aria-hidden="true">·</span>
                      <span>{subject.coordinator}</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-900 mt-1">
                      {subject.name}
                    </h3>
                  </div>
                </button>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <div className="text-xs font-mono tabular-nums text-slate-600 mr-2">
                    {subject.units.length} units · {totalTopics} topics · {subQs.length} Qs
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectSubjectAndGo(subject.id, 'analysis')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700 cursor-pointer whitespace-nowrap"
                  >
                    <Network className="w-3.5 h-3.5 text-slate-500" />
                    Syllabus Analysis
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectSubjectAndGo(subject.id, 'generator')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-xs font-semibold text-indigo-700 cursor-pointer whitespace-nowrap"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Generate Questions
                  </button>
                </div>
              </div>

              {/* Expanded Units & Topics Tree */}
              {isExpanded && (
                <div className="border-t border-slate-100 bg-slate-50/50 p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-700">
                      Curriculum Units &amp; Topics
                    </span>
                    <button
                      type="button"
                      onClick={() => setAddingUnitFor(subject.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:text-indigo-800 cursor-pointer"
                    >
                      <FolderPlus className="w-3.5 h-3.5" />
                      Add Unit
                    </button>
                  </div>

                  {addingUnitFor === subject.id && (
                    <div className="bg-white border border-indigo-200 rounded-lg p-4 flex flex-col sm:flex-row items-end gap-3">
                      <div className="flex-1 w-full">
                        <label className="block text-xs font-medium text-slate-700 mb-1">
                          Unit Title
                        </label>
                        <input
                          type="text"
                          value={newUnitTitle}
                          onChange={(e) => setNewUnitTitle(e.target.value)}
                          placeholder="e.g., Network Layer Security & IPsec"
                          className="w-full px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-600"
                        />
                      </div>
                      <div className="w-full sm:w-28">
                        <label className="block text-xs font-medium text-slate-700 mb-1">
                          Weightage %
                        </label>
                        <input
                          type="number"
                          min={5}
                          max={50}
                          value={newUnitWeight}
                          onChange={(e) => setNewUnitWeight(Number(e.target.value))}
                          className="w-full px-3 py-1.5 text-sm font-mono border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-600"
                        />
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCreateUnit(subject)}
                          className="px-3.5 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
                        >
                          Save Unit
                        </button>
                        <button
                          type="button"
                          onClick={() => setAddingUnitFor(null)}
                          className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="divide-y divide-slate-200 bg-white border border-slate-200 rounded-xl">
                    {subject.units.map((unit) => (
                      <div key={unit.id} className="p-4 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-800">
                              Unit {unit.number}
                            </span>
                            <h4 className="font-display text-sm font-semibold text-slate-900">
                              {unit.title}
                            </h4>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-mono tabular-nums text-xs text-slate-500">
                              {unit.weightagePercent}% weightage
                            </span>
                            <button
                              type="button"
                              onClick={() => setAddingTopicFor(unit.id)}
                              className="text-xs font-medium text-indigo-700 hover:underline cursor-pointer"
                            >
                              + Add Topic
                            </button>
                          </div>
                        </div>

                        {addingTopicFor === unit.id && (
                          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                            <div className="sm:col-span-5">
                              <label className="block text-[11px] font-medium text-slate-600 mb-1">
                                Topic Name
                              </label>
                              <input
                                type="text"
                                value={newTopicTitle}
                                onChange={(e) => setNewTopicTitle(e.target.value)}
                                placeholder="e.g., Elliptic Curve Diffie-Hellman"
                                className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-md"
                              />
                            </div>
                            <div className="sm:col-span-4">
                              <label className="block text-[11px] font-medium text-slate-600 mb-1">
                                Subtopics (comma separated)
                              </label>
                              <input
                                type="text"
                                value={newTopicSubtopics}
                                onChange={(e) => setNewTopicSubtopics(e.target.value)}
                                placeholder="Point Addition, Scalar Mult"
                                className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-md"
                              />
                            </div>
                            <div className="sm:col-span-3 flex items-center gap-2">
                              <select
                                value={newTopicCO}
                                onChange={(e) => setNewTopicCO(e.target.value)}
                                className="px-2 py-1.5 text-xs bg-white border border-slate-200 rounded-md font-mono"
                              >
                                {['CO1', 'CO2', 'CO3', 'CO4', 'CO5'].map((co) => (
                                  <option key={co} value={co}>
                                    {co}
                                  </option>
                                ))}
                              </select>
                              <button
                                type="button"
                                onClick={() => handleCreateTopic(subject.id, unit.id)}
                                className="px-3 py-1.5 rounded-md bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
                              >
                                Add
                              </button>
                              <button
                                type="button"
                                onClick={() => setAddingTopicFor(null)}
                                className="px-2 py-1.5 text-xs text-slate-500 cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        )}

                        {unit.topics.length === 0 ? (
                          <p className="text-xs text-slate-400 italic">
                            No topics added yet. Click &ldquo;+ Add Topic&rdquo; to populate.
                          </p>
                        ) : (
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                            {unit.topics.map((topic) => (
                              <div
                                key={topic.id}
                                className="border border-slate-200/80 rounded-lg p-3 bg-slate-50/50"
                              >
                                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500 mb-1">
                                  <span className="font-semibold text-indigo-700">
                                    {topic.courseOutcome}
                                  </span>
                                  <span>{topic.hours} hrs</span>
                                </div>
                                <div className="text-xs font-semibold text-slate-900">
                                  {topic.title}
                                </div>
                                <div className="mt-1.5 text-[11px] text-slate-600 leading-relaxed">
                                  {topic.subtopics.join(' · ')}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Add Subject Modal */}
      {showSubjectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50">
          <div className="bg-white border border-slate-200 rounded-xl w-full max-w-md p-6 shadow-lg">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-indigo-700" />
                <h3 className="font-display text-base font-bold text-slate-900">
                  Add New CSE Subject
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowSubjectModal(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSubject} className="mt-4 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Course Code
                  </label>
                  <input
                    type="text"
                    required
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="e.g., CS701"
                    className="w-full px-3 py-2 text-sm font-mono border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Short Code
                  </label>
                  <input
                    type="text"
                    value={shortName}
                    onChange={(e) => setShortName(e.target.value)}
                    placeholder="e.g., OS / ML"
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Subject Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Distributed Systems & Cloud Computing"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Semester
                  </label>
                  <select
                    value={semester}
                    onChange={(e) => setSemester(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                      <option key={s} value={s}>
                        Semester {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Credits
                  </label>
                  <select
                    value={credits}
                    onChange={(e) => setCredits(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                  >
                    {[2, 3, 4, 5].map((c) => (
                      <option key={c} value={c}>
                        {c} Credits
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Course Coordinator
                </label>
                <input
                  type="text"
                  value={coordinator}
                  onChange={(e) => setCoordinator(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-600"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowSubjectModal(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
                >
                  Create Subject
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
