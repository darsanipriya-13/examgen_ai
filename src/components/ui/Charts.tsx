import React, { useState } from 'react';
import { BloomLevel, DifficultyLevel, QuestionItem, Subject } from '../../types/examgen';
import { BLOOM_METADATA } from '../../data/mockData';

const BLOOM_ORDER: BloomLevel[] = [
  'Remember',
  'Understand',
  'Apply',
  'Analyze',
  'Evaluate',
  'Create',
];

export const BloomDistributionChart: React.FC<{ questions: QuestionItem[] }> = ({
  questions,
}) => {
  const [hovered, setHovered] = useState<BloomLevel | null>(null);
  const total = questions.length || 1;
  const counts = BLOOM_ORDER.map((lvl) => ({
    level: lvl,
    count: questions.filter((q) => q.bloomLevel === lvl).length,
    meta: BLOOM_METADATA[lvl],
  }));
  const maxCount = Math.max(...counts.map((c) => c.count), 1);

  return (
    <div className="space-y-3">
      {counts.map(({ level, count, meta }) => {
        const pct = Math.round((count / total) * 100);
        const widthPct = Math.round((count / maxCount) * 100);
        const isHovered = hovered === level;
        return (
          <div
            key={level}
            onMouseEnter={() => setHovered(level)}
            onMouseLeave={() => setHovered(null)}
            className="group cursor-default"
          >
            <div className="flex items-center justify-between text-xs mb-1">
              <div className="flex items-center gap-2">
                <span className="font-mono font-semibold text-slate-500 w-6">
                  {meta.code}
                </span>
                <span className="font-medium text-slate-800">{level}</span>
              </div>
              <div className="flex items-center gap-2 font-mono tabular-nums text-slate-600">
                <span className="font-semibold text-slate-900">{count}</span>
                <span className="text-slate-400">({pct}%)</span>
              </div>
            </div>
            <div className="h-2.5 w-full bg-slate-100 rounded-sm overflow-hidden">
              <div
                className="h-full transition-all duration-200 rounded-sm"
                style={{
                  width: `${Math.max(widthPct, count > 0 ? 4 : 0)}%`,
                  backgroundColor: meta.barColor,
                  opacity: hovered && !isHovered ? 0.45 : 1,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const DifficultyBreakdownChart: React.FC<{ questions: QuestionItem[] }> = ({
  questions,
}) => {
  const levels: { label: DifficultyLevel; color: string }[] = [
    { label: 'Easy', color: '#059669' },
    { label: 'Medium', color: '#4f46e5' },
    { label: 'Hard', color: '#0f172a' },
  ];
  const total = questions.length || 1;
  const stats = levels.map((l) => {
    const count = questions.filter((q) => q.difficulty === l.label).length;
    return {
      ...l,
      count,
      pct: Math.round((count / total) * 100),
    };
  });

  // Compute SVG donut segments
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 112 112" className="w-full h-full -rotate-90">
          <circle
            cx="56"
            cy="56"
            r={radius}
            fill="none"
            stroke="#f1f5f9"
            strokeWidth="14"
          />
          {stats.map((item) => {
            const segLen = (item.count / total) * circumference;
            const dashOffset = -offset;
            offset += segLen;
            return (
              <circle
                key={item.label}
                cx="56"
                cy="56"
                r={radius}
                fill="none"
                stroke={item.color}
                strokeWidth="14"
                strokeDasharray={`${segLen} ${circumference - segLen}`}
                strokeDashoffset={dashOffset}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-xl font-bold font-mono tabular-nums text-slate-900">
            {questions.length}
          </span>
          <span className="text-[11px] text-slate-500">Questions</span>
        </div>
      </div>

      <div className="flex-1 w-full space-y-2.5">
        {stats.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between py-1.5 border-b border-slate-100 last:border-0 text-sm"
          >
            <div className="flex items-center gap-2.5">
              <span
                className="w-2.5 h-2.5 rounded-xs shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="font-medium text-slate-700">{item.label}</span>
            </div>
            <div className="font-mono tabular-nums text-xs text-slate-600">
              <span className="font-semibold text-slate-900">{item.count}</span>{' '}
              <span className="text-slate-400">· {item.pct}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const UnitCoverageChart: React.FC<{
  subject: Subject;
  questions: QuestionItem[];
}> = ({ subject, questions }) => {
  const subjectQuestions = questions.filter((q) => q.subjectId === subject.id);

  return (
    <div className="space-y-3.5">
      {subject.units.map((unit) => {
        const unitQs = subjectQuestions.filter((q) => q.unitId === unit.id);
        const approvedCount = unitQs.filter((q) => q.status === 'Approved').length;
        const targetQuestions = 4;
        const coveragePct = Math.min(100, Math.round((unitQs.length / targetQuestions) * 100));

        return (
          <div key={unit.id} className="space-y-1.5">
            <div className="flex items-center justify-between gap-4 text-xs">
              <div className="truncate font-medium text-slate-800">
                <span className="font-mono text-indigo-700 mr-1.5">U{unit.number}</span>
                {unit.title}
              </div>
              <div className="font-mono tabular-nums text-slate-600 shrink-0">
                <span className="font-semibold text-slate-900">{unitQs.length}</span> Qs
                <span className="text-slate-400 mx-1">·</span>
                <span>{approvedCount} approved</span>
                <span className="text-slate-400 mx-1">·</span>
                <span className="text-indigo-700 font-semibold">{coveragePct}%</span>
              </div>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-sm overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-slate-800 to-indigo-600 transition-all duration-300"
                style={{ width: `${coveragePct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
