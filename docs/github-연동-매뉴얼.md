# GitHub 연동 매뉴얼 (TeamPMS 프로젝트)

> 작성일: 2026-02-25
> 대상: Windows 11 / Git + GitHub CLI 환경
> 프로젝트: `d:/ai-space/pms-app` → `https://github.com/Dokda/teampms`

---

## 현재 연동 상태 확인

```bash
# 연결된 원격 저장소 확인
git remote -v

# 출력 예시
# origin  https://github.com/Dokda/teampms.git (fetch)
# origin  https://github.com/Dokda/teampms.git (push)
```

현재 이 프로젝트는 이미 GitHub에 연결되어 있습니다.

---

## STEP 1. Git 전역 사용자 정보 설정

처음 Git을 사용하는 경우, 아래 명령어로 이름과 이메일을 설정합니다.

```bash
git config --global user.name "Dokda"
git config --global user.email "dokda0504@gmail.com"

# 설정 확인
git config --global --list
```

---

## STEP 2. GitHub 인증 설정 (HTTPS 방식)

### 방법 A: Personal Access Token (PAT) 사용 — 권장

1. **GitHub 토큰 발급**
   - 브라우저에서 GitHub 로그인
   - `Settings` → `Developer settings` → `Personal access tokens` → `Tokens (classic)` → `Generate new token`
   - 권한 체크: `repo`, `workflow`, `read:org`
   - 토큰을 복사해서 안전한 곳에 보관

2. **첫 push 시 자격증명 입력**
   ```bash
   git push origin main
   # Username: Dokda
   # Password: (발급받은 토큰 붙여넣기)
   ```
   Windows Credential Manager가 자동으로 저장해 줍니다.

3. **저장된 자격증명 확인/수정**
   - `Windows 자격 증명 관리자` → `Windows 자격 증명` → `git:https://github.com` 항목 확인

### 방법 B: GitHub CLI (gh) 사용

```bash
# GitHub CLI 설치 (winget 사용)
winget install --id GitHub.cli

# 로그인
gh auth login
# → GitHub.com 선택
# → HTTPS 선택
# → 브라우저로 인증 또는 토큰 직접 입력
```

---

## STEP 3. 원격 저장소 연결 (처음 연결하는 경우)

```bash
# GitHub에서 새 저장소 생성 후 아래 명령어 실행

# 원격 저장소 추가
git remote add origin https://github.com/Dokda/teampms.git

# 연결 확인
git remote -v

# 최초 push (main 브랜치 기준)
git push -u origin main
```

---

## STEP 4. 코드 올리기 (Push)

### 기본 흐름

```bash
# 1. 변경된 파일 확인
git status

# 2. 파일 스테이징 (특정 파일)
git add 파일명

# 또는 전체 파일 스테이징
git add .

# 3. 커밋 (변경 내용 설명 작성)
git commit -m "feat: 기능 설명"

# 4. GitHub에 업로드
git push origin main
```

### 커밋 메시지 컨벤션 (권장)

| 접두사 | 사용 상황 |
|--------|----------|
| `feat:` | 새 기능 추가 |
| `fix:` | 버그 수정 |
| `docs:` | 문서 수정 |
| `style:` | 코드 포맷 변경 |
| `refactor:` | 코드 리팩터링 |
| `chore:` | 빌드/설정 변경 |

---

## STEP 5. 코드 받아오기 (Pull)

```bash
# 원격 저장소의 최신 내용 가져오기
git pull origin main
```

---

## STEP 6. 브랜치 활용 (협업 시 권장)

```bash
# 새 브랜치 생성 및 이동
git checkout -b feature/기능명

# 작업 후 push
git push origin feature/기능명

# GitHub에서 Pull Request 생성
# → Merge 후 로컬 정리
git checkout main
git pull origin main
git branch -d feature/기능명
```

---

## 현재 프로젝트 빠른 Push 방법

```bash
cd d:/ai-space/pms-app

# 변경 파일 확인
git status

# 변경된 next.config.ts 스테이징
git add next.config.ts

# 커밋
git commit -m "chore: next.config 설정 업데이트"

# 업로드
git push origin main
```

---

## 자주 발생하는 오류 해결

### 오류: `Authentication failed`
```bash
# Windows 자격증명 관리자에서 기존 항목 삭제 후 재인증
# 제어판 → 자격 증명 관리자 → git:https://github.com 삭제
# 이후 git push 시 토큰으로 재로그인
```

### 오류: `rejected - non-fast-forward`
```bash
# 원격 저장소가 더 최신인 경우 → 먼저 pull 후 push
git pull origin main
git push origin main
```

### 오류: `remote origin already exists`
```bash
# origin URL 변경
git remote set-url origin https://github.com/Dokda/teampms.git
```

---

## 참고 링크

- GitHub Personal Access Token 발급: https://github.com/settings/tokens
- GitHub CLI 공식 문서: https://cli.github.com/manual/
- Git 공식 문서: https://git-scm.com/doc
