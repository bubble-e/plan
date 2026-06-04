/* 집좀봐줘 — 방 상세 / 하자 내역 (디자인 시스템 기반 자체 설계)
 * 홈 평면도에서 방 셀(예: "거실 · 하자 2건")을 누르면 진입.
 * 방 이름 + 상태 요약 + 하자 리스트 + 하자 기록 추가 버튼.
 * props: roomId, onBack, onAddDefect */

import styled from 'styled-components'
import {
  TopAppBar,
  BottomNavBar,
  Button,
  Card,
  StatusBadge,
  DefectListItem,
  Icon,
} from '../components'
import { getRoom, roomSummary } from '../data/rooms'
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
  padding: ${({ theme }) => `0 ${theme.space[5]} 180px`};
`

const Summary = styled(Card)`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

const SummaryLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[2]};
`

const RoomName = styled.h2`
  font-size: ${({ theme }) => theme.font.size[20]};
  line-height: ${({ theme }) => theme.font.lineHeight[28]};
  font-weight: ${({ theme }) => theme.font.weight.semibold};
  color: ${({ theme }) => theme.color.textPrimary};
`

const CountText = styled.span`
  font-size: ${({ theme }) => theme.font.size[14]};
  line-height: ${({ theme }) => theme.font.lineHeight[20]};
  color: ${({ theme }) => theme.color.textTertiary};
`

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[2]};
`

const SectionTitle = styled.h3`
  font-size: ${({ theme }) => theme.font.size[16]};
  line-height: ${({ theme }) => theme.font.lineHeight[24]};
  font-weight: ${({ theme }) => theme.font.weight.medium};
  color: ${({ theme }) => theme.color.textPrimary};
`

const Empty = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]};
  padding: ${({ theme }) => theme.space[10]} 0;
  color: ${({ theme }) => theme.color.statusDoneText};
`

const EmptyText = styled.p`
  font-size: ${({ theme }) => theme.font.size[14]};
  line-height: ${({ theme }) => theme.font.lineHeight[20]};
  color: ${({ theme }) => theme.color.textTertiary};
`

const ActionBar = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 96px;
  padding: 0 ${({ theme }) => theme.space[5]};
`

const navItems = [
  { key: 'home', label: '홈', icon: 'home' },
  { key: 'record', label: '기록', icon: 'record' },
  { key: 'add', label: '추가', icon: 'plus', fab: true },
  { key: 'me', label: '내 정보', icon: 'user' },
  { key: 'more', label: '더보기', icon: 'more' },
]

export default function RoomDetail({ roomId, onBack, onAddDefect }) {
  const room = getRoom(roomId)
  if (!room) return null
  const { count, status, badge } = roomSummary(room)

  return (
    <Screen>
      <TopAppBar title={room.name} onBack={onBack} />

      <Main>
        <Summary $padding={5}>
          <SummaryLeft>
            <RoomName>{room.name}</RoomName>
            <CountText>
              {count > 0 ? `총 ${count}건의 하자가 기록되었습니다` : '기록된 하자가 없습니다'}
            </CountText>
          </SummaryLeft>
          <StatusBadge variant={status}>{badge}</StatusBadge>
        </Summary>

        <Section>
          <SectionTitle>하자 내역</SectionTitle>
          {count > 0 ? (
            <Card $padding={5} $shadow="sm">
              {room.defects.map((d) => (
                <DefectListItem
                  key={d.id}
                  thumbnail={defectImg}
                  title={d.title}
                  date={d.date}
                  state={d.state}
                  status={d.status}
                />
              ))}
            </Card>
          ) : (
            <Card $padding={5} $shadow="sm">
              <Empty>
                <Icon name="home" size={28} />
                <EmptyText>아직 등록된 하자가 없어요. 깨끗한 상태예요!</EmptyText>
              </Empty>
            </Card>
          )}
        </Section>
      </Main>

      <ActionBar>
        <Button variant="primary" size="lg" fullWidth iconLeft="plus" onClick={onAddDefect}>
          하자 기록 추가
        </Button>
      </ActionBar>

      <BottomNavBar items={navItems} activeKey="home" onChange={() => {}} />
    </Screen>
  )
}
