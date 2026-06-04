/* 집좀봐줘 — 홈 대시보드 (Figma node 47:454)
 * TopAppBar + ProgressBanner + 우리 집 현황(평면도) + 전문가 가이드 + 최근 하자 + BottomNavBar */

import { useState } from 'react'
import styled from 'styled-components'
import {
  TopAppBar,
  BottomNavBar,
  ProgressBanner,
  SectionHeader,
  FloorPlanGrid,
  TipCard,
  RecentDefectCard,
  Card,
  Icon,
} from '../components'

import { rooms as roomData, roomSummary, totalDefects } from '../data/rooms'
import avatarImg from '../assets/figma/avatar.png'
import tipChecklist from '../assets/figma/tip-checklist.png'
import tipCommunication from '../assets/figma/tip-communication.png'
import tipLegal from '../assets/figma/tip-legal.png'
import defectImg from '../assets/figma/defect.png'

const Screen = styled.div`
  position: relative;
  width: 390px;
  min-height: 844px;
  margin: 24px auto;
  background: ${({ theme }) => theme.color.bgPage};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.lg};
  overflow: hidden;
`

const Main = styled.main`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[6]};
  padding: 0 ${({ theme }) => theme.space[5]} 112px;
`

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[4]};
`

const TipScroller = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.space[3]};
  overflow-x: auto;
  /* 카드가 화면 가장자리까지 스크롤되도록 음수 마진 + 패딩 */
  margin: 0 -${({ theme }) => theme.space[5]};
  padding: 0 ${({ theme }) => theme.space[5]};
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`

const FloorHint = styled.p`
  font-size: ${({ theme }) => theme.font.size[14]};
  line-height: ${({ theme }) => theme.font.lineHeight[20]};
  color: ${({ theme }) => theme.color.textTertiary};
  text-align: center;
  margin-top: ${({ theme }) => theme.space[4]};
`

const IconBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: ${({ theme }) => theme.radius.full};
  color: ${({ theme }) => theme.color.textPrimary};
  &:hover {
    background: ${({ theme }) => theme.color.bgSubtle};
  }
`

// 공유 데이터(rooms)를 평면도 그리드 형식으로 변환
const rooms = roomData.map((r) => {
  const { status, badge } = roomSummary(r)
  return { id: r.id, name: r.name, col: r.grid.col, row: r.grid.row, status, badge }
})

const tips = [
  { id: 't1', image: tipChecklist, category: 'CHECKLIST', title: '입주 전 필수 체크 리스트: 놓치기 쉬운 10가지' },
  { id: 't2', image: tipCommunication, category: 'COMMUNICATION', title: '집주인과 원만한 소통법: 법적 분쟁 예방하기' },
  { id: 't3', image: tipLegal, category: 'LEGAL', title: '임대차 계약서 특약사항, 이것만은 꼭 넣으세요' },
]

const navItems = [
  { key: 'home', label: '홈', icon: 'home' },
  { key: 'record', label: '기록', icon: 'record' },
  { key: 'add', label: '추가', icon: 'plus', fab: true },
  { key: 'me', label: '내 정보', icon: 'user' },
  { key: 'more', label: '더보기', icon: 'more' },
]

export default function HomeDashboard({ onOpenEditor, onOpenAddRepair, onSelectRoom, onOpenMyInfo }) {
  const [activeRoom, setActiveRoom] = useState('room1')
  const [activeNav, setActiveNav] = useState('home')

  const handleRoom = (id) => {
    setActiveRoom(id)
    onSelectRoom?.(id)
  }

  // ＋FAB → 수리 기록 추가, 기록 → 평면도 편집기, 내 정보 → 프로필
  const handleNav = (key) => {
    setActiveNav(key)
    if (key === 'add') onOpenAddRepair?.()
    if (key === 'record') onOpenEditor?.()
    if (key === 'me') onOpenMyInfo?.()
  }

  return (
    <Screen>
      <TopAppBar
        title="집좀봐조"
        avatarSrc={avatarImg}
        action={
          <IconBtn aria-label="알림">
            <Icon name="bell" size={16} />
          </IconBtn>
        }
      />

      <Main>
        <ProgressBanner onCta={onOpenEditor} />

        <Section>
          <SectionHeader title="우리 집 현황" meta={`총 하자 ${totalDefects()}건 발견`} />
          <Card $padding="6">
            <FloorPlanGrid rooms={rooms} activeId={activeRoom} onSelect={handleRoom} />
            <FloorHint>방을 선택하여 상세 하자 내역을 확인하세요.</FloorHint>
          </Card>
        </Section>

        <Section>
          <SectionHeader title="전문가 가이드" actionLabel="전체보기" />
          <TipScroller>
            {tips.map((t) => (
              <TipCard key={t.id} image={t.image} category={t.category} title={t.title} />
            ))}
          </TipScroller>
        </Section>

        <RecentDefectCard
          thumbnail={defectImg}
          title="방1 창틀 결로 및 곰팡이"
          date="2023.10.24 기록됨"
          statusLabel="기록 완료"
          status="defect"
        />
      </Main>

      <BottomNavBar items={navItems} activeKey={activeNav} onChange={handleNav} />
    </Screen>
  )
}
