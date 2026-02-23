'use client';

import { useState } from 'react';
import { mockProjects } from '@/lib/mock-data';
import type { Project } from '@/types';
import { calcProgress, formatDate } from '@/lib/utils';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { AvatarGroup } from '@/components/ui/Avatar';
import { Plus, Calendar, CheckSquare } from 'lucide-react';
import Link from 'next/link';

function ProjectCard({ project }: { project: Project }) {
  const progress = calcProgress(project.done_count ?? 0, project.task_count ?? 1);
  const memberNames = project.members?.map(m => m.full_name) ?? [];

  return (
    <Link href={`/projects/${project.id}/board`}>
      <Card className="p-5 hover:shadow-md transition-shadow cursor-pointer group">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-base font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
            {project.name}
          </h3>
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
            project.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
          }`}>
            {project.status === 'active' ? '진행중' : '완료'}
          </span>
        </div>

        {project.description && (
          <p className="text-sm text-gray-500 mb-4 line-clamp-2">{project.description}</p>
        )}

        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-gray-500">진행률</span>
              <span className="text-xs font-medium text-gray-700">{progress}%</span>
            </div>
            <ProgressBar
              value={progress}
              colorClass={progress >= 70 ? 'bg-green-500' : progress >= 40 ? 'bg-indigo-500' : 'bg-amber-500'}
            />
          </div>

          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <CheckSquare className="w-3.5 h-3.5" />
              <span>{project.done_count ?? 0}/{project.task_count ?? 0} 태스크</span>
            </div>
            {project.due_date && (
              <div className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>{formatDate(project.due_date)}</span>
              </div>
            )}
          </div>

          {memberNames.length > 0 && (
            <div className="pt-1">
              <AvatarGroup names={memberNames} max={4} />
            </div>
          )}
        </div>
      </Card>
    </Link>
  );
}

function NewProjectModal({
  onClose, onAdd,
}: {
  onClose: () => void;
  onAdd: (p: Project) => void;
}) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    const newProject: Project = {
      id: `p${Date.now()}`,
      team_id: 't1',
      name: name.trim(),
      description: description.trim() || undefined,
      status: 'active',
      due_date: dueDate || undefined,
      created_by: 'u1',
      created_at: new Date().toISOString(),
      task_count: 0,
      done_count: 0,
      members: [],
    };
    onAdd(newProject);
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-5">새 프로젝트</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              프로젝트 이름 *
            </label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="프로젝트 이름을 입력하세요"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">설명</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="프로젝트 설명 (선택)"
              rows={3}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">마감일</label>
            <input
              type="date"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-gray-200 text-gray-700 rounded-lg py-2 text-sm font-medium hover:bg-gray-50"
            >
              취소
            </button>
            <button
              type="submit"
              className="flex-1 bg-indigo-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-indigo-700"
            >
              생성
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="p-6 space-y-6 max-w-screen-xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">프로젝트</h1>
          <p className="text-sm text-gray-500 mt-1">총 {projects.length}개 프로젝트</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          새 프로젝트
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {projects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {showModal && (
        <NewProjectModal
          onClose={() => setShowModal(false)}
          onAdd={p => setProjects(prev => [p, ...prev])}
        />
      )}
    </div>
  );
}
