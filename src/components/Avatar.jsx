/* 집좀봐줘 — Avatar
 * 원형 프로필 이미지. 이미지가 없으면 user 아이콘 placeholder.
 * Figma의 "Background+Border" (40px 원형) 패턴.
 */

import styled from 'styled-components'
import { Icon } from './Icon'

const Wrap = styled.div`
  width: ${({ $size }) => `${$size}px`};
  height: ${({ $size }) => `${$size}px`};
  border-radius: ${({ theme }) => theme.radius.full};
  background: ${({ theme }) => theme.color.bgMuted};
  border: 1px solid ${({ theme }) => theme.color.borderStrong};
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.color.textTertiary};
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

export function Avatar({ src, alt = '', size = 40, ...rest }) {
  return (
    <Wrap $size={size} {...rest}>
      {src ? <img src={src} alt={alt} /> : <Icon name="user" size={Math.round(size * 0.5)} />}
    </Wrap>
  )
}

export default Avatar
