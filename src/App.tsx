import { useState } from 'react';
import {
  ActivityLogItem,
  ExamPaper,
  ExamPattern,
  FacultyMember,
  NavPage,
  QuestionItem,
  Subject,
  TopicItem,
  UnitItem,
  UploadedDocument,
  UserProfile,
} from './types/examgen';
import {
  INITIAL_ACTIVITIES,
  INITIAL_DOCUMENTS,
  INITIAL_EXAM_PAPERS,
  INITIAL_FACULTY,
  INITIAL_PATTERNS,
  INITIAL_QUESTIONS,
  INITIAL_SUBJECTS,
  synthesizeMockQuestions,
} from './data/mockData';
import { LoginPage } from './pages/LoginPage';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { SubjectsPage } from './pages/SubjectsPage';
import { DocumentUploadPage } from './pages/DocumentUploadPage';
import { SyllabusAnalysisPage } from './pages/SyllabusAnalysisPage';
import { QuestionGeneratorPage } from './pages/QuestionGeneratorPage';
import { QuestionBankPage } from './pages/QuestionBankPage';
import { ExamPaperBuilderPage } from './pages/ExamPaperBuilderPage';
import { AnswerKeysPage } from './pages/AnswerKeysPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { AdminPanelPage } from './pages/AdminPanelPage';

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activePage, setActivePage] = useState<NavPage>('dashboard');

  const [subjects, setSubjects] = useState<Subject[]>(INITIAL_SUBJECTS);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(
    INITIAL_SUBJECTS[0].id
  );
  const [generatorPreset, setGeneratorPreset] = useState<{
    unitId?: string;
    topicTitle?: string;
  }>({});

  const [questions, setQuestions] = useState<QuestionItem[]>(INITIAL_QUESTIONS);
  const [documents, setDocuments] = useState<UploadedDocument[]>(INITIAL_DOCUMENTS);
  const [patterns, setPatterns] = useState<ExamPattern[]>(INITIAL_PATTERNS);
  const [examPapers, setExamPapers] = useState<ExamPaper[]>(INITIAL_EXAM_PAPERS);
  const [faculty, setFaculty] = useState<FacultyMember[]>(INITIAL_FACULTY);
  const [activities, setActivities] = useState<ActivityLogItem[]>(INITIAL_ACTIVITIES);
  const [queuedForPaperIds, setQueuedForPaperIds] = useState<string[]>([]);

  const pushActivity = (
    action: string,
    target: string,
    category: ActivityLogItem['category']
  ) => {
    if (!user) return;
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        actor: user.name,
        action,
        target,
        timestamp: 'Just now',
        category,
      },
      ...prev,
    ]);
  };

  if (!user) {
    return (
      <LoginPage
        onLogin={(profile) => {
          setUser(profile);
          setActivePage('dashboard');
        }}
      />
    );
  }

  const pendingApprovalCount = questions.filter(
    (q) => q.status === 'Pending Review'
  ).length;

  const handleSelectSubjectAndGo = (subjectId: string, page: NavPage) => {
    setSelectedSubjectId(subjectId);
    setActivePage(page);
  };

  const handleAddSubject = (newSubject: Subject) => {
    setSubjects((prev) => [newSubject, ...prev]);
    setSelectedSubjectId(newSubject.id);
    pushActivity('added new CSE subject', `${newSubject.code} · ${newSubject.name}`, 'upload');
  };

  const handleAddUnit = (subjectId: string, unit: UnitItem) => {
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === subjectId ? { ...s, units: [...s.units, unit] } : s
      )
    );
  };

  const handleAddTopic = (subjectId: string, unitId: string, topic: TopicItem) => {
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === subjectId
          ? {
              ...s,
              units: s.units.map((u) =>
                u.id === unitId ? { ...u, topics: [...u.topics, topic] } : u
              ),
            }
          : s
      )
    );
  };

  const handleAddSubtopic = (
    subjectId: string,
    unitId: string,
    topicId: string,
    subtopic: string
  ) => {
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === subjectId
          ? {
              ...s,
              units: s.units.map((u) =>
                u.id === unitId
                  ? {
                      ...u,
                      topics: u.topics.map((t) =>
                        t.id === topicId
                          ? { ...t, subtopics: [...t.subtopics, subtopic] }
                          : t
                      ),
                    }
                  : u
              ),
            }
          : s
      )
    );
  };

  const handleAnalyzeDocument = (docId: string, subjectId: string) => {
    setDocuments((prev) =>
      prev.map((d) => (d.id === docId ? { ...d, status: 'Analyzed' } : d))
    );
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === subjectId ? { ...s, syllabusStatus: 'Analyzed' } : s
      )
    );
    setSelectedSubjectId(subjectId);
    setActivePage('analysis');
  };

  const handleSaveGeneratedQuestions = (
    newQs: QuestionItem[],
    approveImmediately: boolean
  ) => {
    const formatted = newQs.map((q) => ({
      ...q,
      status: approveImmediately ? ('Approved' as const) : q.status,
    }));
    setQuestions((prev) => [...formatted, ...prev]);
    const sub = subjects.find((s) => s.id === newQs[0]?.subjectId);
    pushActivity(
      `saved ${formatted.length} generated question(s) to`,
      `${sub?.code ?? 'Course'} Question Bank`,
      'generation'
    );
  };

  const handleRegenerateBankQuestion = (questionId: string) => {
    const existing = questions.find((q) => q.id === questionId);
    if (!existing) return;
    const sub = subjects.find((s) => s.id === existing.subjectId) || subjects[0];
    const variant = synthesizeMockQuestions({
      subject: sub,
      unitId: existing.unitId,
      topicName: existing.topicName,
      marks: existing.marks,
      difficulty: existing.difficulty,
      bloomLevel: existing.bloomLevel,
      questionType: existing.questionType,
      count: 1,
      authorName: user.name,
    })[0];

    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId
          ? {
              ...variant,
              id: existing.id,
              status: existing.status,
              usageCount: existing.usageCount,
            }
          : q
      )
    );
  };

  return (
    <Layout
      user={user}
      activePage={activePage}
      onNavigate={setActivePage}
      onLogout={() => setUser(null)}
      subjects={subjects}
      selectedSubjectId={selectedSubjectId}
      onSelectSubject={setSelectedSubjectId}
      pendingApprovalCount={pendingApprovalCount}
    >
      {activePage === 'dashboard' && (
        <DashboardPage
          user={user}
          subjects={subjects}
          questions={questions}
          examPapers={examPapers}
          documents={documents}
          activities={activities}
          onNavigate={setActivePage}
          onSelectSubjectAndGo={handleSelectSubjectAndGo}
        />
      )}

      {activePage === 'subjects' && (
        <SubjectsPage
          subjects={subjects}
          questions={questions}
          onAddSubject={handleAddSubject}
          onAddUnit={handleAddUnit}
          onAddTopic={handleAddTopic}
          onSelectSubjectAndGo={handleSelectSubjectAndGo}
        />
      )}

      {activePage === 'upload' && (
        <DocumentUploadPage
          user={user}
          subjects={subjects}
          selectedSubjectId={selectedSubjectId}
          documents={documents}
          onAddDocument={(doc) => {
            setDocuments((prev) => [doc, ...prev]);
            pushActivity('uploaded document', doc.fileName, 'upload');
          }}
          onDeleteDocument={(id) =>
            setDocuments((prev) => prev.filter((d) => d.id !== id))
          }
          onAnalyzeDocument={handleAnalyzeDocument}
          onNavigate={setActivePage}
        />
      )}

      {activePage === 'analysis' && (
        <SyllabusAnalysisPage
          subjects={subjects}
          selectedSubjectId={selectedSubjectId}
          onSelectSubject={setSelectedSubjectId}
          onMarkSubjectAnalyzed={(subId) => {
            setSubjects((prev) =>
              prev.map((s) =>
                s.id === subId ? { ...s, syllabusStatus: 'Analyzed' } : s
              )
            );
          }}
          onAddSubtopic={handleAddSubtopic}
          onJumpToGenerator={(subId, unitId, topicTitle) => {
            setSelectedSubjectId(subId);
            setGeneratorPreset({ unitId, topicTitle });
            setActivePage('generator');
          }}
          onNavigate={setActivePage}
        />
      )}

      {activePage === 'generator' && (
        <QuestionGeneratorPage
          user={user}
          subjects={subjects}
          initialSubjectId={selectedSubjectId}
          initialUnitId={generatorPreset.unitId}
          initialTopicTitle={generatorPreset.topicTitle}
          onSaveQuestions={handleSaveGeneratedQuestions}
        />
      )}

      {activePage === 'question-bank' && (
        <QuestionBankPage
          subjects={subjects}
          questions={questions}
          onUpdateQuestion={(updated) =>
            setQuestions((prev) =>
              prev.map((q) => (q.id === updated.id ? updated : q))
            )
          }
          onRegenerateQuestion={handleRegenerateBankQuestion}
          onAddToPaperBuilder={(qId) => {
            setQueuedForPaperIds((prev) =>
              prev.includes(qId) ? prev : [...prev, qId]
            );
            setActivePage('paper-builder');
          }}
          queuedForPaperIds={queuedForPaperIds}
        />
      )}

      {activePage === 'paper-builder' && (
        <ExamPaperBuilderPage
          subjects={subjects}
          selectedSubjectId={selectedSubjectId}
          questions={questions}
          patterns={patterns}
          examPapers={examPapers}
          onSavePaper={(paper) => {
            setExamPapers((prev) => [paper, ...prev]);
            pushActivity('assembled exam paper', paper.title, 'paper');
          }}
          queuedQuestionIds={queuedForPaperIds}
          onClearQueuedQuestion={(qId) =>
            setQueuedForPaperIds((prev) => prev.filter((id) => id !== qId))
          }
        />
      )}

      {activePage === 'answer-keys' && (
        <AnswerKeysPage
          subjects={subjects}
          questions={questions}
          examPapers={examPapers}
          onUpdateQuestion={(updated) =>
            setQuestions((prev) =>
              prev.map((q) => (q.id === updated.id ? updated : q))
            )
          }
        />
      )}

      {activePage === 'analytics' && (
        <AnalyticsPage
          subjects={subjects}
          questions={questions}
          faculty={faculty}
        />
      )}

      {activePage === 'admin' && (
        <AdminPanelPage
          user={user}
          faculty={faculty}
          subjects={subjects}
          questions={questions}
          patterns={patterns}
          onAddFaculty={(member) => setFaculty((prev) => [member, ...prev])}
          onToggleFacultyStatus={(id) =>
            setFaculty((prev) =>
              prev.map((f) =>
                f.id === id
                  ? { ...f, status: f.status === 'Active' ? 'On Leave' : 'Active' }
                  : f
              )
            )
          }
          onApproveAllPending={() => {
            setQuestions((prev) =>
              prev.map((q) =>
                q.status === 'Pending Review' ? { ...q, status: 'Approved' } : q
              )
            );
            pushActivity('approved all pending questions in', 'Question Bank', 'approval');
          }}
          onUpdateCoordinator={(subId, coordinator) =>
            setSubjects((prev) =>
              prev.map((s) => (s.id === subId ? { ...s, coordinator } : s))
            )
          }
          onAddPattern={(pat) => setPatterns((prev) => [...prev, pat])}
          onSetDefaultPattern={(patId) =>
            setPatterns((prev) =>
              prev.map((p) => ({ ...p, isDefault: p.id === patId }))
            )
          }
        />
      )}
    </Layout>
  );
}
