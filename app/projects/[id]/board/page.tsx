'use client';

import { useState, use } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { mockTasks, mockProjects } from '@/lib/mock-data';
import type { Task, Status, KanbanColumns } from '@/types';
import { PriorityBadge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { formatDate, isOverdue, getStatusLabel, cn } from '@/lib/utils';
import { Calendar, Plus, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const COLUMNS: Status[] = ['TODO', 'IN_PROGRESS', 'DONE', 'BLOCKED'];

const COLUMN_BORDER: Record<Status, string> = {
  TODO: 'border-t-gray-400',
  IN_PROGRESS: 'border-t-indigo-500',
  DONE: 'border-t-green-500',
  BLOCKED: 'border-t-red-500',
};

function buildColumns(tasks: Task[]): KanbanColumns {
  return {
    TODO: tasks.filter(t => t.status === 'TODO').sort((a, b) => a.order - b.order),
    IN_PROGRESS: tasks.filter(t => t.status === 'IN_PROGRESS').sort((a, b) => a.order - b.order),
    DONE: tasks.filter(t => t.status === 'DONE').sort((a, b) => a.order - b.order),
    BLOCKED: tasks.filter(t => t.status === 'BLOCKED').sort((a, b) => a.order - b.order),
  };
}

function TaskCard({ task, index }: { task: Task; index: number }) {
  const overdue = isOverdue(task.due_date) && task.status !== 'DONE';

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={cn(
            'bg-white rounded-xl border border-gray-100 p-4 shadow-sm space-y-3 cursor-grab active:cursor-grabbing',
            snapshot.isDragging && 'shadow-lg ring-2 ring-indigo-300 rotate-1',
            task.status === 'BLOCKED' && 'border-red-200'
          )}
        >
          <Link
            href={`/tasks/${task.id}`}
            className="block text-sm font-medium text-gray-900 hover:text-indigo-600 transition-colors"
            onClick={e => e.stopPropagation()}
          >
            {task.title}
          </Link>

          <div>
            <PriorityBadge priority={task.priority} />
          </div>

          <div className="flex items-center justify-between">
            {task.assignee ? (
              <Avatar name={task.assignee.full_name} size="sm" />
            ) : (
              <span className="text-xs text-gray-400">미배정</span>
            )}
            {task.due_date && (
              <div className={cn(
                'flex items-center gap-1 text-xs',
                overdue ? 'text-red-500 font-medium' : 'text-gray-400'
              )}>
                <Calendar className="w-3 h-3" />
                {formatDate(task.due_date)}
              </div>
            )}
          </div>
        </div>
      )}
    </Draggable>
  );
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function BoardPage({ params }: PageProps) {
  const { id } = use(params);
  const project = mockProjects.find(p => p.id === id) ?? mockProjects[0];
  const projectTasks = mockTasks.filter(t => t.project_id === (project?.id ?? 'p1'));

  const [columns, setColumns] = useState<KanbanColumns>(() => buildColumns(projectTasks));

  function onDragEnd(result: DropResult) {
    const { source, destination } = result;
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    const srcCol = source.droppableId as Status;
    const dstCol = destination.droppableId as Status;

    setColumns(prev => {
      const next = { ...prev };
      const srcTasks = [...prev[srcCol]];
      const [moved] = srcTasks.splice(source.index, 1);
      const updatedTask: Task = { ...moved, status: dstCol };

      if (srcCol === dstCol) {
        srcTasks.splice(destination.index, 0, updatedTask);
        next[srcCol] = srcTasks;
      } else {
        const dstTasks = [...prev[dstCol]];
        dstTasks.splice(destination.index, 0, updatedTask);
        next[srcCol] = srcTasks;
        next[dstCol] = dstTasks;
      }
      return next;
    });
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 px-6 py-4 bg-white border-b border-gray-100">
        <div className="flex items-center gap-3">
          <Link href="/projects" className="text-gray-400 hover:text-gray-600 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{project?.name ?? '프로젝트'}</h1>
            <p className="text-sm text-gray-500">칸반 보드</p>
          </div>
        </div>
      </div>

      {/* Board */}
      <div className="flex-1 overflow-x-auto p-6">
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="flex gap-4 h-full min-w-max">
            {COLUMNS.map(status => (
              <div key={status} className="flex flex-col w-72 flex-shrink-0">
                {/* Column header */}
                <div className={cn(
                  'bg-white rounded-xl border border-gray-100 border-t-4 shadow-sm mb-3',
                  COLUMN_BORDER[status]
                )}>
                  <div className="px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-700">
                        {getStatusLabel(status)}
                      </span>
                      <span className="text-xs bg-gray-100 text-gray-600 rounded-full px-2 py-0.5 font-medium">
                        {columns[status].length}
                      </span>
                    </div>
                    <button className="text-gray-400 hover:text-indigo-500 transition-colors">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Droppable */}
                <Droppable droppableId={status}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={cn(
                        'flex-1 rounded-xl space-y-3 p-2 min-h-24 transition-colors',
                        snapshot.isDraggingOver ? 'bg-indigo-50' : 'bg-gray-50/50'
                      )}
                    >
                      {columns[status].map((task, index) => (
                        <TaskCard key={task.id} task={task} index={index} />
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            ))}
          </div>
        </DragDropContext>
      </div>
    </div>
  );
}
