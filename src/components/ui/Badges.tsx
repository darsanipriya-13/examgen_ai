import React from 'react';
import {
  BloomLevel,
  DifficultyLevel,
  QuestionStatus,
  QuestionType,
} from '../../types/examgen';
import { BLOOM_METADATA } from '../../data/mockData';
import { CheckCircle2, Clock, FileEdit } from 'lucide-react';

export const BloomBadge: React.FC<{ level: BloomLevel; compact?: boolean }> = ({
  level,
  compact = false,
}) => {
  const meta = BLOOM_METADATA[level];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-xs font-medium whitespace-nowrap shrink-0 ${meta.colorClass}`}
      title={`Bloom's Level ${meta.code}: ${meta.description}`}
    >
      <span className="font-mono text-[11px] font-semibold opacity-80">{meta.code}</span>
      {!compact && <span>{level}</span>}
    </span>
  );
};

export const DifficultyIndicator: React.FC<{ difficulty: DifficultyLevel }> = ({
  difficulty,
}) => {
  const bars = difficulty === 'Easy' ? 1 : difficulty === 'Medium' ? 2 : 3;
  const activeColor =
    difficulty === 'Easy'
      ? 'bg-emerald-600'
      : difficulty === 'Medium'
        ? 'bg-amber-500'
        : 'bg-rose-600';
  const textColor =
    difficulty === 'Easy'
      ? 'text-emerald-700'
      : difficulty === 'Medium'
        ? 'text-amber-700'
        : 'text-rose-700';

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${textColor}`}>
      <span className="inline-flex items-end gap-0.5 h-3" aria-hidden="true">
        {[1, 2, 3].map((idx) => (
          <span
            key={idx}
            className={`w-1 rounded-xs ${
              idx === 1 ? 'h-1.5' : idx === 2 ? 'h-2.5' : 'h-3'
            } ${idx <= bars ? activeColor : 'bg-slate-200'}`}
          />
        ))}
      </span>
      <span>{difficulty}</span>
    </span>
  );
};

export const DiversityIndicator: React.FC<{ score: number }> = ({ score }) => {
  const label = score >= 92 ? 'High' : score >= 85 ? 'Balanced' : 'Moderate';
  return (
    <div className="inline-flex items-center gap-2 text-xs text-slate-600 whitespace-nowrap shrink-0">
      <div className="w-12 h-1.5 bg-slate-100 rounded-xs overflow-hidden border border-slate-200">
        <div
          className="h-full bg-indigo-600"
          style={{ width: `${Math.min(100, Math.max(0, score))}%` }}
        />
      </div>
      <span className="font-mono tabular-nums text-[11px] font-medium text-slate-700">
        {score}%
      </span>
      <span className="text-slate-400">·</span>
      <span>{label} diversity</span>
    </div>
  );
};

export const StatusIndicator: React.FC<{ status: QuestionStatus }> = ({ status }) => {
  if (status === 'Approved') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 whitespace-nowrap shrink-0">
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
        Approved
      </span>
    );
  }
  if (status === 'Pending Review') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 whitespace-nowrap shrink-0">
        <Clock className="w-3.5 h-3.5 text-amber-600" />
        Pending Review
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 whitespace-nowrap shrink-0">
      <FileEdit className="w-3.5 h-3.5 text-slate-500" />
      Draft
    </span>
  );
};

export const QuestionTypeLabel: React.FC<{ type: QuestionType }> = ({ type }) => {
  return (
    <span className="text-xs font-medium text-slate-600 whitespace-nowrap shrink-0">
      {type}
    </span>
  );
};
