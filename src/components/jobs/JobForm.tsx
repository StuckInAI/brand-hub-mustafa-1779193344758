import { useState } from 'react';
import { Job, EmploymentType, JobStatus, Priority } from '@/types';
import Button from '@/components/ui/Button';

type JobFormProps = {
  initial?: Partial<Job>;
  onSubmit: (data: Omit<Job, 'id' | 'createdAt' | 'updatedAt' | 'candidateCount'>) => void;
  onCancel: () => void;
};

const departments = ['Engineering', 'Product', 'Design', 'Analytics', 'Sales', 'Marketing', 'HR', 'Finance', 'Operations'];
const employmentTypes: EmploymentType[] = ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship'];
const statuses: JobStatus[] = ['Open', 'Draft', 'Paused', 'Closed'];
const priorities: Priority[] = ['Low', 'Medium', 'High', 'Urgent'];

export default function JobForm({ initial, onSubmit, onCancel }: JobFormProps) {
  const [form, setForm] = useState({
    title: initial?.title || '',
    department: initial?.department || 'Engineering',
    location: initial?.location || '',
    employmentType: initial?.employmentType || 'Full-time' as EmploymentType,
    status: initial?.status || 'Open' as JobStatus,
    priority: initial?.priority || 'Medium' as Priority,
    salaryMin: initial?.salaryMin || 0,
    salaryMax: initial?.salaryMax || 0,
    currency: initial?.currency || 'GBP',
    description: initial?.description || '',
    requirements: initial?.requirements?.join('\n') || '',
    openDate: initial?.openDate || new Date().toISOString().split('T')[0],
    closeDate: initial?.closeDate || '',
    hiringManagerId: initial?.hiringManagerId || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...form,
      requirements: form.requirements.split('\n').filter(r => r.trim()),
      closeDate: form.closeDate || null,
    });
  };

  const field = (label: string, el: React.ReactNode) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      {el}
    </div>
  );

  const inputCls = 'w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500';

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        {field('Job Title *', <input required className={inputCls} value={form.title} onChange={(e: any) => setForm(p => ({ ...p, title: e.target.value }))} placeholder="e.g. Senior Frontend Engineer" />)}
        {field('Department', (
          <select className={inputCls} value={form.department} onChange={(e: any) => setForm(p => ({ ...p, department: e.target.value }))}>
            {departments.map(d => <option key={d}>{d}</option>)}
          </select>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4">
        {field('Location', <input className={inputCls} value={form.location} onChange={(e: any) => setForm(p => ({ ...p, location: e.target.value }))} placeholder="e.g. London, UK" />)}
        {field('Employment Type', (
          <select className={inputCls} value={form.employmentType} onChange={(e: any) => setForm(p => ({ ...p, employmentType: e.target.value as EmploymentType }))}>
            {employmentTypes.map(t => <option key={t}>{t}</option>)}
          </select>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-4">
        {field('Status', (
          <select className={inputCls} value={form.status} onChange={(e: any) => setForm(p => ({ ...p, status: e.target.value as JobStatus }))}>
            {statuses.map(s => <option key={s}>{s}</option>)}
          </select>
        ))}
        {field('Priority', (
          <select className={inputCls} value={form.priority} onChange={(e: any) => setForm(p => ({ ...p, priority: e.target.value as Priority }))}>
            {priorities.map(p => <option key={p}>{p}</option>)}
          </select>
        ))}
        {field('Currency', <input className={inputCls} value={form.currency} onChange={(e: any) => setForm(p => ({ ...p, currency: e.target.value }))} />)}
      </div>
      <div className="grid grid-cols-2 gap-4">
        {field('Salary Min', <input type="number" className={inputCls} value={form.salaryMin} onChange={(e: any) => setForm(p => ({ ...p, salaryMin: Number(e.target.value) }))} />)}
        {field('Salary Max', <input type="number" className={inputCls} value={form.salaryMax} onChange={(e: any) => setForm(p => ({ ...p, salaryMax: Number(e.target.value) }))} />)}
      </div>
      <div className="grid grid-cols-2 gap-4">
        {field('Open Date', <input type="date" className={inputCls} value={form.openDate} onChange={(e: any) => setForm(p => ({ ...p, openDate: e.target.value }))} />)}
        {field('Close Date', <input type="date" className={inputCls} value={form.closeDate} onChange={(e: any) => setForm(p => ({ ...p, closeDate: e.target.value }))} />)}
      </div>
      {field('Job Description', <textarea rows={4} className={inputCls} value={form.description} onChange={(e: any) => setForm(p => ({ ...p, description: e.target.value }))} placeholder="Describe the role..." />)}
      {field('Requirements (one per line)', <textarea rows={4} className={inputCls} value={form.requirements} onChange={(e: any) => setForm(p => ({ ...p, requirements: e.target.value }))} placeholder="React 5+ years\nTypeScript\nCSS" />)}
      <div className="flex justify-end gap-3 pt-2">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Save Job</Button>
      </div>
    </form>
  );
}
