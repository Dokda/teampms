import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { Status, Priority } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getPriorityColor(priority: Priority): string {
  const map: Record<Priority, string> = {
    low: 'bg-gray-100 text-gray-600',
    medium: 'bg-blue-100 text-blue-700',
    high: 'bg-amber-100 text-amber-700',
    urgent: 'bg-red-100 text-red-700',
  };
  return map[priority];
}

export function getPriorityLabel(priority: Priority): string {
  const map: Record<Priority, string> = {
    low: '낮음',
    medium: '보통',
    high: '높음',
    urgent: '긴급',
  };
  return map[priority];
}

export function getStatusColor(status: Status): string {
  const map: Record<Status, string> = {
    TODO: 'bg-gray-100 text-gray-600',
    IN_PROGRESS: 'bg-indigo-100 text-indigo-700',
    DONE: 'bg-green-100 text-green-700',
    BLOCKED: 'bg-red-100 text-red-700',
  };
  return map[status];
}

export function getStatusLabel(status: Status): string {
  const map: Record<Status, string> = {
    TODO: 'Todo',
    IN_PROGRESS: '진행중',
    DONE: '완료',
    BLOCKED: '차단됨',
  };
  return map[status];
}

export function formatDate(dateStr?: string): string {
  if (!dateStr) return '-';
  return new Date(dateStr).toLocaleDateString('ko-KR', {
    month: 'short',
    day: 'numeric',
  });
}

export function isOverdue(dateStr?: string): boolean {
  if (!dateStr) return false;
  return new Date(dateStr) < new Date(new Date().toDateString());
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function calcProgress(done: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((done / total) * 100);
}
