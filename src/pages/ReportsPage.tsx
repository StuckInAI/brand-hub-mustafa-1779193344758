import { useATSContext } from '@/hooks/useATSContext';
import Card from '@/components/ui/Card';
import StatsCard from '@/components/ui/StatsCard';
import { BarChart2, Briefcase, Users, FileText, TrendingUp, CheckCircle } from 'lucide-react';
import { Stage } from '@/types';
import { getStageColor } from '@/lib/utils';

const STAGES: Stage[] = ['Applied', 'Interviewed', 'Offered', 'Hired', 'Rejected'];

export default function ReportsPage() {
  const { jobs, candidates, applications } = useATSContext();

  const openJobs = jobs.filter(j => j.status === 'Open').length;
  const hired = applications.filter(a => a.stage === 'Hired').length;
  const conversionRate = applications.length > 0
    ? Math.round((hired / applications.length) * 100)
    : 0;

  const stageBreakdown = STAGES.map(stage => ({
    stage,
    count: applications.filter(a => a.stage === stage).length,
    pct: applications.length > 0
      ? Math.round((applications.filter(a => a.stage === stage).length / applications.length) * 100)
      : 0,
  }));

  const byDept = jobs.reduce<Record<string, number>>((acc, job) => {
    acc[job.department] = (acc[job.department] || 0) + 1;
    return acc;
  }, {});

  const topSources = candidates.reduce<Record<string, number>>((acc, c) => {
    acc[c.source] = (acc[c.source] || 0) + 1;
    return acc;
  }, {});

  const sortedSources = Object.entries(topSources).sort((a, b) => b[1] - a[1]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
        <p className="text-sm text-gray-500 mt-1">Recruitment analytics overview</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Open Jobs" value={openJobs} icon={Briefcase} iconBg="bg-blue-50" iconColor="text-blue-600" />
        <StatsCard title="Total Candidates" value={candidates.length} icon={Users} iconBg="bg-purple-50" iconColor="text-purple-600" />
        <StatsCard title="Applications" value={applications.length} icon={FileText} iconBg="bg-amber-50" iconColor="text-amber-600" />
        <StatsCard title="Conversion Rate" value={`${conversionRate}%`} icon={TrendingUp} iconBg="bg-green-50" iconColor="text-green-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <BarChart2 size={18} className="text-brand-600" /> Pipeline Breakdown
          </h2>
          <div className="space-y-3">
            {stageBreakdown.map(({ stage, count, pct }) => (
              <div key={stage}>
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getStageColor(stage)}`}>{stage}</span>
                  <span className="text-sm font-semibold text-gray-700">{count} <span className="text-gray-400 font-normal">({pct}%)</span></span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-1.5">
                  <div className="bg-brand-500 h-1.5 rounded-full" style={{ width: `${pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Briefcase size={18} className="text-brand-600" /> Jobs by Department
          </h2>
          <div className="space-y-2">
            {Object.entries(byDept).map(([dept, count]) => (
              <div key={dept} className="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0">
                <span className="text-sm text-gray-700">{dept}</span>
                <span className="text-sm font-semibold text-gray-900">{count}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Users size={18} className="text-brand-600" /> Candidate Sources
          </h2>
          <div className="space-y-2">
            {sortedSources.map(([source, count]) => (
              <div key={source} className="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0">
                <span className="text-sm text-gray-700">{source}</span>
                <span className="text-sm font-semibold text-gray-900">{count}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <CheckCircle size={18} className="text-green-600" /> Hiring Summary
          </h2>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Total Applications</span>
              <span className="font-semibold">{applications.length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Interviewed</span>
              <span className="font-semibold">{applications.filter(a => a.stage === 'Interviewed').length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Offers Made</span>
              <span className="font-semibold">{applications.filter(a => a.stage === 'Offered').length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Hired</span>
              <span className="font-semibold text-green-600">{hired}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Rejected</span>
              <span className="font-semibold text-red-500">{applications.filter(a => a.stage === 'Rejected').length}</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
