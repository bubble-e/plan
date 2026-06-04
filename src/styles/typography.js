/* 집좀봐줘 — 타이포 스타일 헬퍼
 * theme.text의 시멘틱 스타일을 styled-components css 블록으로 변환합니다.
 * 사용 예) ${textStyle('heading1')} */

import { css } from 'styled-components'

export const textStyle = (name) => ({ theme }) => {
  const t = theme.text[name]
  if (!t) return ''
  return css`
    font-family: ${t.fontFamily};
    font-weight: ${t.fontWeight};
    font-size: ${t.fontSize};
    line-height: ${t.lineHeight};
    letter-spacing: ${t.letterSpacing};
    ${t.textTransform ? `text-transform: ${t.textTransform};` : ''}
  `
}

export default textStyle
