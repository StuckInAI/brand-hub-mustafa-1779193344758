import { useState } from 'react';
import { useATSContext } from '@/hooks/useATSContext';
import { getStageColor } from '@/lib/utils';
import { Stage } from '@/types';
import Card from '@/components/ui/Card';
import { Star, GitBranch } from 'lucide-react';
import EmptyState from '@/components/ui/EmptyState';

const STAGES: Stage[] = ['Applied', 'Interviewed', 'Offered', 'Hired', 'Rejected'];

export default function PipelinePage() {
  const { applications, candidates, jobs, updateApplicationStage } = useATSContext();
  const [draggedId, setDraggedId] = useState<string | null>(null);

  const byStage = (stage: Stage) => applications.filter(a => a.stage === stage);

  const handleDrop = (stage: Stage) => {
    if (draggedId) {
      updateApplicationStage(draggedId, stage);
      setDraggedId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Pipeline</h1>
        <p className="text-sm text-gray-500 mt-1">Drag and drop candidates between stages</p>
      </div>

      {applications.length === 0 ? (
        <EmptyState icon={GitBranch} title="No applications" description="Applications will appear here once created." />
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {STAGES.map(stage => {
            const stageApps = byStage(stage);
            return (
              <div
                key={stage}
                className="flex-shrink-0 w-64"
                onDragOver={e => e.preventDefault()}
                onDrop={() => handleDrop(stage)}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getStageColor(stage)}`}>
                    {stage}
                  </span>
                  <span className="text-xs text-gray-500 font-medium">{stageApps.length}</span>
                </div>
                <div className="space-y-2 min-h-[200px] bg-gray-50 rounded-xl p-2">
                  {stageApps.map(app => {
                    const candidate = candidates.find(c => c.id === app.candidateId);
                    const job = jobs.find(j => j.id === app.jobId);
                    return (
                      <div
                        key={app.id}
                        draggable
                        onDragStart={() => setDraggedId(app.id)}
                        className="bg-white rounded-lg border border-gray-200 p-3 cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow"
                      >
                        <p className="text-sm font-semibold text-gray-900">
                          {candidate ? `${candidate.firstName} ${candidate.lastName}` : 'Unknown'}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5 truncate">{job?.title || 'Unknown Job'}</p>
                        <div className="flex items-center gap-0.5 mt-1.5">
                          {[1,2,3,4,5].map(s => (
                            <Star key={s} size={10} className={s <= app.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'} />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
