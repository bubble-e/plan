/* 집좀봐줘 — RoomBox (평면도 편집기용)
 * 캔버스 위에서 드래그로 이동 / 우하단 핸들로 리사이즈 / 우상단 핸들로 삭제.
 * 좌표·크기는 부모(편집기)가 소유하고, 본 컴포넌트는 포인터 제스처를 델타로 통지합니다.
 *
 * props: box{ id, name, x, y, w, h }, selected,
 *        onMove(id, dx, dy), onResize(id, dx, dy), onDelete(id), onSelect(id)
 */

import styled from 'styled-components'
import { Icon } from './Icon'

const Box = styled.div`
  position: absolute;
  left: ${({ $x }) => `${$x}px`};
  top: ${({ $y }) => `${$y}px`};
  width: ${({ $w }) => `${$w}px`};
  height: ${({ $h }) => `${$h}px`};
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.color.roomboxBg};
  border: 2px solid ${({ theme }) => theme.color.roomboxBorder};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme, $selected }) => ($selected ? theme.shadow.md : 'none')};
  touch-action: none;
  cursor: grab;
  user-select: none;

  &:active {
    cursor: grabbing;
  }
`

const Label = styled.span`
  font-size: ${({ theme }) => theme.font.size[14]};
  line-height: ${({ theme }) => theme.font.lineHeight[20]};
  font-weight: ${({ theme }) => theme.font.weight.medium};
  color: ${({ theme }) => theme.color.textPrimary};
  pointer-events: none;
`

const DeleteHandle = styled.button`
  position: absolute;
  top: -8px;
  right: -8px;
  width: 24px;
  height: 24px;
  border-radius: ${({ theme }) => theme.radius.full};
  background: ${({ theme }) => theme.color.deleteHandleBg};
  color: ${({ theme }) => theme.color.textOnPrimary};
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: ${({ theme }) => theme.shadow.md};
`

const ResizeHandle = styled.div`
  position: absolute;
  bottom: -4px;
  right: -4px;
  width: 16px;
  height: 16px;
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.color.resizeHandleBg};
  color: ${({ theme }) => theme.color.bgSurface};
  opacity: 0.5;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: nwse-resize;
  touch-action: none;
`

export function RoomBox({ box, selected, onMove, onResize, onDelete, onSelect }) {
  const startDrag = (e) => {
    if (e.button != null && e.button !== 0) return
    e.stopPropagation()
    onSelect?.(box.id)
    const startX = e.clientX
    const startY = e.clientY
    let prevX = startX
    let prevY = startY

    const move = (ev) => {
      onMove?.(box.id, ev.clientX - prevX, ev.clientY - prevY)
      prevX = ev.clientX
      prevY = ev.clientY
    }
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  const startResize = (e) => {
    e.stopPropagation()
    let prevX = e.clientX
    let prevY = e.clientY

    const move = (ev) => {
      onResize?.(box.id, ev.clientX - prevX, ev.clientY - prevY)
      prevX = ev.clientX
      prevY = ev.clientY
    }
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  return (
    <Box
      $x={box.x}
      $y={box.y}
      $w={box.w}
      $h={box.h}
      $selected={selected}
      onPointerDown={startDrag}
    >
      <Label>{box.name}</Label>
      <DeleteHandle
        aria-label={`${box.name} 삭제`}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation()
          onDelete?.(box.id)
        }}
      >
        <Icon name="close" size={10} />
      </DeleteHandle>
      <ResizeHandle onPointerDown={startResize}>
        <Icon name="resize" size={8} />
      </ResizeHandle>
    </Box>
  )
}

export default RoomBox
