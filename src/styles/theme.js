/* 집좀봐줘 — styled-components 테마
 * tokens.js를 소스로 styled-components <ThemeProvider> 에 주입할 테마 객체를 구성합니다.
 * 사용 예) const Btn = styled.button`background: ${({ theme }) => theme.color.primary};` */

import { primitive, semantic, component } from './tokens'

export const theme = {
  color: {
    ...semantic.color,
    // 컴포넌트 전용 토큰도 한 네임스페이스에서 접근 가능하도록 포함
    ...component,
    // 필요 시 원시 팔레트 직접 접근
    palette: primitive.color,
  },
  text: semantic.text,
  font: primitive.font,
  space: primitive.space,
  radius: primitive.radius,
  shadow: primitive.shadow,
}

export default theme
