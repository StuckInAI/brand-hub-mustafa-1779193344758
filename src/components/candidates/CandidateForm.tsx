import { useState } from 'react';
import { Candidate } from '@/types';
import Button from '@/components/ui/Button';

type CandidateFormProps = {
  initial?: Partial<Candidate>;
  onSubmit: (data: Omit<Candidate, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onCancel: () => void;
};

const sources = ['LinkedIn', 'Indeed', 'Glassdoor', 'Referral', 'Website', 'GitHub', 'Dribbble', 'Manual Entry', 'Other'];

export default function CandidateForm({ initial, onSubmit, onCancel }: CandidateFormProps) {
  const [form, setForm] = useState({
    firstName: initial?.firstName || '',
    lastName: initial?.lastName || '',
    email: initial?.email || '',
    phone: initial?.phone || '',
    location: initial?.location || '',
    currentTitle: initial?.currentTitle || '',
    currentCompany: initial?.currentCompany || '',
    linkedIn: initial?.linkedIn || '',
    portfolio: initial?.portfolio || '',
    source: initial?.source || 'LinkedIn',
    tags: initial?.tags?.join(', ') || '',
    resumeUrl: initial?.resumeUrl || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...form,
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
    });
  };

  const inputCls = 'w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500';

  const field = (label: string, el: React.ReactNode) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      {el}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        {field('First Name *', <input required className={inputCls} value={form.firstName} onChange={(e: any) => setForm(p => ({ ...p, firstName: e.target.value }))} />)}
        {field('Last Name *', <input required className={inputCls} value={form.lastName} onChange={(e: any) => setForm(p => ({ ...p, lastName: e.target.value }))} />)}
      </div>
      <div className="grid grid-cols-2 gap-4">
        {field('Email *', <input required type="email" className={inputCls} value={form.email} onChange={(e: any) => setForm(p => ({ ...p, email: e.target.value }))} />)}
        {field('Phone', <input className={inputCls} value={form.phone} onChange={(e: any) => setForm(p => ({ ...p, phone: e.target.value }))} />)}
      </div>
      <div className="grid grid-cols-2 gap-4">
        {field('Current Title', <input className={inputCls} value={form.currentTitle} onChange={(e: any) => setForm(p => ({ ...p, currentTitle: e.target.value }))} />)}
        {field('Current Company', <input className={inputCls} value={form.currentCompany} onChange={(e: any) => setForm(p => ({ ...p, currentCompany: e.target.value }))} />)}
      </div>
      <div className="grid grid-cols-2 gap-4">
        {field('Location', <input className={inputCls} value={form.location} onChange={(e: any) => setForm(p => ({ ...p, location: e.target.value }))} />)}
        {field('Source', (
          <select className={inputCls} value={form.source} onChange={(e: any) => setForm(p => ({ ...p, source: e.target.value }))}>
            {sources.map(s => <option key={s}>{s}</option>)}
          </select>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4">
        {field('LinkedIn URL', <input className={inputCls} value={form.linkedIn} onChange={(e: any) => setForm(p => ({ ...p, linkedIn: e.target.value }))} />)}
        {field('Portfolio URL', <input className={inputCls} value={form.portfolio} onChange={(e: any) => setForm(p => ({ ...p, portfolio: e.target.value }))} />)}
      </div>
      {field('Tags (comma separated)', <input className={inputCls} value={form.tags} onChange={(e: any) => setForm(p => ({ ...p, tags: e.target.value }))} placeholder="React, TypeScript, Node.js" />)}
      <div className="flex justify-end gap-3 pt-2">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Save Candidate</Button>
      </div>
    </form>
  );
}
