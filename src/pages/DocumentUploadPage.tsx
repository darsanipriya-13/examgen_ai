import React, { useRef, useState } from 'react';
import {
  DocumentCategory,
  NavPage,
  Subject,
  UploadedDocument,
  UserProfile,
} from '../types/examgen';
import {
  CheckCircle2,
  Eye,
  FileText,
  FileUp,
  Network,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';

interface DocumentUploadPageProps {
  user: UserProfile;
  subjects: Subject[];
  selectedSubjectId: string;
  documents: UploadedDocument[];
  onAddDocument: (doc: UploadedDocument) => void;
  onDeleteDocument: (id: string) => void;
  onAnalyzeDocument: (docId: string, subjectId: string) => void;
  onNavigate: (page: NavPage) => void;
}

const CATEGORIES: DocumentCategory[] = [
  'Syllabus PDF',
  'Previous Question Paper',
  'Lecture Notes',
];

export const DocumentUploadPage: React.FC<DocumentUploadPageProps> = ({
  user,
  subjects,
  selectedSubjectId,
  documents,
  onAddDocument,
  onDeleteDocument,
  onAnalyzeDocument,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [targetSubjectId, setTargetSubjectId] = useState(selectedSubjectId);
  const [category, setCategory] = useState<DocumentCategory>('Syllabus PDF');
  const [filterCat, setFilterCat] = useState<DocumentCategory | 'All'>('All');
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [uploadingFileName, setUploadingFileName] = useState('');
  const [previewDoc, setPreviewDoc] = useState<UploadedDocument | null>(null);

  const subjectMap = Object.fromEntries(subjects.map((s) => [s.id, s]));

  const simulateUpload = (fileName: string, sizeLabel: string, pages: number) => {
    setUploadingFileName(fileName);
    setUploadProgress(15);

    const steps = [42, 74, 100];
    steps.forEach((pct, index) => {
      setTimeout(() => {
        setUploadProgress(pct);
        if (pct === 100) {
          const newDoc: UploadedDocument = {
            id: `doc-${Date.now()}`,
            fileName,
            category,
            subjectId: targetSubjectId,
            uploadedBy: user.name,
            uploadedAt: new Date().toISOString().slice(0, 10),
            fileSize: sizeLabel,
            pages,
            status: 'Ready',
          };
          onAddDocument(newDoc);
          setTimeout(() => {
            setUploadProgress(null);
            setUploadingFileName('');
          }, 350);
        }
      }, (index + 1) * 220);
    });
  };

  const handleFilesSelected = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    const sizeKb = Math.max(120, Math.round(file.size / 1024));
    const sizeLabel =
      sizeKb >= 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`;
    const pages = Math.max(2, Math.min(48, Math.round(sizeKb / 110)));
    simulateUpload(file.name, sizeLabel, pages);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFilesSelected(e.dataTransfer.files);
  };

  const handleQuickSample = () => {
    const sub = subjectMap[targetSubjectId];
    const suffix =
      category === 'Syllabus PDF'
        ? 'R2026_Syllabus.pdf'
        : category === 'Previous Question Paper'
          ? 'EndSem_May2026_Paper.pdf'
          : 'Module_Lecture_Notes.pdf';
    simulateUpload(`${sub?.code ?? 'CS601'}_${suffix}`, '1.3 MB', 14);
  };

  const filteredDocs =
    filterCat === 'All'
      ? documents
      : documents.filter((d) => d.category === filterCat);

  return (
    <div className="space-y-6">
      {/* Upload Configuration & Dropzone */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Upload Academic Materials
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Ingest official university syllabi, past question papers, or faculty lecture notes
              for automated topic extraction.
            </p>
          </div>
          <button
            type="button"
            onClick={handleQuickSample}
            className="text-xs font-semibold text-indigo-700 hover:text-indigo-800 cursor-pointer whitespace-nowrap"
          >
            + Simulate Sample PDF Upload
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Target Course / Subject
            </label>
            <select
              value={targetSubjectId}
              onChange={(e) => setTargetSubjectId(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-600"
            >
              {subjects.map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {sub.code} — {sub.name} (Sem {sub.semester})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Document Type
            </label>
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-lg">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer truncate ${
                    category === cat
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat.replace('Previous Question Paper', 'Past Paper')}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Drag & Drop Surface */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer ${
            isDragging
              ? 'border-indigo-600 bg-indigo-50/50'
              : 'border-slate-300 bg-slate-50/60 hover:border-indigo-400 hover:bg-slate-50'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx,.txt"
            onChange={(e) => handleFilesSelected(e.target.files)}
            className="hidden"
          />
          <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center mx-auto mb-3 text-indigo-600">
            <UploadCloud className="w-6 h-6" />
          </div>
          <p className="text-sm font-semibold text-slate-900">
            Drop your {category} here, or click to browse
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Supports PDF, DOCX, and TXT files up to 25 MB · Automatic unit &amp; CO parsing
          </p>
        </div>

        {uploadProgress !== null && (
          <div className="border border-indigo-200 bg-indigo-50/50 rounded-lg p-3.5">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-medium text-slate-800 truncate">
                Uploading {uploadingFileName}...
              </span>
              <span className="font-mono tabular-nums font-semibold text-indigo-700">
                {uploadProgress}%
              </span>
            </div>
            <div className="h-1.5 w-full bg-indigo-100 rounded-sm overflow-hidden">
              <div
                className="h-full bg-indigo-600 transition-all duration-200"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Document Repository Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900">
              Uploaded Document Library
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Run AI Syllabus Analysis on uploaded PDFs to refresh units and subtopics.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto">
            {(['All', ...CATEGORIES] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilterCat(tab)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  filterCat === tab
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab === 'Previous Question Paper' ? 'Past Papers' : tab}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold text-slate-500">
                <th className="py-3 px-5">Document Name</th>
                <th className="py-3 px-4">Subject</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4 text-right">Size / Pages</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredDocs.map((doc) => {
                const sub = subjectMap[doc.subjectId];
                return (
                  <tr key={doc.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-2.5">
                        <FileText className="w-4 h-4 text-indigo-600 shrink-0" />
                        <div>
                          <div className="font-medium text-slate-900 text-xs sm:text-sm">
                            {doc.fileName}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            Uploaded by {doc.uploadedBy} · {doc.uploadedAt}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-xs">
                      <span className="font-mono font-semibold text-slate-800">
                        {sub?.code}
                      </span>{' '}
                      <span className="text-slate-500">{sub?.shortName}</span>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-600">{doc.category}</td>
                    <td className="py-3.5 px-4 text-xs font-mono tabular-nums text-slate-600 text-right">
                      {doc.fileSize} · {doc.pages}p
                    </td>
                    <td className="py-3.5 px-4 text-xs">
                      {doc.status === 'Analyzed' ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Analyzed
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-indigo-700 font-medium">
                          <FileUp className="w-3.5 h-3.5" />
                          Ready for AI
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setPreviewDoc(doc)}
                          className="p-1.5 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                          title="Preview document extract"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onAnalyzeDocument(doc.id, doc.subjectId)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold cursor-pointer whitespace-nowrap"
                        >
                          <Network className="w-3.5 h-3.5" />
                          {doc.status === 'Analyzed' ? 'View Analysis' : 'Analyze'}
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteDocument(doc.id)}
                          className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                          title="Remove document"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Preview Modal */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50">
          <div className="bg-white border border-slate-200 rounded-xl w-full max-w-xl p-6 shadow-lg space-y-4">
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-100">
              <div>
                <p className="text-xs font-medium text-indigo-700">
                  {previewDoc.category} · {subjectMap[previewDoc.subjectId]?.code}
                </p>
                <h3 className="font-display text-base font-bold text-slate-900 mt-0.5">
                  {previewDoc.fileName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 font-mono text-xs text-slate-700 space-y-2 leading-relaxed max-h-72 overflow-y-auto">
              <div className="font-semibold text-slate-900">
                [Document OCR &amp; Structural Preview — {previewDoc.pages} Pages]
              </div>
              <p>
                Course: {subjectMap[previewDoc.subjectId]?.code} —{' '}
                {subjectMap[previewDoc.subjectId]?.name}
              </p>
              {subjectMap[previewDoc.subjectId]?.units.slice(0, 3).map((u) => (
                <div key={u.id}>
                  <span className="font-semibold text-indigo-700">
                    UNIT {u.number}: {u.title} ({u.weightagePercent}%)
                  </span>
                  <div className="pl-3 text-slate-600">
                    {u.topics.map((t) => `• ${t.title} [${t.subtopics.join(', ')}]`).join('\n')}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const doc = previewDoc;
                  setPreviewDoc(null);
                  onAnalyzeDocument(doc.id, doc.subjectId);
                }}
                className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
              >
                Open in Syllabus Analysis
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
