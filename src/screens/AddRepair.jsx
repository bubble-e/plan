/* 집좀봐줘 — 수리 기록 추가 (＋FAB / 방 상세 진입)
 * 항목·공간·일자·상태·비용·메모 입력 → Firestore repairs 저장.
 * props: defaultRoomId, onBack(), onSaved() */

import { useState } from 'react'
import styled from 'styled-components'
import { TopAppBar, TextField, TextArea, Button } from '../components'
import { rooms } from '../data/rooms'
import { addRepair, REPAIR_STATUS } from '../lib/repairs'
import { authErrorMessage } from '../lib/auth'

const Screen = styled.div`
  position: relative;
  width: 390px;
  min-height: 844px;
  margin: 24px auto;
  background: ${({ theme }) => theme.color.bgPage};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.lg};
  overflow: hidden;
  display: flex;
  flex-direction: column;
`

const Body = styled.form`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[5]};
  padding: ${({ theme }) => `${theme.space[5]} ${theme.space[5]} ${theme.space[6]}`};
`

const Group = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[2]};
`

const GroupLabel = styled.span`
  font-size: ${({ theme }) => theme.font.size[14]};
  line-height: ${({ theme }) => theme.font.lineHeight[20]};
  font-weight: ${({ theme }) => theme.font.weight.medium};
  color: ${({ theme }) => theme.color.textSecondary};
`

const Pills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space[2]};
`

const Pill = styled.button`
  padding: ${({ theme }) => `${theme.space[2]} ${theme.space[4]}`};
  border-radius: ${({ theme }) => theme.radius.full};
  border: 2px solid
    ${({ theme, $on }) => ($on ? theme.color.primary : theme.color.borderStrong)};
  background: ${({ theme, $on }) => ($on ? theme.color.primary : 'transparent')};
  color: ${({ theme, $on }) => ($on ? theme.color.textOnPrimary : theme.color.textPrimary)};
  font-size: ${({ theme }) => theme.font.size[14]};
  font-weight: ${({ theme }) => theme.font.weight.medium};
  transition: all 0.12s ease;
`

const ErrorText = styled.span`
  font-size: ${({ theme }) => theme.font.size[12]};
  line-height: ${({ theme }) => theme.font.lineHeight[16]};
  color: ${({ theme }) => theme.color.danger};
`

const Spacer = styled.div`
  flex: 1;
`

export default function AddRepair({ defaultRoomId = null, onBack, onSaved }) {
  const [title, setTitle] = useState('')
  const [roomId, setRoomId] = useState(defaultRoomId)
  const [status, setStatus] = useState('todo')
  const [cost, setCost] = useState('')
  const [date, setDate] = useState('')
  const [memo, setMemo] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const canSave = title.trim().length > 0 && !loading

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (!canSave) return
    setLoading(true)
    try {
      const room = rooms.find((r) => r.id === roomId)
      await addRepair({
        title,
        roomId,
        roomName: room?.name ?? '',
        status,
        cost: cost ? Number(cost) : 0,
        date,
        memo,
      })
      onSaved?.()
    } catch (err) {
      setError(err?.message || authErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <Screen>
      <TopAppBar title="수리 기록 추가" onBack={onBack} />

      <Body onSubmit={submit}>
        <TextField
          label="수리 항목"
          placeholder="예) 방1 창틀 결로 및 곰팡이"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <Group>
          <GroupLabel>공간</GroupLabel>
          <Pills>
            {rooms.map((r) => (
              <Pill
                key={r.id}
                type="button"
                $on={roomId === r.id}
                onClick={() => setRoomId(r.id)}
              >
                {r.name}
              </Pill>
            ))}
          </Pills>
        </Group>

        <Group>
          <GroupLabel>진행 상태</GroupLabel>
          <Pills>
            {REPAIR_STATUS.map((s) => (
              <Pill
                key={s.value}
                type="button"
                $on={status === s.value}
                onClick={() => setStatus(s.value)}
              >
                {s.label}
              </Pill>
            ))}
          </Pills>
        </Group>

        <TextField
          label="수리 일자"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <TextField
          label="수리 비용 (원)"
          type="number"
          inputMode="numeric"
          placeholder="0"
          value={cost}
          onChange={(e) => setCost(e.target.value)}
        />

        <TextArea
          label="메모"
          placeholder="상세 내용을 입력하세요 (선택)"
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
        />

        {error && <ErrorText>{error}</ErrorText>}

        <Spacer />

        <Button type="submit" variant="primary" size="lg" fullWidth disabled={!canSave}>
          {loading ? '저장 중…' : '기록 저장'}
        </Button>
      </Body>
    </Screen>
  )
}
