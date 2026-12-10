import React, { useState } from 'react';
import {
  ExamPattern,
  FacultyMember,
  MarkValue,
  QuestionItem,
  Subject,
  UserProfile,
  UserRole,
} from '../types/examgen';
import {
  CheckCircle2,
  FileSpreadsheet,
  Plus,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';

interface AdminPanelPageProps {
  user: UserProfile;
  faculty: FacultyMember[];
  subjects: Subject[];
  questions: QuestionItem[];
  patterns: ExamPattern[];
  onAddFaculty: (member: FacultyMember) => void;
  onToggleFacultyStatus: (id: string) => void;
  onApproveAllPending: () => void;
  onUpdateCoordinator: (subjectId: string, coordinator: string) => void;
  onAddPattern: (pattern: ExamPattern) => void;
  onSetDefaultPattern: (patternId: string) => void;
}

type AdminTab = 'faculty' | 'subjects' | 'patterns';

export const AdminPanelPage: React.FC<AdminPanelPageProps> = ({
  user,
  faculty,
  subjects,
  questions,
  patterns,
  onAddFaculty,
  onToggleFacultyStatus,
  onApproveAllPending,
  onUpdateCoordinator,
  onAddPattern,
  onSetDefaultPattern,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('faculty');
  const [showFacultyModal, setShowFacultyModal] = useState(false);
  const [showPatternModal, setShowPatternModal] = useState(false);

  // Faculty form
  const [facName, setFacName] = useState('');
  const [facEmail, setFacEmail] = useState('');
  const [facDesignation, setFacDesignation] = useState('Assistant Professor');
  const [facRole, setFacRole] = useState<UserRole>('Faculty');
  const [facSubjectId, setFacSubjectId] = useState(subjects[0]?.id ?? '');

  // Pattern form
  const [patName, setPatName] = useState('');
  const [patType, setPatType] = useState<ExamPattern['examType']>('Internal Assessment');
  const [patDuration, setPatDuration] = useState(90);
  const [secACount, setSecACount] = useState(5);
  const [secAMarks, setSecAMarks] = useState<MarkValue>(2);
  const [secBCount, setSecBCount] = useState(4);
  const [secBMarks, setSecBMarks] = useState<MarkValue>(10);

  const pendingQuestionsCount = questions.filter(
    (q) => q.status === 'Pending Review'
  ).length;

  const handleCreateFaculty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!facName.trim() || !facEmail.trim()) return;
    onAddFaculty({
      id: `fac-${Date.now()}`,
      name: facName.trim(),
      email: facEmail.trim(),
      role: facRole,
      designation: facDesignation.trim(),
      assignedSubjectIds: facSubjectId ? [facSubjectId] : [],
      questionsAuthored: 0,
      status: 'Active',
    });
    setFacName('');
    setFacEmail('');
    setShowFacultyModal(false);
  };

  const handleCreatePattern = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patName.trim()) return;
    const totalMarks = secACount * secAMarks + secBCount * secBMarks;
    onAddPattern({
      id: `pat-${Date.now()}`,
      name: patName.trim(),
      examType: patType,
      totalMarks,
      durationMinutes: patDuration,
      instructions: [
        `Answer all ${secACount} questions from Part A (${secACount} × ${secAMarks} = ${secACount * secAMarks} Marks).`,
        `Answer all ${secBCount} questions from Part B (${secBCount} × ${secBMarks} = ${secBCount * secBMarks} Marks).`,
      ],
      sections: [
        {
          id: `sec-a-${Date.now()}`,
          label: 'Part A',
          title: 'Short Answer Questions',
          questionCount: secACount,
          marksPerQuestion: secAMarks,
          hasChoice: false,
        },
        {
          id: `sec-b-${Date.now()}`,
          label: 'Part B',
          title: 'Analytical & Problem-Solving Questions',
          questionCount: secBCount,
          marksPerQuestion: secBMarks,
          hasChoice: false,
        },
      ],
    });
    setPatName('');
    setShowPatternModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header & Role Context */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-indigo-700 font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>Departmental Governance · Signed in as {user.role}</span>
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900 mt-1">
            HOD &amp; Examination Administration
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage CSE faculty rosters, subject coordinator assignments, pending bank
            approvals, and university exam templates.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('faculty')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'faculty'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Faculty ({faculty.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('subjects')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'subjects'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Subjects &amp; Approvals
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('patterns')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'patterns'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Exam Patterns ({patterns.length})
          </button>
        </div>
      </div>

      {/* TAB 1: FACULTY MANAGEMENT */}
      {activeTab === 'faculty' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-indigo-700" />
              <h3 className="font-display text-base font-semibold text-slate-900">
                CSE Faculty Directory
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setShowFacultyModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Faculty
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold text-slate-500">
                  <th className="py-3 px-5">Name &amp; Email</th>
                  <th className="py-3 px-4">Role / Designation</th>
                  <th className="py-3 px-4">Subjects</th>
                  <th className="py-3 px-4 text-right">Authored</th>
                  <th className="py-3 px-5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {faculty.map((member) => (
                  <tr key={member.id} className="hover:bg-slate-50/60">
                    <td className="py-3.5 px-5">
                      <div className="font-semibold text-slate-900">{member.name}</div>
                      <div className="text-[11px] text-slate-500">{member.email}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-slate-800">{member.role}</div>
                      <div className="text-[11px] text-slate-500">
                        {member.designation}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-indigo-700">
                      {member.assignedSubjectIds
                        .map((id) => subjects.find((s) => s.id === id)?.code)
                        .filter(Boolean)
                        .join(', ') || 'Unassigned'}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums font-semibold text-slate-900">
                      {member.questionsAuthored}
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <button
                        type="button"
                        onClick={() => onToggleFacultyStatus(member.id)}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                          member.status === 'Active'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-slate-100 text-slate-600 border border-slate-200'
                        }`}
                      >
                        {member.status}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: SUBJECTS & APPROVALS */}
      {activeTab === 'subjects' && (
        <div className="space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-base font-semibold text-slate-900">
                Pending Question Bank Moderation Queue
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {pendingQuestionsCount === 0
                  ? 'All generated questions are currently approved for exam paper inclusion.'
                  : `${pendingQuestionsCount} questions are awaiting HOD/Admin review and sign-off.`}
              </p>
            </div>
            <button
              type="button"
              disabled={pendingQuestionsCount === 0}
              onClick={onApproveAllPending}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              <CheckCircle2 className="w-4 h-4" />
              Approve All Pending ({pendingQuestionsCount})
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="p-5 border-b border-slate-100">
              <h3 className="font-display text-base font-semibold text-slate-900">
                Course Coordinator Allocation
              </h3>
            </div>
            <div className="divide-y divide-slate-100">
              {subjects.map((sub) => {
                const subTotal = questions.filter((q) => q.subjectId === sub.id).length;
                return (
                  <div
                    key={sub.id}
                    className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-xs font-mono font-semibold text-indigo-700">
                        {sub.code} · Semester {sub.semester}
                      </div>
                      <div className="text-sm font-semibold text-slate-900">
                        {sub.name}
                      </div>
                      <div className="text-xs text-slate-500 font-mono tabular-nums mt-0.5">
                        {sub.units.length} units · {subTotal} questions in bank
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <label className="text-xs text-slate-500">Coordinator:</label>
                      <select
                        value={sub.coordinator}
                        onChange={(e) => onUpdateCoordinator(sub.id, e.target.value)}
                        className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
                      >
                        {faculty.map((f) => (
                          <option key={f.id} value={f.name}>
                            {f.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: EXAMINATION PATTERNS */}
      {activeTab === 'patterns' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setShowPatternModal(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              New Exam Pattern
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {patterns.map((pat) => (
              <div
                key={pat.id}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-semibold text-indigo-700">
                      {pat.examType}
                    </span>
                    {pat.isDefault && (
                      <span className="text-emerald-700 font-semibold">
                        Active Default
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-base font-bold text-slate-900">
                    {pat.name}
                  </h3>

                  <div className="flex items-center gap-4 text-xs font-mono tabular-nums text-slate-600">
                    <span>{pat.totalMarks} Marks</span>
                    <span>·</span>
                    <span>{pat.durationMinutes} Mins</span>
                  </div>

                  <div className="border-t border-slate-100 pt-3 space-y-2">
                    {pat.sections.map((sec) => (
                      <div
                        key={sec.id}
                        className="flex items-center justify-between text-xs bg-slate-50 px-3 py-2 rounded-lg"
                      >
                        <span className="font-medium text-slate-800">
                          {sec.label}: {sec.title}
                        </span>
                        <span className="font-mono font-semibold text-indigo-700 shrink-0 ml-2">
                          {sec.questionCount}×{sec.marksPerQuestion}M
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={pat.isDefault}
                  onClick={() => onSetDefaultPattern(pat.id)}
                  className={`w-full py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    pat.isDefault
                      ? 'bg-slate-100 text-slate-500 cursor-default'
                      : 'border border-slate-200 hover:bg-slate-50 text-slate-800'
                  }`}
                >
                  {pat.isDefault ? 'Default Pattern' : 'Set as Default Pattern'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ADD FACULTY MODAL */}
      {showFacultyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50">
          <div className="bg-white border border-slate-200 rounded-xl w-full max-w-md p-6 shadow-lg">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-display text-base font-bold text-slate-900">
                Add Department Faculty
              </h3>
              <button
                type="button"
                onClick={() => setShowFacultyModal(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateFaculty} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={facName}
                  onChange={(e) => setFacName(e.target.value)}
                  placeholder="Dr. Priya Venkat"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Institutional Email
                </label>
                <input
                  type="email"
                  required
                  value={facEmail}
                  onChange={(e) => setFacEmail(e.target.value)}
                  placeholder="priya.v@cse.inst.edu"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Role
                  </label>
                  <select
                    value={facRole}
                    onChange={(e) => setFacRole(e.target.value as UserRole)}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
                  >
                    <option value="Faculty">Faculty</option>
                    <option value="HOD">HOD</option>
                    <option value="Admin">Admin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Primary Subject
                  </label>
                  <select
                    value={facSubjectId}
                    onChange={(e) => setFacSubjectId(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
                  >
                    {subjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.code} · {s.shortName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Designation
                </label>
                <input
                  type="text"
                  value={facDesignation}
                  onChange={(e) => setFacDesignation(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowFacultyModal(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
                >
                  Add Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD EXAM PATTERN MODAL */}
      {showPatternModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50">
          <div className="bg-white border border-slate-200 rounded-xl w-full max-w-md p-6 shadow-lg">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-indigo-700" />
                <h3 className="font-display text-base font-bold text-slate-900">
                  Create Examination Pattern
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowPatternModal(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreatePattern} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Pattern Name
                </label>
                <input
                  type="text"
                  required
                  value={patName}
                  onChange={(e) => setPatName(e.target.value)}
                  placeholder="e.g., Autonomous Semester Pattern (60M)"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Exam Type
                  </label>
                  <select
                    value={patType}
                    onChange={(e) =>
                      setPatType(e.target.value as ExamPattern['examType'])
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
                  >
                    <option value="End-Semester">End-Semester</option>
                    <option value="Mid-Semester">Mid-Semester</option>
                    <option value="Internal Assessment">Internal Assessment</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Duration (Minutes)
                  </label>
                  <input
                    type="number"
                    min={30}
                    max={240}
                    value={patDuration}
                    onChange={(e) => setPatDuration(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs font-mono border border-slate-200 rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Part A Questions
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={15}
                    value={secACount}
                    onChange={(e) => setSecACount(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-200 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Part A Marks Each
                  </label>
                  <select
                    value={secAMarks}
                    onChange={(e) => setSecAMarks(Number(e.target.value) as MarkValue)}
                    className="w-full px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-200 rounded-md"
                  >
                    {[1, 2, 8, 10, 16].map((m) => (
                      <option key={m} value={m}>
                        {m}M
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Part B Questions
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={secBCount}
                    onChange={(e) => setSecBCount(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-200 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Part B Marks Each
                  </label>
                  <select
                    value={secBMarks}
                    onChange={(e) => setSecBMarks(Number(e.target.value) as MarkValue)}
                    className="w-full px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-200 rounded-md"
                  >
                    {[1, 2, 8, 10, 16].map((m) => (
                      <option key={m} value={m}>
                        {m}M
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="text-xs font-mono text-right text-indigo-700 font-semibold">
                Calculated Total: {secACount * secAMarks + secBCount * secBMarks} Marks
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowPatternModal(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
                >
                  Create Pattern
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
