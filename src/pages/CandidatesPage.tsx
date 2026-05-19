import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useATSContext } from '@/hooks/useATSContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import EmptyState from '@/components/ui/EmptyState';
import CandidateForm from '@/components/candidates/CandidateForm';
import { Users, Plus, Search, MapPin, Briefcase, Mail } from 'lucide-react';
import { Candidate } from '@/types';
import { formatRelativeTime } from '@/lib/utils';

export default function CandidatesPage() {
  const { candidates, applications, createCandidate } = useATSContext();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [sourceFilter, setSourceFilter] = useState('All');
  const [showCreate, setShowCreate] = useState(false);

  const sources = useMemo(() => ['All', ...Array.from(new Set(candidates.map(c => c.source)))], [candidates]);

  const filtered = useMemo(() => {
    return candidates.filter(c => {
      const full = `${c.firstName} ${c.lastName} ${c.email} ${c.currentTitle} ${c.currentCompany}`.toLowerCase();
      const matchSearch = full.includes(search.toLowerCase());
      const matchSource = sourceFilter === 'All' || c.source === sourceFilter;
      return matchSearch && matchSource;
    });
  }, [candidates, search, sourceFilter]);

  const handleCreate = (data: Omit<Candidate, 'id' | 'createdAt' | 'updatedAt'>) => {
    createCandidate(data);
    setShowCreate(false);
  };

  const getAppCount = (candidateId: string) => applications.filter(a => a.candidateId === candidateId).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Candidates</h1>
          <p className="text-sm text-gray-500">{candidates.length} total candidates</p>
        </div>
        <Button onClick={() => setShowCreate(true)}><Plus size={16} />Add Candidate</Button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            placeholder="Search candidates..."
            value={search}
            onChange={(e: any) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {sources.map(s => (
            <button
              key={s}
              onClick={() => setSourceFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                sourceFilter === s ? 'bg-brand-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <EmptyState icon={Users} title="No candidates found" description="Add candidates manually or adjust your search." action={<Button onClick={() => setShowCreate(true)}><Plus size={14} />Add Candidate</Button>} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(candidate => (
            <Card key={candidate.id} onClick={() => navigate(`/candidates/${candidate.id}`)} className="p-5">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 bg-brand-100 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-sm font-semibold text-brand-700">{candidate.firstName[0]}{candidate.lastName[0]}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 truncate">{candidate.firstName} {candidate.lastName}</p>
                  <p className="text-xs text-gray-500 truncate">{candidate.currentTitle}</p>
                </div>
                <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-full text-gray-600 shrink-0">{candidate.source}</span>
              </div>
              <div className="space-y-1.5 mb-3">
                <div className="flex items-center gap-1.5">
                  <Briefcase size={12} className="text-gray-400" />
                  <span className="text-xs text-gray-600 truncate">{candidate.currentCompany}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Mail size={12} className="text-gray-400" />
                  <span className="text-xs text-gray-600 truncate">{candidate.email}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin size={12} className="text-gray-400" />
                  <span className="text-xs text-gray-600">{candidate.location}</span>
                </div>
              </div>
              {candidate.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-3">
                  {candidate.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="text-xs bg-brand-50 text-brand-700 px-2 py-0.5 rounded-full">{tag}</span>
                  ))}
                </div>
              )}
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <span className="text-xs text-gray-400">{getAppCount(candidate.id)} application(s)</span>
                <span className="text-xs text-gray-400">{formatRelativeTime(candidate.createdAt)}</span>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal open={showCreate} onClose={() => setShowCreate(false)} title="Add Candidate" size="lg">
        <CandidateForm onSubmit={handleCreate} onCancel={() => setShowCreate(false)} />
      </Modal>
    </div>
  );
}
