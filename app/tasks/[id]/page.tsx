'use client';

import { useState, use } from 'react';
import { mockTasks, mockProjects, mockChecklists, mockComments, mockProfiles } from '@/lib/mock-data';
import type { Status, Priority, Checklist, Comment } from '@/types';
import { PriorityBadge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { formatDate } from '@/lib/utils';
import {
  ArrowLeft, Calendar, CheckSquare, MessageSquare, Send,
  Check, Square, Edit2, Save,
} from 'lucide-react';
import Link from 'next/link';

const STATUS_OPTIONS: { value: Status; label: string }[] = [
  { value: 'TODO', label: 'Todo' },
  { value: 'IN_PROGRESS', label: '진행중' },
  { value: 'DONE', label: '완료' },
  { value: 'BLOCKED', label: '차단됨' },
];

const PRIORITY_OPTIONS: { value: Priority; label: string }[] = [
  { value: 'low', label: '낮음' },
  { value: 'medium', label: '보통' },
  { value: 'high', label: '높음' },
  { value: 'urgent', label: '긴급' },
];

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function TaskDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const task = mockTasks.find(t => t.id === id) ?? mockTasks[2];
  const project = mockProjects.find(p => p.id === task?.project_id);

  const [title, setTitle] = useState(task?.title ?? '');
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [description, setDescription] = useState(task?.description ?? '');
  const [status, setStatus] = useState<Status>(task?.status ?? 'TODO');
  const [priority, setPriority] = useState<Priority>(task?.priority ?? 'medium');
  const [assigneeId, setAssigneeId] = useState<string | null>(task?.assignee_id ?? null);
  const [dueDate, setDueDate] = useState(task?.due_date ?? '');

  const [checklist, setChecklist] = useState<Checklist[]>(
    mockChecklists.filter(c => c.task_id === task?.id)
  );
  const [newCheckItem, setNewCheckItem] = useState('');

  const [comments, setComments] = useState<Comment[]>(
    mockComments.filter(c => c.task_id === task?.id)
  );
  const [newComment, setNewComment] = useState('');

  const completedCount = checklist.filter(c => c.is_completed).length;
  const assignee = mockProfiles.find(p => p.id === assigneeId);

  function toggleCheck(checkId: string) {
    setChecklist(prev =>
      prev.map(c => c.id === checkId ? { ...c, is_completed: !c.is_completed } : c)
    );
  }

  function addCheckItem() {
    if (!newCheckItem.trim()) return;
    setChecklist(prev => [...prev, {
      id: `cl${Date.now()}`,
      task_id: task?.id ?? '',
      title: newCheckItem.trim(),
      is_completed: false,
      order: prev.length,
    }]);
    setNewCheckItem('');
  }

  function addComment() {
    if (!newComment.trim()) return;
    setComments(prev => [...prev, {
      id: `cm${Date.now()}`,
      task_id: task?.id ?? '',
      author_id: 'u1',
      content: newComment.trim(),
      created_at: new Date().toISOString(),
      author: mockProfiles[0],
    }]);
    setNewComment('');
  }

  return (
    <div className="min-h-full bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100 px-6 py-3">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/projects" className="hover:text-gray-700">프로젝트</Link>
          <span>/</span>
          <Link href={`/projects/${project?.id}/board`} className="hover:text-gray-700 truncate max-w-xs">
            {project?.name ?? '-'}
          </Link>
          <span>/</span>
          <span className="text-gray-900 font-medium truncate max-w-xs">{title}</span>
        </div>
      </div>

      <div className="flex max-w-screen-xl mx-auto">
        {/* Left — 70% */}
        <div className="flex-1 p-6 space-y-5 min-w-0">
          {/* Back + Title */}
          <div className="flex items-start gap-3">
            <Link href={`/projects/${project?.id}/board`} className="text-gray-400 hover:text-gray-600 mt-1">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            {isEditingTitle ? (
              <div className="flex-1 flex items-center gap-2">
                <input
                  autoFocus
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && setIsEditingTitle(false)}
                  className="flex-1 text-2xl font-bold text-gray-900 border-b-2 border-indigo-500 outline-none bg-transparent"
                />
                <button onClick={() => setIsEditingTitle(false)} className="text-indigo-600">
                  <Save className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex-1 flex items-start gap-2 group">
                <h1 className="text-2xl font-bold text-gray-900 leading-tight">{title}</h1>
                <button
                  onClick={() => setIsEditingTitle(true)}
                  className="text-gray-300 hover:text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity mt-1"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">설명</h3>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="태스크 설명을 입력하세요..."
              rows={5}
              className="w-full text-sm text-gray-700 resize-none outline-none placeholder-gray-400 leading-relaxed"
            />
          </div>

          {/* Checklist */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-gray-500" />
                <h3 className="text-sm font-semibold text-gray-700">체크리스트</h3>
              </div>
              <span className="text-xs text-gray-400">{completedCount}/{checklist.length}</span>
            </div>

            {checklist.length > 0 && (
              <div className="w-full h-1.5 bg-gray-100 rounded-full mb-4 overflow-hidden">
                <div
                  className="h-full bg-green-500 rounded-full transition-all"
                  style={{ width: `${checklist.length > 0 ? (completedCount / checklist.length) * 100 : 0}%` }}
                />
              </div>
            )}

            <div className="space-y-1.5 mb-3">
              {checklist.map(item => (
                <button
                  key={item.id}
                  onClick={() => toggleCheck(item.id)}
                  className="flex items-center gap-3 w-full text-left hover:bg-gray-50 rounded-lg px-2 py-1.5 transition-colors"
                >
                  {item.is_completed
                    ? <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    : <Square className="w-4 h-4 text-gray-300 flex-shrink-0" />
                  }
                  <span className={`text-sm ${item.is_completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                    {item.title}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={newCheckItem}
                onChange={e => setNewCheckItem(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addCheckItem()}
                placeholder="항목 추가..."
                className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                onClick={addCheckItem}
                className="bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
              >
                추가
              </button>
            </div>
          </div>

          {/* Comments */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="w-4 h-4 text-gray-500" />
              <h3 className="text-sm font-semibold text-gray-700">댓글 {comments.length}개</h3>
            </div>

            <div className="space-y-4 mb-4">
              {comments.map(comment => (
                <div key={comment.id} className="flex gap-3">
                  {comment.author && <Avatar name={comment.author.full_name} size="sm" />}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-gray-900">{comment.author?.full_name}</span>
                      <span className="text-xs text-gray-400">
                        {new Date(comment.created_at).toLocaleString('ko-KR', {
                          month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
                        })}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 bg-gray-50 rounded-xl px-4 py-2.5">
                      {comment.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <Avatar name="김민준" size="sm" />
              <div className="flex-1 flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2">
                <input
                  type="text"
                  value={newComment}
                  onChange={e => setNewComment(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && addComment()}
                  placeholder="댓글을 입력하세요..."
                  className="flex-1 text-sm outline-none"
                />
                <button onClick={addComment} className="text-indigo-500 hover:text-indigo-700 transition-colors">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right — 30% metadata */}
        <div className="w-72 flex-shrink-0 p-6">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-5 sticky top-6">
            {/* Status */}
            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">상태</label>
              <select
                value={status}
                onChange={e => setStatus(e.target.value as Status)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {STATUS_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>

            {/* Priority */}
            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">우선순위</label>
              <div className="flex items-center gap-2">
                <select
                  value={priority}
                  onChange={e => setPriority(e.target.value as Priority)}
                  className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {PRIORITY_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
                <PriorityBadge priority={priority} />
              </div>
            </div>

            {/* Assignee */}
            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">담당자</label>
              <select
                value={assigneeId ?? ''}
                onChange={e => setAssigneeId(e.target.value || null)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">미배정</option>
                {mockProfiles.map(p => <option key={p.id} value={p.id}>{p.full_name}</option>)}
              </select>
              {assignee && (
                <div className="flex items-center gap-2 mt-2">
                  <Avatar name={assignee.full_name} size="sm" />
                  <span className="text-sm text-gray-700">{assignee.full_name}</span>
                </div>
              )}
            </div>

            {/* Due date */}
            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">마감일</label>
              <div className="flex items-center gap-2">
                <input
                  type="date"
                  value={dueDate}
                  onChange={e => setDueDate(e.target.value)}
                  className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                {dueDate && (
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Calendar className="w-3.5 h-3.5" />
                    {formatDate(dueDate)}
                  </div>
                )}
              </div>
            </div>

            {/* Project */}
            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">프로젝트</label>
              <Link href={`/projects/${project?.id}/board`} className="text-sm text-indigo-600 hover:underline">
                {project?.name ?? '-'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
