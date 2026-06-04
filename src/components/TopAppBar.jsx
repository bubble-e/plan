/* 집좀봐줘 — TopAppBar
 * 두 가지 형태를 모두 지원:
 *  - 홈: [아바타 + 타이틀] ........ [알림 벨]
 *  - 편집: [뒤로가기 + 타이틀] .... [아바타]
 * props:
 *  - title         : 가운데/왼쪽 타이틀 텍스트
 *  - onBack        : 있으면 좌측에 뒤로가기 버튼
 *  - avatarSrc     : 아바타 이미지
 *  - avatarSide    : 'left' | 'right' (기본 left=홈, 편집은 right)
 *  - action        : 우측 커스텀 노드 (예: 벨 버튼). avatarSide='right'면 무시되고 아바타 표시
 */

import styled from 'styled-components'
import { textStyle } from '../styles/typography'
import { Avatar } from './Avatar'
import { Icon } from './Icon'

const Bar = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: ${({ theme }) => `${theme.space[4]} ${theme.space[5]}`};
  background: ${({ theme }) => theme.color.bgPage};
`

const Left = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[3]};
`

const Title = styled.h1`
  ${textStyle('heading1')};
  color: ${({ theme }) => theme.color.primary};
`

const IconButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: ${({ theme }) => theme.radius.full};
  color: ${({ theme }) => theme.color.textPrimary};

  &:hover {
    background: ${({ theme }) => theme.color.bgSubtle};
  }
`

export function TopAppBar({
  title,
  onBack,
  avatarSrc,
  avatarSide = 'left',
  action,
  ...rest
}) {
  return (
    <Bar {...rest}>
      <Left>
        {onBack && (
          <IconButton onClick={onBack} aria-label="뒤로가기">
            <Icon name="arrowLeft" size={16} />
          </IconButton>
        )}
        {avatarSide === 'left' && !onBack && <Avatar src={avatarSrc} size={40} />}
        <Title>{title}</Title>
      </Left>

      {avatarSide === 'right' ? (
        <Avatar src={avatarSrc} size={40} />
      ) : (
        action ?? null
      )}
    </Bar>
  )
}

export default TopAppBar
