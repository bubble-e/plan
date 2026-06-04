/* 집좀봐줘 — DefectListItem
 * 방 상세 화면의 하자 1건 행. 썸네일 + 제목/날짜 + 상태 배지 + 우측 화살표.
 * props: thumbnail, title, date, state(배지 텍스트), status('defect'|'done'), onClick
 */

import styled from 'styled-components'
import { StatusBadge } from './StatusBadge'
import { Icon } from './Icon'

const Row = styled.button`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[4]};
  width: 100%;
  text-align: left;
  padding: ${({ theme }) => theme.space[3]} 0;

  & + & {
    border-top: 1px solid ${({ theme }) => theme.color.borderDefault};
  }
`

const Thumb = styled.div`
  width: 48px;
  height: 48px;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.color.bgMuted};
  overflow: hidden;
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

const Info = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`

const Title = styled.span`
  font-size: ${({ theme }) => theme.font.size[16]};
  line-height: ${({ theme }) => theme.font.lineHeight[24]};
  font-weight: ${({ theme }) => theme.font.weight.medium};
  color: ${({ theme }) => theme.color.textPrimary};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

const Date = styled.span`
  font-size: ${({ theme }) => theme.font.size[12]};
  line-height: ${({ theme }) => theme.font.lineHeight[16]};
  color: ${({ theme }) => theme.color.textTertiary};
`

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]};
  color: ${({ theme }) => theme.color.textTertiary};
  flex-shrink: 0;
`

export function DefectListItem({ thumbnail, title, date, state, status = 'defect', onClick }) {
  return (
    <Row onClick={onClick}>
      <Thumb>{thumbnail && <img src={thumbnail} alt="" />}</Thumb>
      <Info>
        <Title>{title}</Title>
        <Date>{date}</Date>
      </Info>
      <Right>
        <StatusBadge variant={status} shape="square">
          {state}
        </StatusBadge>
        <Icon name="chevronRight" size={16} />
      </Right>
    </Row>
  )
}

export default DefectListItem
