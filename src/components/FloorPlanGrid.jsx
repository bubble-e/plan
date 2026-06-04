/* 집좀봐줘 — FloorPlanGrid + RoomCell
 * 우리 집 현황 2D 평면도. 6열 × 4행 그리드에 방을 배치하고,
 * 각 방의 하자/완료 상태 배지를 표시합니다. 선택된 방은 네이비 테두리로 강조.
 *
 * rooms: [{ id, name, col(grid-column), row(grid-row), status:'defect'|'done', badge }]
 */

import styled, { css } from 'styled-components'
import { StatusBadge } from './StatusBadge'

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  grid-template-rows: repeat(4, minmax(0, 1fr));
  gap: ${({ theme }) => theme.space[2]};
  height: 256px;
  width: 100%;
`

const Cell = styled.button`
  grid-column: ${({ $col }) => $col};
  grid-row: ${({ $row }) => $row};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space[1]};
  background: ${({ theme }) => theme.color.roomCellBg};
  border: 2px solid ${({ theme }) => theme.color.roomCellBorder};
  border-radius: ${({ theme }) => theme.radius.md};
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  ${({ $active, theme }) =>
    $active &&
    css`
      border-color: ${theme.color.roomActiveBorder};
      box-shadow: ${theme.shadow.md};
    `}

  &:hover {
    border-color: ${({ theme }) => theme.color.roomActiveBorder};
  }
`

const RoomName = styled.span`
  font-size: ${({ theme }) => theme.font.size[16]};
  line-height: ${({ theme }) => theme.font.lineHeight[24]};
  font-weight: ${({ theme }) => theme.font.weight.medium};
  color: ${({ theme, $active }) =>
    $active ? theme.color.primary : theme.color.textSecondary};
`

export function FloorPlanGrid({ rooms, activeId, onSelect }) {
  return (
    <Grid>
      {rooms.map((room) => {
        const active = room.id === activeId
        return (
          <Cell
            key={room.id}
            $col={room.col}
            $row={room.row}
            $active={active}
            onClick={() => onSelect?.(room.id)}
          >
            <RoomName $active={active}>{room.name}</RoomName>
            {room.badge && (
              <StatusBadge variant={room.status}>{room.badge}</StatusBadge>
            )}
          </Cell>
        )
      })}
    </Grid>
  )
}

export default FloorPlanGrid
