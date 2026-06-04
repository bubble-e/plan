/* 집좀봐줘 — BottomNavBar
 * 하단 고정 네비게이션. 가운데 ＋ 항목은 네이비 원형 FAB로 렌더됩니다.
 * 활성 항목은 오렌지 pill 배경 + 오렌지 계열 텍스트.
 *
 * items: [{ key, label, icon, fab?: boolean }]
 * activeKey: 현재 활성 항목 key
 * onChange(key): 항목 클릭 콜백
 */

import styled, { css } from 'styled-components'
import { textStyle } from '../styles/typography'
import { Icon } from './Icon'

const Bar = styled.nav`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 0 ${({ theme }) => theme.space[5]};
  background: ${({ theme }) => theme.color.bgSurface};
  border-top-left-radius: ${({ theme }) => theme.radius.lg};
  border-top-right-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.lg};
`

const Item = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space[1]};
  padding: ${({ theme }) => theme.space[2]};
  border-radius: ${({ theme }) => theme.radius.xl};
  color: ${({ theme }) => theme.color.navInactiveText};

  ${({ $active, theme }) =>
    $active &&
    css`
      background: ${theme.color.navActiveBg};
      color: ${theme.color.navActiveText};
      padding: ${theme.space[1]} ${theme.space[4]};
    `}
`

const Label = styled.span`
  ${textStyle('caption')};
  color: inherit;
`

const Fab = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: ${({ theme }) => theme.radius.full};
  background: ${({ theme }) => theme.color.fabBg};
  color: ${({ theme }) => theme.color.textOnPrimary};
  box-shadow: ${({ theme }) => theme.shadow.lg};
`

export function BottomNavBar({ items, activeKey, onChange, ...rest }) {
  return (
    <Bar {...rest}>
      {items.map((it) =>
        it.fab ? (
          <Fab key={it.key} onClick={() => onChange?.(it.key)} aria-label={it.label}>
            <Icon name={it.icon} size={24} />
          </Fab>
        ) : (
          <Item
            key={it.key}
            $active={activeKey === it.key}
            onClick={() => onChange?.(it.key)}
          >
            <Icon name={it.icon} size={18} />
            <Label>{it.label}</Label>
          </Item>
        )
      )}
    </Bar>
  )
}

export default BottomNavBar
