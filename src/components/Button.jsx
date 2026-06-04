/* 집좀봐줘 — Button
 * variants:
 *  - primary  : 네이비 배경 + 흰 텍스트 (등록 완료 등 주요 액션)
 *  - onBanner : 흰 배경 + 네이비 텍스트 (배너 위 "체크리스트 계속하기")
 *  - outline  : 테두리 pill (공간 추가 프리셋)
 *  - text     : 텍스트 링크 (전체보기)
 * sizes: sm | md | lg
 */

import styled, { css } from 'styled-components'
import { textStyle } from '../styles/typography'
import { Icon } from './Icon'

const sizeStyles = {
  sm: css`
    padding: ${({ theme }) => `${theme.space[1]} ${theme.space[3]}`};
    border-radius: ${({ theme }) => theme.radius.full};
    ${textStyle('label')};
  `,
  md: css`
    height: 48px;
    padding: ${({ theme }) => `0 ${theme.space[4]}`};
    border-radius: ${({ theme }) => theme.radius.md};
    ${textStyle('body')};
  `,
  lg: css`
    padding: ${({ theme }) => `${theme.space[4]} ${theme.space[4]}`};
    border-radius: ${({ theme }) => theme.radius.lg};
    ${textStyle('heading2')};
  `,
}

const variantStyles = {
  primary: css`
    background: ${({ theme }) => theme.color.buttonPrimaryBg};
    color: ${({ theme }) => theme.color.buttonPrimaryText};
    box-shadow: ${({ theme }) => theme.shadow.lg};
  `,
  onBanner: css`
    background: ${({ theme }) => theme.color.bgSurface};
    color: ${({ theme }) => theme.color.primary};
  `,
  outline: css`
    background: transparent;
    color: ${({ theme }) => theme.color.textPrimary};
    border: 2px solid ${({ theme }) => theme.color.borderStrong};
  `,
  text: css`
    background: transparent;
    color: ${({ theme }) => theme.color.textLink};
    padding: 0;
    height: auto;
  `,
}

const StyledButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space[2]};
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};
  white-space: nowrap;
  transition: filter 0.15s ease, background 0.15s ease;

  ${({ $size }) => sizeStyles[$size]};
  ${({ $variant }) => variantStyles[$variant]};

  &:hover:not(:disabled) {
    filter: brightness(0.97);
  }
  &:active:not(:disabled) {
    filter: brightness(0.93);
  }
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  iconRight,
  iconLeft,
  ...rest
}) {
  return (
    <StyledButton $variant={variant} $size={size} $fullWidth={fullWidth} {...rest}>
      {iconLeft && <Icon name={iconLeft} size={size === 'sm' ? 14 : 16} />}
      {children}
      {iconRight && <Icon name={iconRight} size={size === 'sm' ? 13 : 16} />}
    </StyledButton>
  )
}

export default Button
