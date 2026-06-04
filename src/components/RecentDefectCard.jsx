/* 집좀봐줘 — RecentDefectCard
 * 최근 기록된 하자 카드. 썸네일 + 제목/날짜 + 상태 배지.
 * props: thumbnail, title, date, statusLabel, status('defect'|'done')
 */

import styled from 'styled-components'
import { Card } from './Card'
import { StatusBadge } from './StatusBadge'

const Heading = styled.h3`
  font-size: ${({ theme }) => theme.font.size[16]};
  line-height: ${({ theme }) => theme.font.lineHeight[24]};
  font-weight: ${({ theme }) => theme.font.weight.medium};
  color: ${({ theme }) => theme.color.textPrimary};
  margin-bottom: ${({ theme }) => theme.space[4]};
`

const Row = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[4]};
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
`

const Title = styled.div`
  font-size: ${({ theme }) => theme.font.size[16]};
  line-height: ${({ theme }) => theme.font.lineHeight[24]};
  font-weight: ${({ theme }) => theme.font.weight.medium};
  color: ${({ theme }) => theme.color.textPrimary};
`

const Date = styled.div`
  font-size: ${({ theme }) => theme.font.size[12]};
  line-height: ${({ theme }) => theme.font.lineHeight[16]};
  color: ${({ theme }) => theme.color.textTertiary};
`

export function RecentDefectCard({
  thumbnail,
  title,
  date,
  statusLabel = '기록 완료',
  status = 'defect',
}) {
  return (
    <Card $padding={5} $shadow="sm">
      <Heading>최근 기록된 하자</Heading>
      <Row>
        <Thumb>{thumbnail && <img src={thumbnail} alt="" />}</Thumb>
        <Info>
          <Title>{title}</Title>
          <Date>{date}</Date>
        </Info>
        <StatusBadge variant={status} shape="square">
          {statusLabel}
        </StatusBadge>
      </Row>
    </Card>
  )
}

export default RecentDefectCard
