/* 집좀봐줘 — 인라인 SVG 아이콘 세트
 * 색상은 currentColor를 따르므로 styled-components의 color 토큰으로 제어합니다.
 * 사용 예) <Icon name="bell" size={16} /> */

const paths = {
  // 알림 벨
  bell: (
    <path
      d="M8 1.5a4 4 0 0 0-4 4v2.2c0 .5-.2 1-.5 1.4L2.4 10.4a.6.6 0 0 0 .5 1h10.2a.6.6 0 0 0 .5-1l-1.1-1.3a2.2 2.2 0 0 1-.5-1.4V5.5a4 4 0 0 0-4-4ZM6.5 12.5a1.5 1.5 0 0 0 3 0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  // 오른쪽 화살표
  chevronRight: (
    <path
      d="M5.5 3.5 10 8l-4.5 4.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  // 뒤로가기
  arrowLeft: (
    <path
      d="M10 3.5 5.5 8l4.5 4.5M5.5 8H13"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  // 홈
  home: (
    <path
      d="M2 6.5 8 2l6 4.5V13a1 1 0 0 1-1 1h-3v-4H6v4H3a1 1 0 0 1-1-1V6.5Z"
      fill="currentColor"
    />
  ),
  // 기록(문서+펜)
  record: (
    <path
      d="M3 2.5h6l3 3V13a.5.5 0 0 1-.5.5h-8A.5.5 0 0 1 3 13V2.5Zm5 0V5a.5.5 0 0 0 .5.5H11M5.5 8.5h5M5.5 11h3"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  // 추가(+)
  plus: (
    <path
      d="M8 3v10M3 8h10"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  ),
  // 사용자(내 정보)
  user: (
    <path
      d="M8 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm-4.5 5.5a4.5 4.5 0 0 1 9 0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  // 더보기(…)
  more: (
    <g fill="currentColor">
      <circle cx="3" cy="8" r="1.4" />
      <circle cx="8" cy="8" r="1.4" />
      <circle cx="13" cy="8" r="1.4" />
    </g>
  ),
  // 체크
  check: (
    <path
      d="M3.5 8.5 6.5 11.5 12.5 4.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  // 닫기/삭제(×)
  close: (
    <path
      d="M4 4l8 8M12 4l-8 8"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  ),
  // 리사이즈 핸들(↘)
  resize: (
    <path
      d="M11 5v6H5M11 11 5 5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
}

export function Icon({ name, size = 16, color, style, ...rest }) {
  const path = paths[name]
  if (!path) return null
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      role="img"
      aria-hidden="true"
      style={{ display: 'block', color, ...style }}
      {...rest}
    >
      {path}
    </svg>
  )
}

export default Icon
