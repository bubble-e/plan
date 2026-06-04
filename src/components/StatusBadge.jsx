/* 집좀봐줘 — StatusBadge
 * 방 상태/기록 상태를 나타내는 작은 배지.
 * variants:
 *  - defect : 하자 (연빨강 배경 + 진빨강 텍스트)  예) "하자 2건"
 *  - done   : 완료 (민트 배경 + 진초록 텍스트)     예) "완료"
 * shape: pill(기본) | square (최근 기록 카드의 "기록 완료")
 */

import styled, { css } from 'styled-components'
import { textStyle } from '../styles/typography'

const variantStyles = {
  defect: css`
    background: ${({ theme }) => theme.color.statusDefectBg};
    color: ${({ theme }) => theme.color.statusDefectText};
  `,
  done: css`
    background: ${({ theme }) => theme.color.statusDoneBg};
    color: ${({ theme }) => theme.color.statusDoneText};
  `,
}

const StyledBadge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: ${({ theme, $shape }) =>
    $shape === 'square' ? `${theme.space[1]} ${theme.space[2]}` : `2px ${theme.space[2]}`};
  border-radius: ${({ theme, $shape }) =>
    $shape === 'square' ? theme.radius.sm : theme.radius.full};
  ${textStyle('badge')};
  ${({ $variant }) => variantStyles[$variant]};
`

export function StatusBadge({ children, variant = 'defect', shape = 'pill', ...rest }) {
  return (
    <StyledBadge $variant={variant} $shape={shape} {...rest}>
      {children}
    </StyledBadge>
  )
}

export default StatusBadge
