# 📝 Kant Blog

Next.js(App Router) + TypeScript + PostgreSQL로 만든 블로그 & 회원 관리 실습 프로젝트

---

## 📂 주요 구조

```
app/
 ├─ posts/                 # 게시글
 └─ members/               # 회원
     ├─ page.tsx           # 목록
     ├─ actions.ts         # 생성·수정·삭제 Server Actions
     ├─ new/page.tsx       # 회원가입
     └─ [id]/
         ├─ page.tsx       # 상세
         └─ edit/page.tsx  # 수정
components/
 └─ MemberForm.tsx         # 가입·수정 공용 폼
lib/
 ├─ db.ts                  # DB 연결 (pool)
 ├─ posts.ts               # 게시글 조회
 └─ members.ts             # 회원 조회
```

---

## ✨ 기능

### 게시글

- 글 목록 / 상세 / 작성

### 회원 (CRUD)

| 기능 | 경로                 | 구현                      |
| ---- | -------------------- | ------------------------- |
| 목록 | `/members`           | `getMembers()`            |
| 상세 | `/members/[id]`      | `getMember(id)`           |
| 가입 | `/members/new`       | `createMember()`          |
| 수정 | `/members/[id]/edit` | `updateMember()` + `bind` |
| 삭제 | 상세 페이지          | `deleteMember()`          |

- 이메일 **중복 검사** (PostgreSQL `23505` → "이미 가입된 이메일입니다.")
- 잘못된 id / 없는 회원 → `notFound()`
- 저장 후 `revalidatePath` + `redirect`로 목록 갱신

---

## 🗄 DB 테이블 (members)

| 컬럼       | 설명                                |
| ---------- | ----------------------------------- |
| id         | PK, 자동 증가                       |
| email      | UNIQUE, 이메일 형식 검사            |
| name       | 이름                                |
| password   | 현재 임시값 저장 (추후 암호화 예정) |
| created_at | 가입일                              |

---

## 🐞 트러블슈팅 메모

| 에러                            | 원인 → 해결                                   |
| ------------------------------- | --------------------------------------------- |
| `column "email" does not exist` | `public.posts` 조회 → `public.members`로 수정 |
| `23502` not-null                | password 누락 → 임시값 추가                   |
| `23514` check                   | 이메일 형식 아님 → 올바른 형식 입력           |
| `too few arguments`             | action 매개변수 불일치 → `bind(null, id)`     |
| `does not satisfy 'AppRoutes'`  | 경로 타입 미생성 → `npm run dev` 재시작       |

---

## 📌 TODO

- [ ] 비밀번호 암호화 (bcrypt)
- [ ] 로그인 기능
