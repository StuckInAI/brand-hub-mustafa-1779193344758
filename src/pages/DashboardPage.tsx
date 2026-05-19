import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useATSContext } from '@/hooks/useATSContext';
import StatsCard from '@/components/ui/StatsCard';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { Briefcase, Users, FileText, TrendingUp, Calendar, Activity } from 'lucide-react';
import { formatRelativeTime, getStageColor, formatCurrency } from '@/lib/utils';
import { Stage } from '@/types';

const STAGES: Stage[] = ['Applied', 'Interviewed', 'Offered', 'Hired', 'Rejected'];

export default function DashboardPage() {
  const { jobs, candidates, applications, activity } = useATSContext();
  const navigate = useNavigate();

  const metrics = useMemo(() => {
    const openJobs = jobs.filter(j => j.status === 'Open').length;
    const stageBreakdown: Record<string, number> = {};
    STAGES.forEach(s => { stageBreakdown[s] = 0; });
    applications.forEach(a => { stageBreakdown[a.stage] = (stageBreakdown[a.stage] || 0) + 1; });

    const sourceBreakdown: Record<string, number> = {};
    candidates.forEach(c => { sourceBreakdown[c.source] = (sourceBreakdown[c.source] || 0) + 1; });

    const hired = applications.filter(a => a.stage === 'Hired').length;
    const offered = applications.filter(a => a.stage === 'Offered' || a.stage === 'Hired').length;
    const offerAcceptRate = offered > 0 ? Math.round((hired / offered) * 100) : 0;

    return { openJobs, stageBreakdown, sourceBreakdown, offerAcceptRate };
  }, [jobs, candidates, applications]);

  const recentJobs = useMemo(() => jobs.filter(j => j.status === 'Open').slice(0, 5), [jobs]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-0.5">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Open Jobs" value={metrics.openJobs} icon={Briefcase} change={`${jobs.length} total`} />
        <StatsCard title="Total Candidates" value={candidates.length} icon={Users} iconColor="text-purple-600" iconBg="bg-purple-50" />
        <StatsCard title="Applications" value={applications.length} icon={FileText} iconColor="text-blue-600" iconBg="bg-blue-50" />
        <StatsCard title="Offer Accept Rate" value={`${metrics.offerAcceptRate}%`} icon={TrendingUp} iconColor="text-green-600" iconBg="bg-green-50" change="Hired / Offered" changeType="positive" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pipeline Overview */}
        <Card className="p-5 lg:col-span-2">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Pipeline Overview</h2>
          <div className="space-y-3">
            {STAGES.map(stage => {
              const count = metrics.stageBreakdown[stage] || 0;
              const total = applications.length || 1;
              const pct = Math.round((count / total) * 100);
              return (
                <div key={stage}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-700">{stage}</span>
                    <span className="text-sm font-semibold text-gray-900">{count}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        stage === 'Applied' ? 'bg-blue-500' :
                        stage === 'Interviewed' ? 'bg-purple-500' :
                        stage === 'Offered' ? 'bg-amber-500' :
                        stage === 'Hired' ? 'bg-green-500' : 'bg-red-400'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Source Breakdown */}
        <Card className="p-5">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Candidate Sources</h2>
          <div className="space-y-2">
            {Object.entries(metrics.sourceBreakdown).sort((a, b) => b[1] - a[1]).map(([source, count]) => (
              <div key={source} className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{source}</span>
                <span className="text-sm font-semibold text-gray-900 bg-gray-100 px-2 py-0.5 rounded-full">{count}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Open Jobs */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-gray-900">Open Positions</h2>
            <button onClick={() => navigate('/jobs')} className="text-xs text-brand-600 hover:underline font-medium">View all</button>
          </div>
          <div className="space-y-3">
            {recentJobs.map(job => (
              <div key={job.id} onClick={() => navigate(`/jobs/${job.id}`)} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                <div>
                  <p className="text-sm font-medium text-gray-900">{job.title}</p>
                  <p className="text-xs text-gray-500">{job.department} · {job.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">{formatCurrency(job.salaryMin, job.currency)} – {formatCurrency(job.salaryMax, job.currency)}</p>
                  <p className="text-xs text-gray-400">{job.candidateCount} candidates</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Activity */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-gray-900">Recent Activity</h2>
            <Activity size={16} className="text-gray-400" />
          </div>
          <div className="space-y-3">
            {activity.slice(0, 8).map(log => (
              <div key={log.id} className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-brand-100 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-xs font-semibold text-brand-700">{log.userName.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <div>
                  <p className="text-sm text-gray-700">{log.description}</p>
                  <p className="text-xs text-gray-400">{formatRelativeTime(log.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Upcoming Interviews */}
      <Card className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <Calendar size={18} className="text-brand-600" />
          <h2 className="text-base font-semibold text-gray-900">Upcoming Interviews</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {applications
            .filter(a => a.interviewScheduled && a.interviewScheduled.status === 'Scheduled')
            .slice(0, 6)
            .map(app => {
              const interview = app.interviewScheduled!;
              return (
                <div key={app.id} className="border border-gray-200 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-brand-600">{interview.format}</span>
                    <span className="text-xs text-gray-400">{interview.duration} min</span>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">{new Date(interview.scheduledAt).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}</p>
                  <p className="text-xs text-gray-500">{new Date(interview.scheduledAt).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</p>
                  <p className="text-xs text-gray-600 mt-1">{interview.location}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {interview.interviewers.map(name => (
                      <span key={name} className="text-xs bg-gray-100 px-2 py-0.5 rounded-full text-gray-600">{name}</span>
                    ))}
                  </div>
                </div>
              );
            })}
        </div>
        {applications.filter(a => a.interviewScheduled && a.interviewScheduled.status === 'Scheduled').length === 0 && (
          <p className="text-sm text-gray-400 text-center py-4">No upcoming interviews scheduled</p>
        )}
      </Card>
    </div>
  );
}
