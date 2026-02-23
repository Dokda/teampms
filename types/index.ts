export type Status = 'TODO' | 'IN_PROGRESS' | 'DONE' | 'BLOCKED';
export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type Role = 'owner' | 'admin' | 'member' | 'viewer';

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  avatar_url?: string;
  created_at: string;
}

export interface Team {
  id: string;
  name: string;
  owner_id: string;
  created_at: string;
}

export interface TeamMember {
  id: string;
  team_id: string;
  user_id: string;
  role: Role;
  joined_at: string;
  user?: Profile;
}

export interface Project {
  id: string;
  team_id: string;
  name: string;
  description?: string;
  status: 'active' | 'archived';
  due_date?: string;
  created_by: string;
  created_at: string;
  task_count?: number;
  done_count?: number;
  members?: Profile[];
}

export interface Task {
  id: string;
  project_id: string;
  title: string;
  description?: string;
  status: Status;
  priority: Priority;
  assignee_id?: string | null;
  created_by: string;
  due_date?: string;
  order: number;
  created_at: string;
  updated_at: string;
  assignee?: Profile;
}

export interface Checklist {
  id: string;
  task_id: string;
  title: string;
  is_completed: boolean;
  order: number;
}

export interface Comment {
  id: string;
  task_id: string;
  author_id: string;
  content: string;
  is_system?: boolean;
  created_at: string;
  author?: Profile;
}

export interface Notification {
  id: string;
  user_id: string;
  type: 'mention' | 'assigned' | 'due_soon' | 'status_changed';
  task_id: string;
  is_read: boolean;
  created_at: string;
}

export type KanbanColumns = Record<Status, Task[]>;
