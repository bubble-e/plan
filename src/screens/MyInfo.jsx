/* 집좀봐줘 — 내 정보 (프로필 + 로그아웃)
 * 하단 네비 "내 정보" 진입. 로그인한 사용자 정보 표시 + 로그아웃.
 * props: user(Firebase User), onLogout(), onNavHome() */

import { useState } from 'react'
import styled from 'styled-components'
import { TopAppBar, BottomNavBar, Button, Card, Avatar } from '../components'
import { signOut } from '../lib/auth'

const Screen = styled.div`
  position: relative;
  width: 390px;
  min-height: 844px;
  margin: 24px auto;
  background: ${({ theme }) => theme.color.bgPage};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.lg};
  overflow: hidden;
`

const Main = styled.main`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[6]};
  padding: ${({ theme }) => `0 ${theme.space[5]} 112px`};
`

const Profile = styled(Card)`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[4]};
`

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`

const Name = styled.span`
  font-size: ${({ theme }) => theme.font.size[20]};
  line-height: ${({ theme }) => theme.font.lineHeight[28]};
  font-weight: ${({ theme }) => theme.font.weight.semibold};
  color: ${({ theme }) => theme.color.textPrimary};
`

const Email = styled.span`
  font-size: ${({ theme }) => theme.font.size[14]};
  line-height: ${({ theme }) => theme.font.lineHeight[20]};
  color: ${({ theme }) => theme.color.textTertiary};
`

const navItems = [
  { key: 'home', label: '홈', icon: 'home' },
  { key: 'record', label: '기록', icon: 'record' },
  { key: 'add', label: '추가', icon: 'plus', fab: true },
  { key: 'me', label: '내 정보', icon: 'user' },
  { key: 'more', label: '더보기', icon: 'more' },
]

export default function MyInfo({ user, onLogout, onNavHome }) {
  const [loading, setLoading] = useState(false)

  const logout = async () => {
    setLoading(true)
    try {
      await signOut()
      onLogout?.()
    } finally {
      setLoading(false)
    }
  }

  const name = user?.displayName || '사용자'
  const email = user?.email || ''

  return (
    <Screen>
      <TopAppBar title="내 정보" onBack={onNavHome} />

      <Main>
        <Profile $padding={5}>
          <Avatar src={user?.photoURL || undefined} size={64} />
          <Info>
            <Name>{name}</Name>
            <Email>{email}</Email>
          </Info>
        </Profile>

        <Button variant="primary" size="lg" fullWidth onClick={logout} disabled={loading}>
          {loading ? '로그아웃 중…' : '로그아웃'}
        </Button>
      </Main>

      <BottomNavBar
        items={navItems}
        activeKey="me"
        onChange={(key) => key === 'home' && onNavHome?.()}
      />
    </Screen>
  )
}
