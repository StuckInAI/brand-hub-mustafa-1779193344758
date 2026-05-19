import { Job, Candidate, Application, Recruiter, ActivityLog } from '@/types';

const KEYS = {
  jobs: 'ats_jobs',
  candidates: 'ats_candidates',
  applications: 'ats_applications',
  recruiters: 'ats_recruiters',
  activity: 'ats_activity',
  currentUser: 'ats_current_user',
};

function getItem<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function setItem<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

export const storage = {
  getJobs: (): Job[] => getItem<Job[]>(KEYS.jobs, []),
  setJobs: (jobs: Job[]) => setItem(KEYS.jobs, jobs),

  getCandidates: (): Candidate[] => getItem<Candidate[]>(KEYS.candidates, []),
  setCandidates: (candidates: Candidate[]) => setItem(KEYS.candidates, candidates),

  getApplications: (): Application[] => getItem<Application[]>(KEYS.applications, []),
  setApplications: (applications: Application[]) => setItem(KEYS.applications, applications),

  getRecruiters: (): Recruiter[] => getItem<Recruiter[]>(KEYS.recruiters, []),
  setRecruiters: (recruiters: Recruiter[]) => setItem(KEYS.recruiters, recruiters),

  getActivity: (): ActivityLog[] => getItem<ActivityLog[]>(KEYS.activity, []),
  setActivity: (activity: ActivityLog[]) => setItem(KEYS.activity, activity),

  getCurrentUser: (): Recruiter | null => getItem<Recruiter | null>(KEYS.currentUser, null),
  setCurrentUser: (user: Recruiter | null) => setItem(KEYS.currentUser, user),
};
