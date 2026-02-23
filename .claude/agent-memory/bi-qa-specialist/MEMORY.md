# BI QA Specialist - Project Memory

## Project: TeamPMS (pms-app)
- Stack: Next.js 16.1.6, React 19, Supabase, Recharts 3.7, @hello-pangea/dnd, Tailwind CSS 4
- All data is currently Mock-only (no live Supabase queries wired yet)
- Pages: /dashboard, /projects, /projects/[id]/board, /tasks/[id], /reports, /settings/team

## Known Data Integrity Issues (Mock Data)
- mockStatusDistribution total = 20 (Todo:6 + 진행중:4 + 완료:9 + 차단됨:1)
  but mockTasks.length = 11. These are INDEPENDENT data sets — not derived from mockTasks.
  This WILL cause a discrepancy bug when real Supabase data is wired.
- mockMemberWorkload (completed: 8+6+4+5=23) does NOT match mockTasks DONE count (=5 for p1 + t7 + t10 = 7 tasks DONE across all projects).
  Independent dataset — regression risk when Supabase integration lands.
- project p1: task_count=8, done_count=5 but only 6 tasks exist in mockTasks for p1 (t1-t6).
  calcProgress(5,8) = 63% shown in dashboard, but actual task ratio is 2/6 DONE = 33%.
- project p2: task_count=6, done_count=2 — only 3 tasks exist (t7-t9). 1 DONE = t7.
- project p3: task_count=5, done_count=1 — only 2 tasks exist (t10-t11). 1 DONE = t10.
- dueSoon KPI uses Date.now() — value will change daily. No timezone normalization.
- isOverdue() uses new Date(new Date().toDateString()) — truncates to midnight local time, correct.

## Known UI / Logic Issues
- BoardPage: invalid [id] falls back to mockProjects[0] silently — no 404 shown.
- TaskDetailPage: invalid [id] falls back to mockTasks[2] silently — no 404 shown.
- Sidebar active state: pathname.startsWith(href) — /projects/[id]/board activates both
  "프로젝트" AND (if /projects is a prefix match) correct, but also means /settings/team
  would incorrectly highlight /settings if a /settings nav item existed.
- NewProjectModal: no client-side validation for past due dates.
- InviteForm in /settings/team: button has no action wired (no onSubmit handler).
- DragEndHandler: status update is local state only — not persisted to Supabase.
- Comment author is hardcoded to mockProfiles[0] (김민준) regardless of logged-in user.

## Performance Baselines (targets for Vercel)
- Dashboard initial load: target < 2s LCP (static page, no SSR data fetch)
- Board page: target < 1.5s (client component, dnd library load)
- Chart pages (reports): target < 2s (Recharts bundle ~130KB gzipped)

## Details Files
- See patterns.md for recurring test patterns
