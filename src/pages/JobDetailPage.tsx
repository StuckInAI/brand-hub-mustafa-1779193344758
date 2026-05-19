import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useATSContext } from '@/hooks/useATSContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import JobForm from '@/components/jobs/JobForm';
import { getJobStatusColor, getPriorityColor, formatCurrency, formatDate, getStageColor } from '@/lib/utils';
import { ArrowLeft, MapPin, Calendar, Edit, Trash2, Users, CheckCircle } from 'lucide-react';
import { Job, Stage } from '@/types';

const STAGES: Stage[] = ['Applied', 'Interviewed', 'Offered', 'Hired', 'Rejected'];

export default function JobDetailPage() {
  const { jobId } = useParams<{ jobId: string }>();
  const navigate = useNavigate();
  const { jobs, candidates, applications, updateJob, deleteJob, updateApplicationStage } = useATSContext();
  const [showEdit, setShowEdit] = useState(false);
  const [activeStage, setActiveStage] = useState<Stage | 'All'>('All');

  const job = useMemo(() => jobs.find(j => j.id === jobId), [jobs, jobId]);
  const jobApplications = useMemo(() => applications.filter(a => a.jobId === jobId), [applications, jobId]);

  const filtered = useMemo(() => {
    if (activeStage === 'All') return jobApplications;
    return jobApplications.filter(a => a.stage === activeStage);
  }, [jobApplications, activeStage]);

  if (!job) return (
    <div className="text-center py-20">
      <p className="text-gray-500">Job not found.</p>
      <Button variant="secondary" onClick={() => navigate('/jobs')} className="mt-4">Back to Jobs</Button>
    </div>
  );

  const handleEdit = (data: Omit<Job, 'id' | 'createdAt' | 'updatedAt' | 'candidateCount'>) => {
    updateJob(job.id, data);
    setShowEdit(false);
  };

  const handleDelete = () => {
    if (confirm('Delete this job? This action cannot be undone.')) {
      deleteJob(job.id);
      navigate('/jobs');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/jobs')} className="p-2 rounded-lg hover:bg-gray-100 text-gray-500">
            <ArrowLeft size={18} />
          </button>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-xl font-bold text-gray-900">{job.title}</h1>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getJobStatusColor(job.status)}`}>{job.status}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getPriorityColor(job.priority)}`}>{job.priority}</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-500">
              <span>{job.department}</span>
              <span>·</span>
              <div className="flex items-center gap-1"><MapPin size={12} />{job.location}</div>
              <span>·</span>
              <span>{job.employmentType}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={() => setShowEdit(true)}><Edit size={14} />Edit</Button>
          <Button variant="danger" size="sm" onClick={handleDelete}><Trash2 size={14} />Delete</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Details */}
        <div className="lg:col-span-1 space-y-4">
          <Card className="p-5">
            <h3 className="font-semibold text-gray-900 mb-3">Job Details</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Salary</span>
                <span className="font-medium">{formatCurrency(job.salaryMin, job.currency)} – {formatCurrency(job.salaryMax, job.currency)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Type</span>
                <span className="font-medium">{job.employmentType}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Open Date</span>
                <span className="font-medium">{formatDate(job.openDate)}</span>
              </div>
              {job.closeDate && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Close Date</span>
                  <span className="font-medium">{formatDate(job.closeDate)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Applicants</span>
                <span className="font-medium">{jobApplications.length}</span>
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="font-semibold text-gray-900 mb-3">Description</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{job.description}</p>
          </Card>

          <Card className="p-5">
            <h3 className="font-semibold text-gray-900 mb-3">Requirements</h3>
            <ul className="space-y-2">
              {job.requirements.map((req, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle size={14} className="text-brand-500 mt-0.5 shrink-0" />
                  {req}
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Right: Applications */}
        <div className="lg:col-span-2">
          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Applications ({jobApplications.length})</h3>
            </div>

            {/* Stage tabs */}
            <div className="flex gap-1 flex-wrap mb-4">
              {(['All', ...STAGES] as const).map(s => (
                <button
                  key={s}
                  onClick={() => setActiveStage(s as Stage | 'All')}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                    activeStage === s ? 'bg-brand-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {s} ({s === 'All' ? jobApplications.length : jobApplications.filter(a => a.stage === s).length})
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {filtered.map(app => {
                const cand = candidates.find(c => c.id === app.candidateId);
                if (!cand) return null;
                return (
                  <div key={app.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-brand-100 rounded-full flex items-center justify-center">
                        <span className="text-xs font-semibold text-brand-700">{cand.firstName[0]}{cand.lastName[0]}</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{cand.firstName} {cand.lastName}</p>
                        <p className="text-xs text-gray-500">{cand.currentTitle} at {cand.currentCompany}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <select
                        value={app.stage}
                        onChange={(e: any) => updateApplicationStage(app.id, e.target.value as Stage)}
                        className="text-xs border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-brand-500"
                        onClick={(e: any) => e.stopPropagation()}
                      >
                        {STAGES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <button
                        onClick={() => navigate(`/candidates/${cand.id}`)}
                        className="text-xs text-brand-600 hover:underline font-medium"
                      >
                        View
                      </button>
                    </div>
                  </div>
                );
              })}
              {filtered.length === 0 && (
                <p className="text-sm text-gray-400 text-center py-6">No applications in this stage.</p>
              )}
            </div>
          </Card>
        </div>
      </div>

      <Modal open={showEdit} onClose={() => setShowEdit(false)} title="Edit Job" size="lg">
        <JobForm initial={job} onSubmit={handleEdit} onCancel={() => setShowEdit(false)} />
      </Modal>
    </div>
  );
}
