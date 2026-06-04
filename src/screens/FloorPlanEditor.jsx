/* 집좀봐줘 — 평면도 편집기 (Figma node 47:589)
 * 안내문 + 드래그/리사이즈 가능한 캔버스 + 공간 추가 프리셋 + 등록 완료 버튼.
 * props: onBack(뒤로가기), avatarSrc */

import { useRef, useState } from 'react'
import styled from 'styled-components'
import {
  TopAppBar,
  BottomNavBar,
  Button,
  RoomBox,
  Icon,
} from '../components'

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
  padding: ${({ theme }) => `${theme.space[6]} ${theme.space[5]} 180px`};
`

const Instructions = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[2]};
`

const Heading = styled.h2`
  font-size: ${({ theme }) => theme.font.size[20]};
  line-height: ${({ theme }) => theme.font.lineHeight[28]};
  font-weight: ${({ theme }) => theme.font.weight.medium};
  color: ${({ theme }) => theme.color.textPrimary};
`

const SubText = styled.p`
  font-size: ${({ theme }) => theme.font.size[16]};
  line-height: ${({ theme }) => theme.font.lineHeight[24]};
  color: ${({ theme }) => theme.color.textSecondary};
`

const Canvas = styled.div`
  position: relative;
  height: 380px;
  border: 2px dashed ${({ theme }) => theme.color.canvasBorder};
  border-radius: ${({ theme }) => theme.radius.lg};
  background-color: ${({ theme }) => theme.color.canvasBg};
  background-image: radial-gradient(
    ${({ theme }) => theme.color.borderStrong} 1px,
    transparent 1px
  );
  background-size: 24px 24px;
  background-position: 12px 12px;
  overflow: hidden;
  touch-action: none;
`

const Presets = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[2]};
`

const PresetLabel = styled.span`
  font-size: ${({ theme }) => theme.font.size[14]};
  line-height: ${({ theme }) => theme.font.lineHeight[20]};
  color: ${({ theme }) => theme.color.textSecondary};
`

const PresetRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space[2]};
`

const ActionBar = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 96px;
  padding: 0 ${({ theme }) => theme.space[5]};
`

const PRESETS = ['현관', '방1', '주방', '욕실', '베란다']
const MIN_SIZE = 64
const clamp = (v, min, max) => Math.max(min, Math.min(max, v))

const navItems = [
  { key: 'home', label: '홈', icon: 'home' },
  { key: 'record', label: '기록', icon: 'record' },
  { key: 'add', label: '추가', icon: 'plus', fab: true },
  { key: 'me', label: '내 정보', icon: 'user' },
  { key: 'more', label: '더보기', icon: 'more' },
]

let nextId = 2

export default function FloorPlanEditor({ onBack, avatarSrc }) {
  const canvasRef = useRef(null)
  const [boxes, setBoxes] = useState([
    { id: 1, name: '현관', x: 22, y: 22, w: 120, h: 120 },
  ])
  const [selectedId, setSelectedId] = useState(1)

  const move = (id, dx, dy) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const maxW = canvas.clientWidth
    const maxH = canvas.clientHeight
    setBoxes((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              x: clamp(b.x + dx, 0, maxW - b.w),
              y: clamp(b.y + dy, 0, maxH - b.h),
            }
          : b
      )
    )
  }

  const resize = (id, dx, dy) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const maxW = canvas.clientWidth
    const maxH = canvas.clientHeight
    setBoxes((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              w: clamp(b.w + dx, MIN_SIZE, maxW - b.x),
              h: clamp(b.h + dy, MIN_SIZE, maxH - b.y),
            }
          : b
      )
    )
  }

  const remove = (id) => {
    setBoxes((prev) => prev.filter((b) => b.id !== id))
    setSelectedId((cur) => (cur === id ? null : cur))
  }

  const addRoom = (name) => {
    const id = nextId++
    // 새 박스는 약간씩 어긋나게 배치해 겹침을 줄임
    const offset = (boxes.length * 16) % 96
    setBoxes((prev) => [
      ...prev,
      { id, name, x: 22 + offset, y: 22 + offset, w: 100, h: 100 },
    ])
    setSelectedId(id)
  }

  return (
    <Screen>
      <TopAppBar title="집좀봐줘" onBack={onBack} avatarSrc={avatarSrc} avatarSide="right" />

      <Main>
        <Instructions>
          <Heading>우리 집의 구조를 만들어보세요</Heading>
          <SubText>상자를 드래그해서 배치할 수 있어요.</SubText>
        </Instructions>

        <Canvas ref={canvasRef} onPointerDown={() => setSelectedId(null)}>
          {boxes.map((b) => (
            <RoomBox
              key={b.id}
              box={b}
              selected={selectedId === b.id}
              onMove={move}
              onResize={resize}
              onDelete={remove}
              onSelect={setSelectedId}
            />
          ))}
        </Canvas>

        <Presets>
          <PresetLabel>공간 추가</PresetLabel>
          <PresetRow>
            {PRESETS.map((name) => (
              <Button
                key={name}
                variant="outline"
                size="sm"
                iconLeft="plus"
                onClick={() => addRoom(name)}
              >
                {name}
              </Button>
            ))}
          </PresetRow>
        </Presets>
      </Main>

      <ActionBar>
        <Button variant="primary" size="lg" fullWidth onClick={onBack}>
          등록 완료
        </Button>
      </ActionBar>

      <BottomNavBar items={navItems} activeKey="record" onChange={() => {}} />
    </Screen>
  )
}
