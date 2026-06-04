/* 집좀봐줘 — 수리 기록 서비스 (Firestore)
 * 수리/하자 기록의 저장·조회를 담당합니다.
 *
 * Firestore 컬렉션:
 *   repairs/{id} = {
 *     uid, roomId, roomName, title, status, cost, date, memo, createdAt, updatedAt
 *   }
 *   - uid:      작성자 Auth uid (소유권)
 *   - status:   'todo'(예정) | 'in_progress'(진행 중) | 'done'(완료)
 *   - cost:     수리 비용(원, number)
 *   - date:     수리/기록 일자 (YYYY-MM-DD 문자열)
 */

import {
  collection,
  addDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore'
import { auth, db } from './firebase'

export const REPAIRS_COLLECTION = 'repairs'

/** 상태 코드 ↔ 한글 라벨 */
export const REPAIR_STATUS = [
  { value: 'todo', label: '예정' },
  { value: 'in_progress', label: '진행 중' },
  { value: 'done', label: '완료' },
]

export const repairStatusLabel = (value) =>
  REPAIR_STATUS.find((s) => s.value === value)?.label ?? value

/** 수리 기록 저장 → 생성된 문서 ID 반환 */
export async function addRepair(data) {
  const uid = auth.currentUser?.uid
  if (!uid) throw new Error('로그인이 필요합니다.')

  const payload = {
    uid,
    roomId: data.roomId ?? null,
    roomName: data.roomName ?? '',
    title: data.title?.trim() ?? '',
    status: data.status ?? 'todo',
    cost: Number.isFinite(data.cost) ? data.cost : 0,
    date: data.date ?? '',
    memo: data.memo?.trim() ?? '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  }
  const ref = await addDoc(collection(db, REPAIRS_COLLECTION), payload)
  return ref.id
}

/** 현재 사용자의 수리 기록 실시간 구독 (최신순). 해제 함수 반환 */
export function subscribeRepairs(callback) {
  const uid = auth.currentUser?.uid
  if (!uid) {
    callback([])
    return () => {}
  }
  const q = query(
    collection(db, REPAIRS_COLLECTION),
    where('uid', '==', uid),
    orderBy('createdAt', 'desc')
  )
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
  })
}
