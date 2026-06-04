/* 집좀봐줘 — SectionHeader
 * 섹션 제목 + 우측 보조 텍스트/액션.
 * 예) "우리 집 현황" ── "총 하자 5건 발견"
 *     "전문가 가이드" ── "전체보기"(링크)
 * props: title, meta(우측 회색 텍스트), actionLabel/onAction(우측 링크 버튼)
 */

import styled from 'styled-components'
import { textStyle } from '../styles/typography'
import { Button } from './Button'

const Wrap = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  width: 100%;
`

const Title = styled.h3`
  ${textStyle('heading3')};
  color: ${({ theme }) => theme.color.textPrimary};
`

const Meta = styled.span`
  ${textStyle('caption')};
  color: ${({ theme }) => theme.color.textTertiary};
`

export function SectionHeader({ title, meta, actionLabel, onAction }) {
  return (
    <Wrap>
      <Title>{title}</Title>
      {meta && <Meta>{meta}</Meta>}
      {actionLabel && (
        <Button variant="text" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </Wrap>
  )
}

export default SectionHeader
