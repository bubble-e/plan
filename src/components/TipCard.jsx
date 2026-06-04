/* 집좀봐줘 — TipCard
 * 전문가 가이드 카드. 배경 사진 위 하단 그라데이션 + 카테고리 라벨 + 제목.
 * 260×180, 가로 스크롤 리스트에서 사용.
 * props: image, category(대문자 라벨), title
 */

import styled from 'styled-components'
import { textStyle } from '../styles/typography'

const Card = styled.article`
  position: relative;
  flex-shrink: 0;
  width: 260px;
  height: 180px;
  border-radius: ${({ theme }) => theme.radius.xl};
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadow.sm};
`

const Bg = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
`

const Overlay = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.space[1]};
  padding: ${({ theme }) => theme.space[4]};
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.8) 0%,
    rgba(0, 0, 0, 0.2) 50%,
    rgba(0, 0, 0, 0) 100%
  );
`

const Category = styled.span`
  ${textStyle('overline')};
  color: ${({ theme }) => theme.color.accent};
`

const Title = styled.h4`
  ${textStyle('heading4')};
  color: ${({ theme }) => theme.color.textOnPrimary};
`

export function TipCard({ image, category, title }) {
  return (
    <Card>
      {image && <Bg src={image} alt="" />}
      <Overlay>
        <Category>{category}</Category>
        <Title>{title}</Title>
      </Overlay>
    </Card>
  )
}

export default TipCard
