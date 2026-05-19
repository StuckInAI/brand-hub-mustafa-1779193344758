import { useState } from 'react';
import { useATSContext } from '@/hooks/useATSContext';
import { getStageColor, formatRelativeTime, formatDate } from '@/lib/utils';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import EmptyState from '@/components/ui/EmptyState';
import { FileText, Search, Star } from 'lucide-react';
import { Stage } from '@/types';

const STAGES: Stage[] = ['Applied', 'Interviewed', 'Offered', 'Hired', 'Rejected'];

export default function ApplicationsPage() {
  const { applications, candidates, jobs } = useATSContext();
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState<Stage | 'All'>('All');

  const filtered = applications.filter(app => {
    const candidate = candidates.find(c => c.id === app.candidateId);
    const job = jobs.find(j => j.id === app.jobId);
    const name = candidate ? `${candidate.firstName} ${candidate.lastName}`.toLowerCase() : '';
    const title = job?.title.toLowerCase() || '';
    const matchesSearch = !search || name.includes(search.toLowerCase()) || title.includes(search.toLowerCase());
    const matchesStage = stageFilter === 'All' || app.stage === stageFilter;
    return matchesSearch && matchesStage;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Applications</h1>
          <p className="text-sm text-gray-500 mt-1">{applications.length} total applications</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by candidate or job..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setStageFilter('All')}
            className={`px-3 py-1.5 text-sm rounded-lg font-medium transition-colors ${
              stageFilter === 'All' ? 'bg-brand-600 text-white' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            All
          </button>
          {STAGES.map(stage => (
            <button
              key={stage}
              onClick={() => setStageFilter(stage)}
              className={`px-3 py-1.5 text-sm rounded-lg font-medium transition-colors ${
                stageFilter === stage ? 'bg-brand-600 text-white' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {stage}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={FileText} title="No applications found" description="Try adjusting your filters." />
      ) : (
        <div className="space-y-3">
          {filtered.map(app => {
            const candidate = candidates.find(c => c.id === app.candidateId);
            const job = jobs.find(j => j.id === app.jobId);
            return (
              <Card key={app.id} className="p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold text-gray-900">
                        {candidate ? `${candidate.firstName} ${candidate.lastName}` : 'Unknown'}
                      </p>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getStageColor(app.stage)}`}>
                        {app.stage}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 truncate">{job?.title || 'Unknown Job'}</p>
                    <p className="text-xs text-gray-400 mt-1">{job?.department} · {job?.location}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <div className="flex items-center gap-0.5">
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} size={12} className={s <= app.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'} />
                      ))}
                    </div>
                    <span className="text-xs text-gray-400">{formatRelativeTime(app.appliedAt)}</span>
                    {app.interviewScheduled && (
                      <Badge variant="info" size="sm">Interview: {formatDate(app.interviewScheduled.scheduledAt)}</Badge>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
