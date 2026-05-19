import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useATSContext } from '@/hooks/useATSContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import EmptyState from '@/components/ui/EmptyState';
import JobForm from '@/components/jobs/JobForm';
import { getJobStatusColor, getPriorityColor, formatCurrency, formatDate } from '@/lib/utils';
import { Briefcase, Plus, Search, MapPin, Users, Filter } from 'lucide-react';
import { Job, JobStatus } from '@/types';

export default function JobsPage() {
  const { jobs, createJob } = useATSContext();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<JobStatus | 'All'>('All');
  const [showCreate, setShowCreate] = useState(false);

  const filtered = useMemo(() => {
    return jobs.filter(j => {
      const matchSearch = j.title.toLowerCase().includes(search.toLowerCase()) ||
        j.department.toLowerCase().includes(search.toLowerCase()) ||
        j.location.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === 'All' || j.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [jobs, search, statusFilter]);

  const handleCreate = (data: Omit<Job, 'id' | 'createdAt' | 'updatedAt' | 'candidateCount'>) => {
    createJob(data);
    setShowCreate(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Jobs</h1>
          <p className="text-sm text-gray-500">{jobs.length} total positions</p>
        </div>
        <Button onClick={() => setShowCreate(true)}>
          <Plus size={16} />
          Post Job
        </Button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            placeholder="Search jobs..."
            value={search}
            onChange={(e: any) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={15} className="text-gray-400" />
          {(['All', 'Open', 'Paused', 'Draft', 'Closed'] as const).map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                statusFilter === s ? 'bg-brand-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Jobs Grid */}
      {filtered.length === 0 ? (
        <EmptyState icon={Briefcase} title="No jobs found" description="Try adjusting your filters or create a new job posting." action={<Button onClick={() => setShowCreate(true)}><Plus size={14} />Post Job</Button>} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(job => (
            <Card key={job.id} onClick={() => navigate(`/jobs/${job.id}`)} className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-brand-50 rounded-xl flex items-center justify-center">
                  <Briefcase size={18} className="text-brand-600" />
                </div>
                <div className="flex gap-1.5">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getJobStatusColor(job.status)}`}>{job.status}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getPriorityColor(job.priority)}`}>{job.priority}</span>
                </div>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{job.title}</h3>
              <p className="text-sm text-gray-500 mb-3">{job.department}</p>
              <div className="flex items-center gap-1 mb-2">
                <MapPin size={12} className="text-gray-400" />
                <span className="text-xs text-gray-500">{job.location}</span>
              </div>
              <p className="text-sm font-medium text-gray-700 mb-3">
                {formatCurrency(job.salaryMin, job.currency)} – {formatCurrency(job.salaryMax, job.currency)}
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="flex items-center gap-1">
                  <Users size={12} className="text-gray-400" />
                  <span className="text-xs text-gray-500">{job.candidateCount} applicants</span>
                </div>
                <span className="text-xs text-gray-400">Posted {formatDate(job.openDate)}</span>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal open={showCreate} onClose={() => setShowCreate(false)} title="Post New Job" size="lg">
        <JobForm
          onSubmit={handleCreate}
          onCancel={() => setShowCreate(false)}
        />
      </Modal>
    </div>
  );
}
