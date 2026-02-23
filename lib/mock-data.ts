import type { Profile, Project, Task, Checklist, Comment } from '@/types';

export const mockProfiles: Profile[] = [
  { id: 'u1', full_name: '김민준', email: 'minjun@team.dev', avatar_url: '', created_at: '2025-01-01' },
  { id: 'u2', full_name: '이서연', email: 'seoyeon@team.dev', avatar_url: '', created_at: '2025-01-02' },
  { id: 'u3', full_name: '박지훈', email: 'jihun@team.dev', avatar_url: '', created_at: '2025-01-03' },
  { id: 'u4', full_name: '최수아', email: 'sua@team.dev', avatar_url: '', created_at: '2025-01-04' },
];

export const mockProjects: Project[] = [
  {
    id: 'p1',
    team_id: 't1',
    name: 'PMS 대시보드 v1',
    description: '팀 업무 효율화를 위한 BI 기반 프로젝트 관리 시스템',
    status: 'active',
    due_date: '2026-03-31',
    created_by: 'u1',
    created_at: '2026-01-10',
    task_count: 8,
    done_count: 5,
    members: [mockProfiles[0], mockProfiles[1], mockProfiles[2]],
  },
  {
    id: 'p2',
    team_id: 't1',
    name: '마케팅 캠페인 Q1',
    description: '2026년 1분기 디지털 마케팅 캠페인 기획 및 실행',
    status: 'active',
    due_date: '2026-03-15',
    created_by: 'u2',
    created_at: '2026-01-15',
    task_count: 6,
    done_count: 2,
    members: [mockProfiles[1], mockProfiles[3]],
  },
  {
    id: 'p3',
    team_id: 't1',
    name: 'API 서버 리팩토링',
    description: 'Node.js → Next.js API Routes 마이그레이션',
    status: 'active',
    due_date: '2026-04-30',
    created_by: 'u1',
    created_at: '2026-02-01',
    task_count: 5,
    done_count: 1,
    members: [mockProfiles[0], mockProfiles[2]],
  },
];

export const mockTasks: Task[] = [
  // p1 tasks
  {
    id: 't1', project_id: 'p1', title: 'Supabase 스키마 설계', description: 'RLS 포함한 DB 테이블 설계',
    status: 'DONE', priority: 'high', assignee_id: 'u1', created_by: 'u1',
    due_date: '2026-02-10', order: 0, created_at: '2026-01-10', updated_at: '2026-02-10',
    assignee: mockProfiles[0],
  },
  {
    id: 't2', project_id: 'p1', title: '칸반 보드 컴포넌트 개발', description: '드래그앤드롭 지원하는 칸반 UI',
    status: 'DONE', priority: 'high', assignee_id: 'u1', created_by: 'u1',
    due_date: '2026-02-15', order: 1, created_at: '2026-01-11', updated_at: '2026-02-15',
    assignee: mockProfiles[0],
  },
  {
    id: 't3', project_id: 'p1', title: '대시보드 KPI 차트 구현', description: 'Recharts 기반 KPI 시각화',
    status: 'IN_PROGRESS', priority: 'high', assignee_id: 'u2', created_by: 'u1',
    due_date: '2026-02-28', order: 0, created_at: '2026-01-12', updated_at: '2026-02-20',
    assignee: mockProfiles[1],
  },
  {
    id: 't4', project_id: 'p1', title: 'Vercel 배포 설정', description: '환경변수 및 빌드 최적화',
    status: 'TODO', priority: 'medium', assignee_id: 'u3', created_by: 'u1',
    due_date: '2026-03-10', order: 0, created_at: '2026-01-13', updated_at: '2026-02-01',
    assignee: mockProfiles[2],
  },
  {
    id: 't5', project_id: 'p1', title: '댓글 실시간 기능', description: 'Supabase Realtime 활용',
    status: 'TODO', priority: 'low', assignee_id: 'u2', created_by: 'u1',
    due_date: '2026-03-20', order: 1, created_at: '2026-01-14', updated_at: '2026-02-01',
    assignee: mockProfiles[1],
  },
  {
    id: 't6', project_id: 'p1', title: '모바일 반응형 UI', description: '모바일 레이아웃 최적화',
    status: 'BLOCKED', priority: 'medium', assignee_id: 'u3', created_by: 'u1',
    due_date: '2026-02-25', order: 0, created_at: '2026-01-15', updated_at: '2026-02-18',
    assignee: mockProfiles[2],
  },
  // p2 tasks
  {
    id: 't7', project_id: 'p2', title: '캠페인 기획서 작성', description: '타겟 오디언스 및 KPI 정의',
    status: 'DONE', priority: 'urgent', assignee_id: 'u2', created_by: 'u2',
    due_date: '2026-01-31', order: 0, created_at: '2026-01-15', updated_at: '2026-01-31',
    assignee: mockProfiles[1],
  },
  {
    id: 't8', project_id: 'p2', title: 'SNS 콘텐츠 제작', description: '인스타그램, 링크드인 게시물',
    status: 'IN_PROGRESS', priority: 'high', assignee_id: 'u4', created_by: 'u2',
    due_date: '2026-02-28', order: 0, created_at: '2026-01-20', updated_at: '2026-02-15',
    assignee: mockProfiles[3],
  },
  {
    id: 't9', project_id: 'p2', title: 'Google Ads 설정', description: '키워드 및 입찰가 최적화',
    status: 'TODO', priority: 'high', assignee_id: 'u4', created_by: 'u2',
    due_date: '2026-03-05', order: 0, created_at: '2026-01-22', updated_at: '2026-02-01',
    assignee: mockProfiles[3],
  },
  // p3 tasks
  {
    id: 't10', project_id: 'p3', title: 'API 엔드포인트 목록화', description: '현행 API 문서 정리',
    status: 'DONE', priority: 'medium', assignee_id: 'u3', created_by: 'u1',
    due_date: '2026-02-15', order: 0, created_at: '2026-02-01', updated_at: '2026-02-15',
    assignee: mockProfiles[2],
  },
  {
    id: 't11', project_id: 'p3', title: 'Auth 미들웨어 마이그레이션', description: 'JWT → Supabase Auth',
    status: 'IN_PROGRESS', priority: 'urgent', assignee_id: 'u1', created_by: 'u1',
    due_date: '2026-02-27', order: 0, created_at: '2026-02-05', updated_at: '2026-02-20',
    assignee: mockProfiles[0],
  },
];

export const mockChecklists: Checklist[] = [
  { id: 'cl1', task_id: 't3', title: 'KPI 카드 4개 구현', is_completed: true, order: 0 },
  { id: 'cl2', task_id: 't3', title: '프로젝트 진행률 Bar Chart', is_completed: true, order: 1 },
  { id: 'cl3', task_id: 't3', title: '팀원별 업무량 차트', is_completed: false, order: 2 },
  { id: 'cl4', task_id: 't3', title: '마감 임박 태스크 테이블', is_completed: false, order: 3 },
  { id: 'cl5', task_id: 't11', title: 'JWT 토큰 파싱 로직 제거', is_completed: true, order: 0 },
  { id: 'cl6', task_id: 't11', title: 'Supabase 세션 미들웨어 작성', is_completed: false, order: 1 },
  { id: 'cl7', task_id: 't11', title: '기존 엔드포인트 테스트', is_completed: false, order: 2 },
];

export const mockComments: Comment[] = [
  {
    id: 'cm1', task_id: 't3', author_id: 'u2', content: '막대 차트 색상 팔레트 조정 필요합니다. 접근성 고려해주세요.',
    created_at: '2026-02-18T09:30:00Z', author: mockProfiles[1],
  },
  {
    id: 'cm2', task_id: 't3', author_id: 'u1', content: '확인했습니다! WCAG 기준으로 수정할게요.',
    created_at: '2026-02-18T10:15:00Z', author: mockProfiles[0],
  },
  {
    id: 'cm3', task_id: 't11', author_id: 'u3', content: '미들웨어 테스트 코드도 같이 작성해주세요.',
    created_at: '2026-02-20T14:00:00Z', author: mockProfiles[2],
  },
];

// Chart data for reports
export const mockMemberWorkload = [
  { name: '김민준', completed: 8, inProgress: 2, todo: 1 },
  { name: '이서연', completed: 6, inProgress: 3, todo: 2 },
  { name: '박지훈', completed: 4, inProgress: 1, todo: 3 },
  { name: '최수아', completed: 5, inProgress: 2, todo: 1 },
];

export const mockMonthlyCompletion = [
  { month: '9월', rate: 62 },
  { month: '10월', rate: 71 },
  { month: '11월', rate: 68 },
  { month: '12월', rate: 75 },
  { month: '1월', rate: 80 },
  { month: '2월', rate: 74 },
];

export const mockStatusDistribution = [
  { name: 'Todo', value: 6, fill: '#9CA3AF' },
  { name: '진행중', value: 4, fill: '#6366F1' },
  { name: '완료', value: 9, fill: '#22C55E' },
  { name: '차단됨', value: 1, fill: '#EF4444' },
];
