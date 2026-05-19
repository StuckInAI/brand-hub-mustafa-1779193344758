export type Stage = 'Applied' | 'Interviewed' | 'Offered' | 'Hired' | 'Rejected';

export type JobStatus = 'Open' | 'Closed' | 'Draft' | 'Paused';

export type Priority = 'Low' | 'Medium' | 'High' | 'Urgent';

export type EmploymentType = 'Full-time' | 'Part-time' | 'Contract' | 'Freelance' | 'Internship';

export type NoteType = 'General' | 'Interview' | 'Offer' | 'Internal';

export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  employmentType: EmploymentType;
  status: JobStatus;
  priority: Priority;
  salaryMin: number;
  salaryMax: number;
  currency: string;
  description: string;
  requirements: string[];
  openDate: string;
  closeDate: string | null;
  hiringManagerId: string;
  candidateCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Candidate {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
  currentTitle: string;
  currentCompany: string;
  linkedIn: string;
  portfolio: string;
  source: string;
  tags: string[];
  resumeUrl: string;
  createdAt: string;
  updatedAt: string;
}

export interface Application {
  id: string;
  candidateId: string;
  jobId: string;
  stage: Stage;
  appliedAt: string;
  updatedAt: string;
  rating: number;
  notes: Note[];
  interviewScheduled: Interview | null;
  offerDetails: Offer | null;
  rejectionReason: string | null;
}

export interface Note {
  id: string;
  authorId: string;
  authorName: string;
  content: string;
  type: NoteType;
  createdAt: string;
}

export interface Interview {
  id: string;
  applicationId: string;
  scheduledAt: string;
  duration: number;
  format: 'Phone' | 'Video' | 'In-person';
  interviewers: string[];
  location: string;
  notes: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled' | 'No-show';
}

export interface Offer {
  id: string;
  applicationId: string;
  salary: number;
  currency: string;
  startDate: string;
  expiryDate: string;
  status: 'Pending' | 'Accepted' | 'Declined' | 'Withdrawn';
  notes: string;
}

export interface Recruiter {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Recruiter' | 'Viewer';
  department: string;
  avatar: string;
}

export interface ActivityLog {
  id: string;
  entityType: 'job' | 'candidate' | 'application';
  entityId: string;
  action: string;
  description: string;
  userId: string;
  userName: string;
  createdAt: string;
}

export interface DashboardMetrics {
  totalJobs: number;
  openJobs: number;
  totalCandidates: number;
  totalApplications: number;
  stageBreakdown: Record<Stage, number>;
  sourceBreakdown: Record<string, number>;
  recentActivity: ActivityLog[];
  timeToHire: number;
  offerAcceptRate: number;
}
