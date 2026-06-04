# 집좀봐줘 — Firebase 인증 / 데이터베이스 안내

사용자 등록(회원가입/로그인)은 **Firebase Authentication**(이메일·비밀번호) + **Cloud Firestore**로 구현되어 있습니다.

## 1. 설정 방법

1. [Firebase 콘솔](https://console.firebase.google.com)에서 프로젝트 생성
2. **Authentication → Sign-in method → 이메일/비밀번호** 활성화
3. **Firestore Database → 데이터베이스 만들기** (프로덕션/테스트 모드)
4. **프로젝트 설정 → 내 앱 → 웹 앱 추가** 후 SDK 구성값 복사
5. 프로젝트 루트의 `.env.local` 에 값 입력 (`.env.example` 참고):

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

6. `npm run dev` 재시작 (Vite는 env 변경 시 재시작 필요)

> `.env.local` 은 `.gitignore`(`*.local`)로 커밋되지 않습니다.

## 2. 데이터베이스 구조 (Cloud Firestore)

Firestore는 SQL 테이블이 아닌 **컬렉션(Collection) / 문서(Document)** 구조입니다.

### 컬렉션: `users`

| 항목 | 값 |
|---|---|
| 컬렉션명 | **`users`** |
| 문서 ID | Firebase Auth `uid` |

| 필드 | 타입 | 설명 |
|---|---|---|
| `uid` | string | Auth 사용자 고유 ID |
| `name` | string | 이름 (가입 시 입력) |
| `email` | string | 이메일 |
| `provider` | string | 가입 수단 (`password` 등) |
| `photoURL` | string \| null | 프로필 이미지 |
| `createdAt` | timestamp | 최초 가입 시각 (serverTimestamp) |
| `updatedAt` | timestamp | 마지막 갱신 시각 |

> 코드 상수: `USERS_COLLECTION = 'users'` (`src/lib/auth.js`)

### 컬렉션: `repairs`

수리/하자 기록 저장. ＋FAB("추가") 또는 방 상세의 "하자 기록 추가"로 생성.

| 항목 | 값 |
|---|---|
| 컬렉션명 | **`repairs`** |
| 문서 ID | 자동 생성 |

| 필드 | 타입 | 설명 |
|---|---|---|
| `uid` | string | 작성자 Auth uid (소유권) |
| `roomId` | string \| null | 공간 ID (`living`/`room1`…) |
| `roomName` | string | 공간 이름 (거실/방1…) |
| `title` | string | 수리 항목 |
| `status` | string | `todo`(예정) \| `in_progress`(진행 중) \| `done`(완료) |
| `cost` | number | 수리 비용(원) |
| `date` | string | 수리 일자 (YYYY-MM-DD) |
| `memo` | string | 상세 메모 |
| `createdAt` | timestamp | 생성 시각 |
| `updatedAt` | timestamp | 갱신 시각 |

> 코드 상수: `REPAIRS_COLLECTION = 'repairs'` (`src/lib/repairs.js`)
> 목록 정렬(최신순)을 위해 Firestore가 `uid` + `createdAt` **복합 색인**을 요구할 수 있습니다. 콘솔 안내 링크로 1클릭 생성하세요.

### (향후 확장 예정)
- `rooms` — 사용자별 방 (현재는 `src/data/rooms.js` 정적 데이터)

## 3. 권장 Firestore 보안 규칙

본인 문서만 읽기/쓰기 가능하도록 제한:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
    // 수리 기록: 본인 것만 읽기, 생성 시 uid 일치 강제
    match /repairs/{id} {
      allow read, update, delete: if request.auth != null && resource.data.uid == request.auth.uid;
      allow create: if request.auth != null && request.resource.data.uid == request.auth.uid;
    }
  }
}
```

## 4. 코드 구조

| 파일 | 역할 |
|---|---|
| `src/lib/firebase.js` | Firebase 앱/Auth/Firestore 초기화 (env 기반) |
| `src/lib/auth.js` | `signUp` · `signIn` · `signOut` · `onAuthStateChanged` · `authErrorMessage` + `users` 문서 저장 |
| `src/screens/LoginScreen.jsx` | 이메일/비밀번호 로그인 (로딩·에러 처리) |
| `src/screens/SignUpScreen.jsx` | 회원가입 → Auth 계정 생성 + `users` 문서 저장 |
| `src/App.jsx` | `onAuthStateChanged`로 세션 판단, 로그인/회원가입/홈 라우팅 |

## 5. 동작 흐름

- **회원가입**: 이름·이메일·비밀번호 입력 → `createUserWithEmailAndPassword` → `displayName` 반영 → `users/{uid}` 문서 생성 → 세션 활성화 → 홈
- **로그인**: 이메일·비밀번호 → `signInWithEmailAndPassword` → `users/{uid}` `updatedAt` 갱신 → 홈
- **세션 유지**: 새로고침해도 `onAuthStateChanged`가 로그인 상태 복원
- **카카오 로그인**: UI만 존재 (별도 OAuth 설정 필요, 현재 "준비 중" 안내)
