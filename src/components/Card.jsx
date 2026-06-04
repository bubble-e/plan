/* 집좀봐줘 — Card
 * 흰 배경 + 테두리 + 그림자의 표면(surface) 컨테이너.
 * Figma의 "Background+Border+Shadow" / "Recent Activity Card" 패턴.
 * props: padding(토큰 키 또는 CSS 값), radius('lg'|'xl'), shadow('card'|'sm'|'none')
 */

import styled from 'styled-components'

const resolveSpace = (theme, v) => {
  if (v == null) return theme.space[5]
  return theme.space[v] ?? v
}

export const Card = styled.div`
  background: ${({ theme }) => theme.color.bgSurface};
  border: 1px solid ${({ theme }) => theme.color.borderDefault};
  border-radius: ${({ theme, $radius = 'xl' }) => theme.radius[$radius]};
  box-shadow: ${({ theme, $shadow = 'card' }) =>
    $shadow === 'none' ? 'none' : theme.shadow[$shadow]};
  padding: ${({ theme, $padding }) => resolveSpace(theme, $padding)};
`

export default Card
