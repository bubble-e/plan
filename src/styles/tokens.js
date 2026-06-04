/* 집좀봐줘 — Design Tokens (JS)
 * Figma 파일(YahCoZgN0qV0nIzi1nWkNv)에서 추출한 토큰의 소스 오브 트루스입니다.
 * 같은 값이 CSS 변수로도 필요하면 tokens.css를 참조하세요. (두 파일은 동일한 값을 유지)
 * 3계층: primitive → semantic → component */

/* ─────────────────────────────────────────────────────────
 * 1. PRIMITIVE — 원시값 (의미 없이 값 자체)
 * ───────────────────────────────────────────────────────── */
export const primitive = {
  color: {
    white: '#ffffff',

    // Brand navy
    navy900: '#00288e', // 로고 · FAB · 주요 버튼 · 활성 방 테두리
    blue800: '#1e40af', // 진행 배너 배경
    blue400: '#60a5fa', // 편집 박스 테두리
    blue200: '#a8b8ff', // 배너 보조 텍스트
    blue100: '#dbeafe', // 편집 박스 배경

    // Accent orange
    orange500: '#fea619', // 진행바 · 활성 nav 배경 · 가이드 라벨
    orange900: '#684000', // 활성 nav 텍스트

    // Status - defect (red)
    red600: '#ba1a1a', // 삭제 핸들
    red100: '#ffdad6', // 하자 배지 배경
    red900: '#93000a', // 하자 배지 텍스트

    // Status - done (green)
    green300: '#4edea3', // 완료 배지 배경
    green900: '#005236', // 완료 배지 텍스트

    // Gray scale
    gray50: '#f7f9fb', // 페이지/헤더 배경
    gray100: '#f2f4f6', // 방 셀 · 캔버스 배경
    gray200: '#eceef0', // 아바타/썸네일 배경 · 카드 테두리
    gray300: '#e0e3e5', // 방 셀 테두리
    gray400: '#c4c5d5', // 강조 테두리 · pill · 점선 캔버스
    gray600: '#757684', // 보조(muted) 텍스트 · 리사이즈 핸들
    gray700: '#444653', // 보조 텍스트 · nav 비활성
    gray900: '#191c1e', // 기본 텍스트
  },

  font: {
    family: "'Pretendard', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    weight: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    size: {
      10: '10px',
      12: '12px',
      14: '14px',
      16: '16px',
      17: '17px',
      20: '20px',
    },
    lineHeight: {
      15: '15px',
      16: '16px',
      20: '20px',
      24: '24px',
      25: '25px',
      28: '28px',
    },
    letterSpacing: {
      tight: '-0.1px',
      normal: '0',
    },
  },

  space: {
    0: '0',
    1: '4px',
    2: '8px',
    3: '12px',
    4: '16px',
    5: '20px',
    6: '24px',
    8: '32px',
    10: '40px',
    12: '48px',
  },

  radius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    full: '9999px',
  },

  shadow: {
    sm: '0px 1px 2px rgba(0, 0, 0, 0.05)',
    card: '0px 4px 6px rgba(15, 23, 42, 0.05)',
    md: '0px 4px 6px -1px rgba(0, 0, 0, 0.1), 0px 2px 4px -2px rgba(0, 0, 0, 0.1)',
    lg: '0px 10px 15px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -4px rgba(0, 0, 0, 0.1)',
  },
}

/* ─────────────────────────────────────────────────────────
 * 2. SEMANTIC — 용도 기반 (primitive 참조)
 * ───────────────────────────────────────────────────────── */
const c = primitive.color

export const semantic = {
  color: {
    primary: c.navy900,
    primaryBanner: c.blue800,
    accent: c.orange500,
    danger: c.red600,

    bgPage: c.gray50,
    bgSurface: c.white,
    bgSubtle: c.gray100,
    bgMuted: c.gray200,

    textPrimary: c.gray900,
    textSecondary: c.gray700,
    textTertiary: c.gray600,
    textOnPrimary: c.white,
    textLink: c.navy900,

    borderDefault: c.gray200,
    borderStrong: c.gray400,
    borderRoom: c.gray300,

    statusDefectBg: c.red100,
    statusDefectText: c.red900,
    statusDoneBg: c.green300,
    statusDoneText: c.green900,
  },

  text: {
    heading1: {
      fontFamily: primitive.font.family,
      fontWeight: primitive.font.weight.semibold,
      fontSize: primitive.font.size[20],
      lineHeight: primitive.font.lineHeight[28],
      letterSpacing: primitive.font.letterSpacing.normal,
    },
    heading2: {
      fontFamily: primitive.font.family,
      fontWeight: primitive.font.weight.medium,
      fontSize: primitive.font.size[20],
      lineHeight: primitive.font.lineHeight[28],
      letterSpacing: primitive.font.letterSpacing.normal,
    },
    heading3: {
      fontFamily: primitive.font.family,
      fontWeight: primitive.font.weight.medium,
      fontSize: primitive.font.size[16],
      lineHeight: primitive.font.lineHeight[24],
      letterSpacing: primitive.font.letterSpacing.normal,
    },
    heading4: {
      fontFamily: primitive.font.family,
      fontWeight: primitive.font.weight.medium,
      fontSize: primitive.font.size[16],
      lineHeight: primitive.font.lineHeight[20],
      letterSpacing: primitive.font.letterSpacing.normal,
    },
    body: {
      fontFamily: primitive.font.family,
      fontWeight: primitive.font.weight.regular,
      fontSize: primitive.font.size[17],
      lineHeight: primitive.font.lineHeight[25],
      letterSpacing: primitive.font.letterSpacing.tight,
    },
    bodyMd: {
      fontFamily: primitive.font.family,
      fontWeight: primitive.font.weight.medium,
      fontSize: primitive.font.size[16],
      lineHeight: primitive.font.lineHeight[24],
      letterSpacing: primitive.font.letterSpacing.normal,
    },
    label: {
      fontFamily: primitive.font.family,
      fontWeight: primitive.font.weight.medium,
      fontSize: primitive.font.size[14],
      lineHeight: primitive.font.lineHeight[20],
      letterSpacing: primitive.font.letterSpacing.normal,
    },
    caption: {
      fontFamily: primitive.font.family,
      fontWeight: primitive.font.weight.medium,
      fontSize: primitive.font.size[12],
      lineHeight: primitive.font.lineHeight[16],
      letterSpacing: primitive.font.letterSpacing.normal,
    },
    badge: {
      fontFamily: primitive.font.family,
      fontWeight: primitive.font.weight.medium,
      fontSize: primitive.font.size[10],
      lineHeight: primitive.font.lineHeight[15],
      letterSpacing: primitive.font.letterSpacing.normal,
    },
    overline: {
      fontFamily: primitive.font.family,
      fontWeight: primitive.font.weight.bold,
      fontSize: primitive.font.size[10],
      lineHeight: primitive.font.lineHeight[15],
      letterSpacing: primitive.font.letterSpacing.normal,
      textTransform: 'uppercase',
    },
  },
}

/* ─────────────────────────────────────────────────────────
 * 3. COMPONENT — 컴포넌트 전용 (semantic/primitive 참조)
 * ───────────────────────────────────────────────────────── */
const s = semantic.color

export const component = {
  buttonPrimaryBg: s.primary,
  buttonPrimaryText: s.textOnPrimary,

  navActiveBg: s.accent,
  navActiveText: c.orange900,
  navInactiveText: c.gray700,
  fabBg: s.primary,

  progressTrack: 'rgba(255, 255, 255, 0.2)',
  progressFill: s.accent,

  bannerBg: s.primaryBanner,
  bannerSubtitle: c.blue200,

  roomboxBg: c.blue100,
  roomboxBorder: c.blue400,
  roomCellBg: c.gray100,
  roomCellBorder: c.borderRoom,
  roomActiveBorder: s.primary,

  deleteHandleBg: c.red600,
  resizeHandleBg: c.gray600,
  canvasBg: c.gray100,
  canvasBorder: c.gray400,
}

export const tokens = { primitive, semantic, component }
export default tokens
