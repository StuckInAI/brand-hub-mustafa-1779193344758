import { useState, useCallback } from 'react';
import { Job, Candidate, Application, Recruiter, ActivityLog, Stage, Note, NoteType } from '@/types';
import { storage } from '@/lib/storage';
import { generateId } from '@/lib/utils';

export function useATS() {
  const [jobs, setJobsState] = useState<Job[]>(() => storage.getJobs());
  const [candidates, setCandidatesState] = useState<Candidate[]>(() => storage.getCandidates());
  const [applications, setApplicationsState] = useState<Application[]>(() => storage.getApplications());
  const [recruiters] = useState<Recruiter[]>(() => storage.getRecruiters());
  const [activity, setActivityState] = useState<ActivityLog[]>(() => storage.getActivity());
  const [currentUser] = useState<Recruiter | null>(() => storage.getCurrentUser());

  const logActivity = useCallback((log: Omit<ActivityLog, 'id' | 'createdAt'>) => {
    setActivityState(prev => {
      const next = [{ ...log, id: generateId(), createdAt: new Date().toISOString() }, ...prev];
      storage.setActivity(next);
      return next;
    });
  }, []);

  // --- Jobs ---
  const createJob = useCallback((job: Omit<Job, 'id' | 'createdAt' | 'updatedAt' | 'candidateCount'>) => {
    const newJob: Job = { ...job, id: generateId(), candidateCount: 0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    setJobsState(prev => { const next = [...prev, newJob]; storage.setJobs(next); return next; });
    logActivity({ entityType: 'job', entityId: newJob.id, action: 'job_created', description: `New job posted: ${newJob.title}`, userId: currentUser?.id || '', userName: currentUser?.name || '' });
    return newJob;
  }, [currentUser, logActivity]);

  const updateJob = useCallback((id: string, updates: Partial<Job>) => {
    setJobsState(prev => {
      const next = prev.map(j => j.id === id ? { ...j, ...updates, updatedAt: new Date().toISOString() } : j);
      storage.setJobs(next);
      return next;
    });
  }, []);

  const deleteJob = useCallback((id: string) => {
    setJobsState(prev => { const next = prev.filter(j => j.id !== id); storage.setJobs(next); return next; });
  }, []);

  // --- Candidates ---
  const createCandidate = useCallback((candidate: Omit<Candidate, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newCandidate: Candidate = { ...candidate, id: generateId(), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    setCandidatesState(prev => { const next = [...prev, newCandidate]; storage.setCandidates(next); return next; });
    logActivity({ entityType: 'candidate', entityId: newCandidate.id, action: 'candidate_added', description: `${newCandidate.firstName} ${newCandidate.lastName} added`, userId: currentUser?.id || '', userName: currentUser?.name || '' });
    return newCandidate;
  }, [currentUser, logActivity]);

  const updateCandidate = useCallback((id: string, updates: Partial<Candidate>) => {
    setCandidatesState(prev => {
      const next = prev.map(c => c.id === id ? { ...c, ...updates, updatedAt: new Date().toISOString() } : c);
      storage.setCandidates(next);
      return next;
    });
  }, []);

  const deleteCandidate = useCallback((id: string) => {
    setCandidatesState(prev => { const next = prev.filter(c => c.id !== id); storage.setCandidates(next); return next; });
  }, []);

  // --- Applications ---
  const createApplication = useCallback((app: Omit<Application, 'id' | 'appliedAt' | 'updatedAt' | 'notes' | 'interviewScheduled' | 'offerDetails' | 'rejectionReason'>) => {
    const newApp: Application = { ...app, id: generateId(), appliedAt: new Date().toISOString(), updatedAt: new Date().toISOString(), notes: [], interviewScheduled: null, offerDetails: null, rejectionReason: null };
    setApplicationsState(prev => { const next = [...prev, newApp]; storage.setApplications(next); return next; });
    logActivity({ entityType: 'application', entityId: newApp.id, action: 'applied', description: `New application created`, userId: currentUser?.id || '', userName: currentUser?.name || '' });
    return newApp;
  }, [currentUser, logActivity]);

  const updateApplicationStage = useCallback((id: string, stage: Stage) => {
    setApplicationsState(prev => {
      const next = prev.map(a => a.id === id ? { ...a, stage, updatedAt: new Date().toISOString() } : a);
      storage.setApplications(next);
      return next;
    });
    const app = applications.find(a => a.id === id);
    if (app) {
      const candidate = candidates.find(c => c.id === app.candidateId);
      const job = jobs.find(j => j.id === app.jobId);
      logActivity({ entityType: 'application', entityId: id, action: 'stage_change', description: `${candidate?.firstName} ${candidate?.lastName} moved to ${stage} for ${job?.title}`, userId: currentUser?.id || '', userName: currentUser?.name || '' });
    }
  }, [applications, candidates, jobs, currentUser, logActivity]);

  const addNote = useCallback((applicationId: string, content: string, type: NoteType) => {
    const note: Note = { id: generateId(), authorId: currentUser?.id || '', authorName: currentUser?.name || '', content, type, createdAt: new Date().toISOString() };
    setApplicationsState(prev => {
      const next = prev.map(a => a.id === applicationId ? { ...a, notes: [...a.notes, note], updatedAt: new Date().toISOString() } : a);
      storage.setApplications(next);
      return next;
    });
  }, [currentUser]);

  const updateApplication = useCallback((id: string, updates: Partial<Application>) => {
    setApplicationsState(prev => {
      const next = prev.map(a => a.id === id ? { ...a, ...updates, updatedAt: new Date().toISOString() } : a);
      storage.setApplications(next);
      return next;
    });
  }, []);

  const deleteApplication = useCallback((id: string) => {
    setApplicationsState(prev => { const next = prev.filter(a => a.id !== id); storage.setApplications(next); return next; });
  }, []);

  return {
    jobs, candidates, applications, recruiters, activity, currentUser,
    createJob, updateJob, deleteJob,
    createCandidate, updateCandidate, deleteCandidate,
    createApplication, updateApplicationStage, addNote, updateApplication, deleteApplication,
    logActivity,
  };
}
