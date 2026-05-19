import { useATSContext } from '@/hooks/useATSContext';
import { formatDate } from '@/lib/utils';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import EmptyState from '@/components/ui/EmptyState';
import { Calendar, Video, MapPin, Users } from 'lucide-react';

export default function InterviewsPage() {
  const { applications, candidates, jobs } = useATSContext();

  const scheduled = applications
    .filter(a => a.interviewScheduled !== null)
    .sort((a, b) =>
      new Date(a.interviewScheduled!.scheduledAt).getTime() - new Date(b.interviewScheduled!.scheduledAt).getTime()
    );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Interviews</h1>
        <p className="text-sm text-gray-500 mt-1">{scheduled.length} scheduled interview{scheduled.length !== 1 ? 's' : ''}</p>
      </div>

      {scheduled.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title="No interviews scheduled"
          description="Interviews will appear here once scheduled via applications."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {scheduled.map(app => {
            const interview = app.interviewScheduled!;
            const candidate = candidates.find(c => c.id === app.candidateId);
            const job = jobs.find(j => j.id === app.jobId);
            return (
              <Card key={app.id} className="p-5 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">
                      {candidate ? `${candidate.firstName} ${candidate.lastName}` : 'Unknown'}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">{job?.title || 'Unknown Job'}</p>
                  </div>
                  <Badge variant={interview.status === 'Scheduled' ? 'info' : interview.status === 'Completed' ? 'success' : 'warning'}>
                    {interview.status}
                  </Badge>
                </div>

                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar size={14} className="text-gray-400" />
                    <span>{formatDate(interview.scheduledAt)} · {interview.duration} min</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Video size={14} className="text-gray-400" />
                    <span>{interview.format}</span>
                  </div>
                  {interview.location && (
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin size={14} className="text-gray-400" />
                      <span>{interview.location}</span>
                    </div>
                  )}
                  {interview.interviewers.length > 0 && (
                    <div className="flex items-center gap-2 text-gray-600">
                      <Users size={14} className="text-gray-400" />
                      <span className="truncate">{interview.interviewers.join(', ')}</span>
                    </div>
                  )}
                </div>

                {interview.notes && (
                  <p className="text-xs text-gray-500 border-t border-gray-100 pt-2">{interview.notes}</p>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
