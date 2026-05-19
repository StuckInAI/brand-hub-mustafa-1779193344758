import { useParams, useNavigate } from 'react-router-dom';
import { useATSContext } from '@/hooks/useATSContext';
import { formatDate, getStageColor, formatCurrency } from '@/lib/utils';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { ArrowLeft, Mail, Phone, MapPin, Linkedin, Globe, Tag, Briefcase, Star } from 'lucide-react';

export default function CandidateDetailPage() {
  const { candidateId } = useParams<{ candidateId: string }>();
  const navigate = useNavigate();
  const { candidates, applications, jobs } = useATSContext();

  const candidate = candidates.find(c => c.id === candidateId);
  if (!candidate) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <p className="text-gray-500">Candidate not found.</p>
        <Button className="mt-4" onClick={() => navigate('/candidates')}>Back to Candidates</Button>
      </div>
    );
  }

  const candidateApps = applications.filter(a => a.candidateId === candidateId);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate('/candidates')} className="p-2 rounded-lg hover:bg-gray-100 text-gray-500">
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{candidate.firstName} {candidate.lastName}</h1>
          <p className="text-sm text-gray-500">{candidate.currentTitle}{candidate.currentCompany ? ` at ${candidate.currentCompany}` : ''}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 space-y-4">
          <h2 className="font-semibold text-gray-900">Contact Info</h2>
          {candidate.email && (
            <div className="flex items-center gap-2 text-sm">
              <Mail size={15} className="text-gray-400" />
              <a href={`mailto:${candidate.email}`} className="text-brand-600 hover:underline">{candidate.email}</a>
            </div>
          )}
          {candidate.phone && (
            <div className="flex items-center gap-2 text-sm">
              <Phone size={15} className="text-gray-400" />
              <span className="text-gray-700">{candidate.phone}</span>
            </div>
          )}
          {candidate.location && (
            <div className="flex items-center gap-2 text-sm">
              <MapPin size={15} className="text-gray-400" />
              <span className="text-gray-700">{candidate.location}</span>
            </div>
          )}
          {candidate.linkedIn && (
            <div className="flex items-center gap-2 text-sm">
              <Linkedin size={15} className="text-gray-400" />
              <a href={`https://${candidate.linkedIn}`} target="_blank" rel="noreferrer" className="text-brand-600 hover:underline truncate">{candidate.linkedIn}</a>
            </div>
          )}
          {candidate.portfolio && (
            <div className="flex items-center gap-2 text-sm">
              <Globe size={15} className="text-gray-400" />
              <a href={`https://${candidate.portfolio}`} target="_blank" rel="noreferrer" className="text-brand-600 hover:underline truncate">{candidate.portfolio}</a>
            </div>
          )}
          <div className="flex items-start gap-2 text-sm">
            <Tag size={15} className="text-gray-400 mt-0.5" />
            <div className="flex flex-wrap gap-1">
              {candidate.tags.length > 0 ? candidate.tags.map(tag => (
                <Badge key={tag} variant="info">{tag}</Badge>
              )) : <span className="text-gray-400">No tags</span>}
            </div>
          </div>
          <div className="pt-2 border-t border-gray-100 text-xs text-gray-400">
            <p>Source: {candidate.source}</p>
            <p>Added: {formatDate(candidate.createdAt)}</p>
          </div>
        </Card>

        <div className="lg:col-span-2 space-y-4">
          <h2 className="font-semibold text-gray-900">Applications ({candidateApps.length})</h2>
          {candidateApps.length === 0 ? (
            <Card className="p-8 text-center">
              <Briefcase size={28} className="text-gray-300 mx-auto mb-2" />
              <p className="text-gray-500 text-sm">No applications yet.</p>
            </Card>
          ) : (
            candidateApps.map(app => {
              const job = jobs.find(j => j.id === app.jobId);
              return (
                <Card key={app.id} className="p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">{job?.title || 'Unknown Job'}</p>
                      <p className="text-xs text-gray-500">{job?.department} · {job?.location}</p>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getStageColor(app.stage)}`}>
                      {app.stage}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} size={12} className={s <= app.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'} />
                    ))}
                  </div>
                  <div className="text-xs text-gray-400">
                    Applied: {formatDate(app.appliedAt)}
                    {job && <> · Salary: {formatCurrency(job.salaryMin, job.currency)} – {formatCurrency(job.salaryMax, job.currency)}</>}
                  </div>
                  {app.notes.length > 0 && (
                    <div className="border-t border-gray-100 pt-2 space-y-1">
                      {app.notes.map(note => (
                        <p key={note.id} className="text-xs text-gray-600">
                          <span className="font-medium">{note.authorName}:</span> {note.content}
                        </p>
                      ))}
                    </div>
                  )}
                </Card>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
