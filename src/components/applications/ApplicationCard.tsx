import { Application, Candidate, Job } from '@/types';
import { getStageColor, formatRelativeTime } from '@/lib/utils';
import Badge from '@/components/ui/Badge';
import { Star, MapPin } from 'lucide-react';

type ApplicationCardProps = {
  application: Application;
  candidate: Candidate;
  job: Job;
  onClick: () => void;
};

export default function ApplicationCard({ application, candidate, job, onClick }: ApplicationCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg border border-gray-200 p-3 cursor-pointer hover:shadow-md hover:border-brand-300 transition-all"
    >
      <div className="flex items-start justify-between mb-2">
        <div>
          <p className="text-sm font-semibold text-gray-900">{candidate.firstName} {candidate.lastName}</p>
          <p className="text-xs text-gray-500">{candidate.currentTitle}</p>
        </div>
        <div className="flex items-center gap-0.5">
          {[1,2,3,4,5].map(s => (
            <Star key={s} size={10} className={s <= application.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'} />
          ))}
        </div>
      </div>
      <p className="text-xs font-medium text-gray-700 mb-2 truncate">{job.title}</p>
      <div className="flex items-center justify-between">
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getStageColor(application.stage)}`}>
          {application.stage}
        </span>
        <span className="text-xs text-gray-400">{formatRelativeTime(application.appliedAt)}</span>
      </div>
      {candidate.location && (
        <div className="flex items-center gap-1 mt-1.5">
          <MapPin size={10} className="text-gray-400" />
          <span className="text-xs text-gray-400">{candidate.location}</span>
        </div>
      )}
    </div>
  );
}
