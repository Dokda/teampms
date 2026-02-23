# TeamPMS - Vercel + Supabase 배포 가이드

## 전체 흐름
```
GitHub 저장소 생성 → Supabase 프로젝트 생성 → Vercel 배포 → 환경변수 연결
```

---

## 1단계: Supabase 프로젝트 생성

1. https://supabase.com 접속 → 무료 계정 가입 (GitHub 로그인 가능)
2. **New Project** 클릭
3. 프로젝트명: `teampms`, 지역: **Northeast Asia (Tokyo)** 선택
4. 비밀번호 설정 후 **Create new project** 클릭 (약 1분 소요)

### DB 스키마 실행
5. 좌측 메뉴 → **SQL Editor** → **New query**
6. `supabase/schema.sql` 파일 내용 전체 복사 → 붙여넣기 → **Run** (▶)
7. 성공 메시지 확인

### API 키 확인
8. 좌측 메뉴 → **Project Settings** → **API**
9. 다음 두 값을 복사해 둡니다:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `Project API keys > anon public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Auth 설정 (선택)
10. 좌측 → **Authentication** → **Providers** → **Email** 활성화
11. **Site URL**: 나중에 Vercel URL로 업데이트 필요

---

## 2단계: GitHub 저장소 생성 & 코드 업로드

```bash
# pms-app 폴더에서 실행
cd d:/ai-space/pms-app

# .env.local 파일 생성 (로컬 개발용)
cp .env.local.example .env.local
# 메모장으로 .env.local 열어서 실제 값으로 교체

# GitHub에서 새 저장소 생성 후:
git remote add origin https://github.com/YOUR_USERNAME/teampms.git
git branch -M main
git add .
git commit -m "initial: TeamPMS setup"
git push -u origin main
```

---

## 3단계: Vercel 배포

1. https://vercel.com 접속 → **Sign Up** (GitHub 계정으로 가입)
2. **New Project** → GitHub 저장소 `teampms` 선택
3. **Framework Preset**: Next.js (자동 감지)
4. **Environment Variables** 섹션에 추가:

| 변수명 | 값 |
|--------|-----|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://xxxxx.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJxxx...` |

5. **Deploy** 클릭 → 약 1~2분 후 배포 완료
6. 생성된 URL 확인 (예: `https://teampms.vercel.app`)

---

## 4단계: Supabase Auth URL 업데이트

1. Supabase Dashboard → **Authentication** → **URL Configuration**
2. **Site URL**: `https://teampms.vercel.app`
3. **Redirect URLs 추가**: `https://teampms.vercel.app/**`
4. **Save**

---

## 자동 배포 설정 (이미 설정됨)

Vercel + GitHub 연동 시, `main` 브랜치에 push하면 자동으로 재배포됩니다.

```bash
# 코드 수정 후 배포 방법
git add .
git commit -m "update: 기능 설명"
git push origin main
# → Vercel이 자동으로 감지하여 재배포
```

---

## Vercel 무료 플랜 한도

| 항목 | 무료 한도 |
|------|----------|
| 배포 | 무제한 |
| 대역폭 | 100GB/월 |
| 서버리스 함수 실행 | 100GB-hours/월 |
| 사용자 정의 도메인 | 1개 |

## Supabase 무료 플랜 한도

| 항목 | 무료 한도 |
|------|----------|
| DB 용량 | 500MB |
| API 요청 | 50만/월 |
| 스토리지 | 1GB |
| 동시 접속 | 최대 2 프로젝트 |

> 팀 규모 10명 이하의 PMS로 충분히 사용 가능합니다.

---

## 로컬 개발 실행

```bash
cd d:/ai-space/pms-app
npm install
npm run dev
# → http://localhost:3000
```

## 문제 해결

**빌드 에러**: `npm run build`로 로컬 확인 후 push

**Supabase RLS 에러**: Supabase Dashboard → Table Editor에서 Row Level Security 정책 확인

**환경변수 없음**: `.env.local` 파일이 있는지, Vercel 환경변수 설정이 되어 있는지 확인
