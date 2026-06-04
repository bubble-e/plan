/* 집좀봐줘 — Firebase 초기화
 * 설정값은 .env.local 의 VITE_FIREBASE_* 환경변수에서 읽습니다.
 * (Firebase 콘솔 → 프로젝트 설정 → 내 앱 → SDK 설정 및 구성 에서 복사)
 */

import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

// 설정 누락 시 빠르게 안내 (개발 편의)
export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId)
if (!isFirebaseConfigured) {
  // eslint-disable-next-line no-console
  console.warn(
    '[firebase] 환경변수가 비어 있습니다. .env.local 에 VITE_FIREBASE_* 값을 채워주세요. (.env.example 참고)'
  )
}

export const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)

export default app
