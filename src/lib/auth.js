/* 집좀봐줘 — 인증 서비스 (Firebase Auth + Firestore)
 * 회원가입/로그인/로그아웃과 사용자 프로필(users 컬렉션) 저장을 담당합니다.
 *
 * Firestore 컬렉션:
 *   users/{uid} = { uid, name, email, provider, photoURL, createdAt, updatedAt }
 */

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as fbSignOut,
  updateProfile,
  onAuthStateChanged as fbOnAuthStateChanged,
} from 'firebase/auth'
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore'
import { auth, db } from './firebase'

export const USERS_COLLECTION = 'users'

/** users/{uid} 문서를 생성/병합 저장 */
async function upsertUserDoc(user, extra = {}) {
  const ref = doc(db, USERS_COLLECTION, user.uid)
  const snap = await getDoc(ref)
  const base = {
    uid: user.uid,
    name: extra.name ?? user.displayName ?? '',
    email: user.email ?? '',
    provider: user.providerData?.[0]?.providerId ?? 'password',
    photoURL: user.photoURL ?? null,
    updatedAt: serverTimestamp(),
  }
  // 최초 가입 시에만 createdAt 기록
  if (!snap.exists()) base.createdAt = serverTimestamp()
  await setDoc(ref, base, { merge: true })
}

/** 회원가입: Auth 계정 생성 → 이름 반영 → users 문서 저장 */
export async function signUp({ name, email, password }) {
  const cred = await createUserWithEmailAndPassword(auth, email, password)
  if (name) await updateProfile(cred.user, { displayName: name })
  await upsertUserDoc(cred.user, { name })
  return cred.user
}

/** 로그인: 이메일/비밀번호 → users 문서 최신화(updatedAt) */
export async function signIn({ email, password }) {
  const cred = await signInWithEmailAndPassword(auth, email, password)
  await upsertUserDoc(cred.user)
  return cred.user
}

/** 로그아웃 */
export function signOut() {
  return fbSignOut(auth)
}

/** 로그인 상태 구독 (해제 함수 반환) */
export function onAuthStateChanged(callback) {
  return fbOnAuthStateChanged(auth, callback)
}

/** Firebase 인증 에러코드를 한국어 메시지로 변환 */
export function authErrorMessage(error) {
  const code = error?.code ?? ''
  switch (code) {
    case 'auth/email-already-in-use':
      return '이미 가입된 이메일입니다.'
    case 'auth/invalid-email':
      return '이메일 형식이 올바르지 않습니다.'
    case 'auth/weak-password':
      return '비밀번호는 6자 이상이어야 합니다.'
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return '이메일 또는 비밀번호가 올바르지 않습니다.'
    case 'auth/too-many-requests':
      return '잠시 후 다시 시도해 주세요.'
    case 'auth/network-request-failed':
      return '네트워크 연결을 확인해 주세요.'
    default:
      return '문제가 발생했습니다. 다시 시도해 주세요.'
  }
}
