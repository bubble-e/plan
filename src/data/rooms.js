/* 집좀봐줘 — 방/하자 데이터
 * 홈 평면도 그리드와 방 상세 화면이 공유하는 단일 소스.
 * status: 'defect'(하자 있음) | 'done'(완료)
 * grid:   홈 평면도 6×4 그리드에서의 위치(col/row) */

export const rooms = [
  {
    id: 'living',
    name: '거실',
    grid: { col: '1 / span 4', row: '1 / span 2' },
    defects: [
      { id: 'd1', title: '거실 천장 누수 흔적', date: '2023.10.22 기록됨', status: 'defect', state: '기록 완료' },
      { id: 'd2', title: '바닥 마루 들뜸', date: '2023.10.20 기록됨', status: 'defect', state: '처리 중' },
    ],
  },
  {
    id: 'master',
    name: '안방',
    grid: { col: '5 / span 2', row: '1 / span 2' },
    defects: [],
  },
  {
    id: 'room1',
    name: '방1',
    grid: { col: '1 / span 2', row: '3 / span 2' },
    defects: [
      { id: 'd3', title: '방1 창틀 결로 및 곰팡이', date: '2023.10.24 기록됨', status: 'defect', state: '기록 완료' },
      { id: 'd4', title: '벽지 모서리 들뜸', date: '2023.10.18 기록됨', status: 'defect', state: '기록 완료' },
    ],
  },
  {
    id: 'kitchen',
    name: '주방',
    grid: { col: '3 / span 2', row: '3 / span 2' },
    defects: [
      { id: 'd5', title: '싱크대 하부 배수 누수', date: '2023.10.21 기록됨', status: 'defect', state: '처리 중' },
    ],
  },
  {
    id: 'bath',
    name: '욕실',
    grid: { col: '5 / span 2', row: '3 / span 2' },
    defects: [],
  },
]

/** 방 1건의 상태/배지 텍스트 파생값 */
export const roomSummary = (room) => {
  const count = room.defects.length
  return {
    count,
    status: count > 0 ? 'defect' : 'done',
    badge: count > 0 ? `하자 ${count}건` : '완료',
  }
}

export const getRoom = (id) => rooms.find((r) => r.id === id)

/** 전체 하자 합계 */
export const totalDefects = () => rooms.reduce((sum, r) => sum + r.defects.length, 0)
