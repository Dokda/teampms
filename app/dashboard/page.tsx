import { mockTasks, mockProjects, mockMemberWorkload } from '@/lib/mock-data';
import { calcProgress, formatDate, isOverdue, getStatusLabel, getStatusColor } from '@/lib/utils';
import { Card, CardHeader, CardBody } from '@/components/ui/Card';
import { StatusBadge, PriorityBadge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { DashboardCharts } from '@/components/dashboard/DashboardCharts';
import { AlertTriangle, CheckCircle2, Clock, ListTodo } from 'lucide-react';
import Link from 'next/link';

function KpiCard({
  label, value, sub, icon: Icon, color,
}: {
  label: string; value: number | string; sub: string;
  icon: React.ElementType; color: string;
}) {
  return (
    <Card className="flex items-center gap-4 px-5 py-4">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
      </div>
    </Card>
  );
}

export default function DashboardPage() {
  const totalTasks = mockTasks.length;
  const inProgress = mockTasks.filter(t => t.status === 'IN_PROGRESS').length;
  const done = mockTasks.filter(t => t.status === 'DONE').length;
  const dueSoon = mockTasks.filter(t => {
    if (!t.due_date || t.status === 'DONE') return false;
    const diff = (new Date(t.due_date).getTime() - Date.now()) / (1000 * 60 * 60 * 24);
    return diff >= 0 && diff <= 3;
  }).length;

  const urgentTasks = mockTasks.filter(t =>
    t.status !== 'DONE' && (t.status === 'BLOCKED' || isOverdue(t.due_date))
  );

  const projectProgress = mockProjects.map(p => ({
    name: p.name,
    progress: calcProgress(p.done_count ?? 0, p.task_count ?? 1),
    done: p.done_count ?? 0,
    total: p.task_count ?? 0,
  }));

  return (
    <div className="p-6 space-y-6 max-w-screen-xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">대시보드</h1>
        <p className="text-sm text-gray-500 mt-1">팀 전체 업무 현황입니다.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="전체 태스크" value={totalTasks} sub="이번 달" icon={ListTodo} color="bg-gray-500" />
        <KpiCard label="진행중" value={inProgress} sub="현재 활성" icon={Clock} color="bg-indigo-500" />
        <KpiCard label="완료" value={done} sub={`완료율 ${calcProgress(done, totalTasks)}%`} icon={CheckCircle2} color="bg-green-500" />
        <KpiCard label="마감 임박" value={dueSoon} sub="3일 이내" icon={AlertTriangle} color="bg-amber-500" />
      </div>

      {/* Charts + Project Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <DashboardCharts memberWorkload={mockMemberWorkload} />
        </div>

        {/* Project Progress */}
        <Card>
          <CardHeader>
            <h2 className="text-base font-semibold text-gray-900">프로젝트 진행률</h2>
          </CardHeader>
          <CardBody className="space-y-4">
            {projectProgress.map(p => (
              <div key={p.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm text-gray-700 truncate max-w-[160px]">{p.name}</span>
                  <span className="text-xs text-gray-500">{p.done}/{p.total}</span>
                </div>
                <ProgressBar
                  value={p.progress}
                  showLabel
                  colorClass={p.progress >= 70 ? 'bg-green-500' : p.progress >= 40 ? 'bg-indigo-500' : 'bg-amber-500'}
                />
              </div>
            ))}
          </CardBody>
        </Card>
      </div>

      {/* Urgent / Blocked Tasks */}
      {urgentTasks.length > 0 && (
        <Card>
          <CardHeader>
            <h2 className="text-base font-semibold text-gray-900">주의 필요 태스크</h2>
          </CardHeader>
          <div className="divide-y divide-gray-50">
            {urgentTasks.map(task => (
              <Link
                key={task.id}
                href={`/tasks/${task.id}`}
                className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 transition-colors"
              >
                <StatusBadge status={task.status} />
                <span className="flex-1 text-sm text-gray-800 truncate">{task.title}</span>
                <PriorityBadge priority={task.priority} />
                {task.due_date && (
                  <span className={`text-xs ${isOverdue(task.due_date) ? 'text-red-500 font-medium' : 'text-gray-400'}`}>
                    {formatDate(task.due_date)}
                  </span>
                )}
                {task.assignee && (
                  <span className="text-xs text-gray-500">{task.assignee.full_name}</span>
                )}
              </Link>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
