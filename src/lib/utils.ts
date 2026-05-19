import { clsx, type ClassValue } from 'clsx';
import { Stage, JobStatus, Priority } from '@/types';

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

export function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount);
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function formatRelativeTime(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
  return `${Math.floor(diffDays / 365)} years ago`;
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
}

export function getStageColor(stage: Stage): string {
  switch (stage) {
    case 'Applied': return 'bg-blue-100 text-blue-700';
    case 'Interviewed': return 'bg-purple-100 text-purple-700';
    case 'Offered': return 'bg-amber-100 text-amber-700';
    case 'Hired': return 'bg-green-100 text-green-700';
    case 'Rejected': return 'bg-red-100 text-red-700';
    default: return 'bg-gray-100 text-gray-700';
  }
}

export function getJobStatusColor(status: JobStatus): string {
  switch (status) {
    case 'Open': return 'bg-green-100 text-green-700';
    case 'Closed': return 'bg-red-100 text-red-700';
    case 'Draft': return 'bg-gray-100 text-gray-700';
    case 'Paused': return 'bg-amber-100 text-amber-700';
    default: return 'bg-gray-100 text-gray-700';
  }
}

export function getPriorityColor(priority: Priority): string {
  switch (priority) {
    case 'Low': return 'bg-gray-100 text-gray-600';
    case 'Medium': return 'bg-blue-100 text-blue-600';
    case 'High': return 'bg-amber-100 text-amber-700';
    case 'Urgent': return 'bg-red-100 text-red-700';
    default: return 'bg-gray-100 text-gray-600';
  }
}

export function getInitials(name: string): string {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}
