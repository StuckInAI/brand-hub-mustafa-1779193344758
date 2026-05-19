import { Job, Candidate, Application, Recruiter, ActivityLog, Stage } from '@/types';
import { storage } from './storage';

export function seedData(): void {
  const existing = storage.getJobs();
  if (existing.length > 0) return;

  const recruiters: Recruiter[] = [
    { id: 'r1', name: 'Alex Morgan', email: 'alex@talentflow.com', role: 'Admin', department: 'HR', avatar: 'AM' },
    { id: 'r2', name: 'Jordan Lee', email: 'jordan@talentflow.com', role: 'Recruiter', department: 'HR', avatar: 'JL' },
    { id: 'r3', name: 'Sam Chen', email: 'sam@talentflow.com', role: 'Recruiter', department: 'Engineering', avatar: 'SC' },
    { id: 'r4', name: 'Taylor Kim', email: 'taylor@talentflow.com', role: 'Viewer', department: 'Finance', avatar: 'TK' },
  ];

  const jobs: Job[] = [
    {
      id: 'j1', title: 'Senior Frontend Engineer', department: 'Engineering', location: 'London, UK',
      employmentType: 'Full-time', status: 'Open', priority: 'High',
      salaryMin: 80000, salaryMax: 110000, currency: 'GBP',
      description: 'We are looking for a Senior Frontend Engineer to join our growing team.',
      requirements: ['5+ years React', 'TypeScript', 'CSS/Tailwind'],
      openDate: '2024-01-10', closeDate: null, hiringManagerId: 'r1',
      candidateCount: 24, createdAt: '2024-01-10T09:00:00Z', updatedAt: '2024-02-01T10:00:00Z',
    },
    {
      id: 'j2', title: 'Product Manager', department: 'Product', location: 'Remote',
      employmentType: 'Full-time', status: 'Open', priority: 'Urgent',
      salaryMin: 90000, salaryMax: 120000, currency: 'GBP',
      description: 'Lead product strategy and roadmap for our core platform.',
      requirements: ['3+ years PM', 'Agile', 'Data-driven'],
      openDate: '2024-01-15', closeDate: null, hiringManagerId: 'r2',
      candidateCount: 18, createdAt: '2024-01-15T09:00:00Z', updatedAt: '2024-02-05T10:00:00Z',
    },
    {
      id: 'j3', title: 'Data Analyst', department: 'Analytics', location: 'Manchester, UK',
      employmentType: 'Full-time', status: 'Open', priority: 'Medium',
      salaryMin: 45000, salaryMax: 60000, currency: 'GBP',
      description: 'Analyse business data to provide actionable insights.',
      requirements: ['SQL', 'Python', 'Tableau or Power BI'],
      openDate: '2024-01-20', closeDate: null, hiringManagerId: 'r3',
      candidateCount: 31, createdAt: '2024-01-20T09:00:00Z', updatedAt: '2024-02-08T10:00:00Z',
    },
    {
      id: 'j4', title: 'UX Designer', department: 'Design', location: 'London, UK',
      employmentType: 'Full-time', status: 'Open', priority: 'Medium',
      salaryMin: 55000, salaryMax: 75000, currency: 'GBP',
      description: 'Design intuitive user experiences for our product suite.',
      requirements: ['Figma', 'User research', '3+ years UX'],
      openDate: '2024-02-01', closeDate: null, hiringManagerId: 'r1',
      candidateCount: 15, createdAt: '2024-02-01T09:00:00Z', updatedAt: '2024-02-10T10:00:00Z',
    },
    {
      id: 'j5', title: 'DevOps Engineer', department: 'Engineering', location: 'Remote',
      employmentType: 'Full-time', status: 'Paused', priority: 'Low',
      salaryMin: 70000, salaryMax: 95000, currency: 'GBP',
      description: 'Manage and improve our cloud infrastructure and CI/CD pipelines.',
      requirements: ['AWS', 'Kubernetes', 'Terraform'],
      openDate: '2023-12-01', closeDate: null, hiringManagerId: 'r2',
      candidateCount: 9, createdAt: '2023-12-01T09:00:00Z', updatedAt: '2024-01-15T10:00:00Z',
    },
    {
      id: 'j6', title: 'Sales Executive', department: 'Sales', location: 'London, UK',
      employmentType: 'Full-time', status: 'Closed', priority: 'High',
      salaryMin: 40000, salaryMax: 65000, currency: 'GBP',
      description: 'Drive new business and grow existing accounts.',
      requirements: ['B2B sales', 'CRM', '2+ years'],
      openDate: '2023-11-01', closeDate: '2024-01-31', hiringManagerId: 'r3',
      candidateCount: 42, createdAt: '2023-11-01T09:00:00Z', updatedAt: '2024-01-31T10:00:00Z',
    },
  ];

  const candidates: Candidate[] = [
    {
      id: 'c1', firstName: 'Emma', lastName: 'Thompson', email: 'emma.thompson@email.com',
      phone: '+44 7700 900001', location: 'London, UK', currentTitle: 'Frontend Developer',
      currentCompany: 'TechCorp', linkedIn: 'linkedin.com/in/emmathompson',
      portfolio: 'emmathompson.dev', source: 'LinkedIn', tags: ['React', 'TypeScript'],
      resumeUrl: '', createdAt: '2024-01-12T10:00:00Z', updatedAt: '2024-01-12T10:00:00Z',
    },
    {
      id: 'c2', firstName: 'James', lastName: 'Wilson', email: 'james.wilson@email.com',
      phone: '+44 7700 900002', location: 'Manchester, UK', currentTitle: 'Senior Developer',
      currentCompany: 'WebSolutions', linkedIn: 'linkedin.com/in/jameswilson',
      portfolio: '', source: 'Referral', tags: ['React', 'Node.js'],
      resumeUrl: '', createdAt: '2024-01-14T10:00:00Z', updatedAt: '2024-01-14T10:00:00Z',
    },
    {
      id: 'c3', firstName: 'Sophie', lastName: 'Clarke', email: 'sophie.clarke@email.com',
      phone: '+44 7700 900003', location: 'Remote', currentTitle: 'Product Manager',
      currentCompany: 'StartupXYZ', linkedIn: 'linkedin.com/in/sophieclarke',
      portfolio: '', source: 'Indeed', tags: ['Agile', 'SaaS'],
      resumeUrl: '', createdAt: '2024-01-16T10:00:00Z', updatedAt: '2024-01-16T10:00:00Z',
    },
    {
      id: 'c4', firstName: 'Oliver', lastName: 'Brown', email: 'oliver.brown@email.com',
      phone: '+44 7700 900004', location: 'Leeds, UK', currentTitle: 'Data Analyst',
      currentCompany: 'Analytics Co', linkedIn: 'linkedin.com/in/oliverbrown',
      portfolio: '', source: 'Website', tags: ['SQL', 'Python', 'Tableau'],
      resumeUrl: '', createdAt: '2024-01-21T10:00:00Z', updatedAt: '2024-01-21T10:00:00Z',
    },
    {
      id: 'c5', firstName: 'Chloe', lastName: 'Davis', email: 'chloe.davis@email.com',
      phone: '+44 7700 900005', location: 'London, UK', currentTitle: 'UI/UX Designer',
      currentCompany: 'DesignStudio', linkedIn: 'linkedin.com/in/chloedavis',
      portfolio: 'chloedavis.design', source: 'Dribbble', tags: ['Figma', 'UX Research'],
      resumeUrl: '', createdAt: '2024-02-02T10:00:00Z', updatedAt: '2024-02-02T10:00:00Z',
    },
    {
      id: 'c6', firstName: 'Liam', lastName: 'Johnson', email: 'liam.johnson@email.com',
      phone: '+44 7700 900006', location: 'Birmingham, UK', currentTitle: 'DevOps Engineer',
      currentCompany: 'CloudTech', linkedIn: 'linkedin.com/in/liamjohnson',
      portfolio: '', source: 'GitHub', tags: ['AWS', 'Docker', 'Kubernetes'],
      resumeUrl: '', createdAt: '2023-12-05T10:00:00Z', updatedAt: '2023-12-05T10:00:00Z',
    },
    {
      id: 'c7', firstName: 'Mia', lastName: 'Anderson', email: 'mia.anderson@email.com',
      phone: '+44 7700 900007', location: 'London, UK', currentTitle: 'Sales Manager',
      currentCompany: 'SalesForce UK', linkedIn: 'linkedin.com/in/miaanderson',
      portfolio: '', source: 'LinkedIn', tags: ['B2B', 'CRM', 'SaaS'],
      resumeUrl: '', createdAt: '2023-11-10T10:00:00Z', updatedAt: '2023-11-10T10:00:00Z',
    },
    {
      id: 'c8', firstName: 'Noah', lastName: 'Taylor', email: 'noah.taylor@email.com',
      phone: '+44 7700 900008', location: 'Remote', currentTitle: 'Full Stack Developer',
      currentCompany: 'Freelance', linkedIn: 'linkedin.com/in/noahtaylor',
      portfolio: 'noahtaylor.io', source: 'Referral', tags: ['React', 'TypeScript', 'Node.js'],
      resumeUrl: '', createdAt: '2024-01-18T10:00:00Z', updatedAt: '2024-01-18T10:00:00Z',
    },
  ];

  const stages: Stage[] = ['Applied', 'Interviewed', 'Offered', 'Hired', 'Rejected'];

  const applications: Application[] = [
    {
      id: 'a1', candidateId: 'c1', jobId: 'j1', stage: 'Interviewed',
      appliedAt: '2024-01-13T10:00:00Z', updatedAt: '2024-01-20T10:00:00Z',
      rating: 4, notes: [
        { id: 'n1', authorId: 'r1', authorName: 'Alex Morgan', content: 'Strong React skills, great communication.', type: 'Interview', createdAt: '2024-01-20T10:00:00Z' }
      ],
      interviewScheduled: {
        id: 'i1', applicationId: 'a1', scheduledAt: '2024-02-15T14:00:00Z',
        duration: 60, format: 'Video', interviewers: ['Alex Morgan', 'Jordan Lee'],
        location: 'Google Meet', notes: 'Technical round', status: 'Scheduled',
      },
      offerDetails: null, rejectionReason: null,
    },
    {
      id: 'a2', candidateId: 'c2', jobId: 'j1', stage: 'Applied',
      appliedAt: '2024-01-15T10:00:00Z', updatedAt: '2024-01-15T10:00:00Z',
      rating: 3, notes: [],
      interviewScheduled: null, offerDetails: null, rejectionReason: null,
    },
    {
      id: 'a3', candidateId: 'c3', jobId: 'j2', stage: 'Offered',
      appliedAt: '2024-01-17T10:00:00Z', updatedAt: '2024-02-01T10:00:00Z',
      rating: 5, notes: [
        { id: 'n2', authorId: 'r2', authorName: 'Jordan Lee', content: 'Excellent candidate, highly recommended.', type: 'Interview', createdAt: '2024-01-25T10:00:00Z' }
      ],
      interviewScheduled: null,
      offerDetails: {
        id: 'o1', applicationId: 'a3', salary: 110000, currency: 'GBP',
        startDate: '2024-03-01', expiryDate: '2024-02-20',
        status: 'Pending', notes: 'Awaiting response',
      },
      rejectionReason: null,
    },
    {
      id: 'a4', candidateId: 'c4', jobId: 'j3', stage: 'Applied',
      appliedAt: '2024-01-22T10:00:00Z', updatedAt: '2024-01-22T10:00:00Z',
      rating: 3, notes: [], interviewScheduled: null, offerDetails: null, rejectionReason: null,
    },
    {
      id: 'a5', candidateId: 'c5', jobId: 'j4', stage: 'Interviewed',
      appliedAt: '2024-02-03T10:00:00Z', updatedAt: '2024-02-10T10:00:00Z',
      rating: 4, notes: [
        { id: 'n3', authorId: 'r1', authorName: 'Alex Morgan', content: 'Great portfolio, strong Figma skills.', type: 'General', createdAt: '2024-02-10T10:00:00Z' }
      ],
      interviewScheduled: {
        id: 'i2', applicationId: 'a5', scheduledAt: '2024-02-20T11:00:00Z',
        duration: 45, format: 'Video', interviewers: ['Alex Morgan'],
        location: 'Zoom', notes: 'Design challenge review', status: 'Scheduled',
      },
      offerDetails: null, rejectionReason: null,
    },
    {
      id: 'a6', candidateId: 'c6', jobId: 'j5', stage: 'Rejected',
      appliedAt: '2023-12-06T10:00:00Z', updatedAt: '2024-01-05T10:00:00Z',
      rating: 2, notes: [],
      interviewScheduled: null, offerDetails: null,
      rejectionReason: 'Skills not aligned with current requirements.',
    },
    {
      id: 'a7', candidateId: 'c7', jobId: 'j6', stage: 'Hired',
      appliedAt: '2023-11-12T10:00:00Z', updatedAt: '2024-01-25T10:00:00Z',
      rating: 5, notes: [
        { id: 'n4', authorId: 'r3', authorName: 'Sam Chen', content: 'Outstanding candidate. Hired.', type: 'General', createdAt: '2024-01-25T10:00:00Z' }
      ],
      interviewScheduled: null,
      offerDetails: {
        id: 'o2', applicationId: 'a7', salary: 60000, currency: 'GBP',
        startDate: '2024-02-12', expiryDate: '2024-02-05',
        status: 'Accepted', notes: 'Accepted and confirmed.',
      },
      rejectionReason: null,
    },
    {
      id: 'a8', candidateId: 'c8', jobId: 'j1', stage: 'Applied',
      appliedAt: '2024-01-19T10:00:00Z', updatedAt: '2024-01-19T10:00:00Z',
      rating: 4, notes: [], interviewScheduled: null, offerDetails: null, rejectionReason: null,
    },
  ];

  const activity: ActivityLog[] = [
    { id: 'act1', entityType: 'application', entityId: 'a3', action: 'stage_change', description: 'Sophie Clarke moved to Offered for Product Manager', userId: 'r2', userName: 'Jordan Lee', createdAt: '2024-02-01T10:00:00Z' },
    { id: 'act2', entityType: 'application', entityId: 'a1', action: 'interview_scheduled', description: 'Interview scheduled for Emma Thompson – Senior Frontend Engineer', userId: 'r1', userName: 'Alex Morgan', createdAt: '2024-01-20T10:00:00Z' },
    { id: 'act3', entityType: 'job', entityId: 'j4', action: 'job_created', description: 'New job posted: UX Designer', userId: 'r1', userName: 'Alex Morgan', createdAt: '2024-02-01T09:00:00Z' },
    { id: 'act4', entityType: 'candidate', entityId: 'c8', action: 'candidate_added', description: 'Noah Taylor added manually by Jordan Lee', userId: 'r2', userName: 'Jordan Lee', createdAt: '2024-01-18T10:00:00Z' },
    { id: 'act5', entityType: 'application', entityId: 'a7', action: 'hired', description: 'Mia Anderson hired for Sales Executive', userId: 'r3', userName: 'Sam Chen', createdAt: '2024-01-25T10:00:00Z' },
  ];

  storage.setRecruiters(recruiters);
  storage.setJobs(jobs);
  storage.setCandidates(candidates);
  storage.setApplications(applications);
  storage.setActivity(activity);
  storage.setCurrentUser(recruiters[0]);

  const _stages = stages; // suppress unused warning
  void _stages;
}
