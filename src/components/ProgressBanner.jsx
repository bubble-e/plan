/* 집좀봐줘 — ProgressBanner
 * 홈 상단 네이비 배너. 진행 단계 + 진행바 + CTA 버튼.
 * props: subtitle, title, percent(0~100, "남은" 비율 기준 채움), ctaLabel, onCta
 */

import styled from 'styled-components'
import { Button } from './Button'

const Wrap = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[3]};
  background: ${({ theme }) => theme.color.bannerBg};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: ${({ theme }) => theme.space[5]};
  box-shadow: ${({ theme }) => theme.shadow.lg};
  overflow: hidden;
`

const Subtitle = styled.p`
  font-size: ${({ theme }) => theme.font.size[16]};
  line-height: ${({ theme }) => theme.font.lineHeight[24]};
  color: ${({ theme }) => theme.color.bannerSubtitle};
  opacity: 0.9;
`

const Title = styled.p`
  font-size: ${({ theme }) => theme.font.size[16]};
  line-height: ${({ theme }) => theme.font.lineHeight[24]};
  font-weight: ${({ theme }) => theme.font.weight.medium};
  color: ${({ theme }) => theme.color.textOnPrimary};
`

const Track = styled.div`
  height: 10px;
  border-radius: ${({ theme }) => theme.radius.full};
  background: ${({ theme }) => theme.color.progressTrack};
  overflow: hidden;
  margin: ${({ theme }) => `${theme.space[1]} 0 ${theme.space[2]}`};
`

const Fill = styled.div`
  height: 100%;
  width: ${({ $percent }) => `${$percent}%`};
  background: ${({ theme }) => theme.color.progressFill};
  border-radius: ${({ theme }) => theme.radius.full};
`

export function ProgressBanner({
  subtitle = '내 집 마련 준비 단계',
  title = '입주 완료까지 60% 남았어요!',
  percent = 57.74,
  ctaLabel = '체크리스트 계속하기',
  onCta,
}) {
  return (
    <Wrap>
      <div>
        <Subtitle>{subtitle}</Subtitle>
        <Title>{title}</Title>
      </div>
      <Track>
        <Fill $percent={percent} />
      </Track>
      <Button variant="onBanner" fullWidth iconRight="chevronRight" onClick={onCta}>
        {ctaLabel}
      </Button>
    </Wrap>
  )
}

export default ProgressBanner
