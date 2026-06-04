/* 집좀봐줘 — 전역 스타일
 * 리셋 + Pretendard 폰트 + 토큰 기반 기본 타이포/배경을 적용합니다.
 * tokens.css의 CSS 변수와 theme.js를 함께 사용할 수 있습니다. */

import { createGlobalStyle } from 'styled-components'

/* Pretendard 웹폰트는 index.html 의 <link> 로 로드합니다.
 * (createGlobalStyle 안에서 @import 는 styled-components 가 권장하지 않음) */
export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }

  html, body {
    margin: 0;
    padding: 0;
  }

  body {
    font-family: ${({ theme }) => theme.font.family};
    font-weight: ${({ theme }) => theme.font.weight.regular};
    font-size: ${({ theme }) => theme.font.size[16]};
    line-height: ${({ theme }) => theme.font.lineHeight[24]};
    color: ${({ theme }) => theme.color.textPrimary};
    background: ${({ theme }) => theme.color.bgPage};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  h1, h2, h3, h4, h5, h6, p, figure {
    margin: 0;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button {
    font-family: inherit;
    cursor: pointer;
    border: none;
    background: none;
    padding: 0;
  }

  ul, ol {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  img {
    display: block;
    max-width: 100%;
  }
`

export default GlobalStyle
