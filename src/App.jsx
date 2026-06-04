/* 집좀봐줘 — 앱 엔트리 (간단한 화면 라우터 + Firebase 인증)
 * 인증은 Firebase Auth 세션(onAuthStateChanged)으로 판단합니다.
 *
 * login      : 로그인 (Firebase Auth)
 * signup     : 회원가입 (Firebase Auth + Firestore users)
 * home       : 홈 대시보드 (Figma 47:454)
 * editor     : 평면도 편집기 (Figma 47:589)
 * roomDetail : 방 상세 / 하자 내역 (자체 설계) */

import { useEffect, useState } from 'react'
import LoginScreen from './screens/LoginScreen'
import SignUpScreen from './screens/SignUpScreen'
import HomeDashboard from './screens/HomeDashboard'
import FloorPlanEditor from './screens/FloorPlanEditor'
import RoomDetail from './screens/RoomDetail'
import MyInfo from './screens/MyInfo'
import AddRepair from './screens/AddRepair'
import { onAuthStateChanged } from './lib/auth'
import { isFirebaseConfigured } from './lib/firebase'
import avatarImg from './assets/figma/avatar.png'

export default function App() {
  const [user, setUser] = useState(null)
  const [authReady, setAuthReady] = useState(false)
  const [authScreen, setAuthScreen] = useState('login') // 'login' | 'signup'
  const [screen, setScreen] = useState('home')
  const [roomId, setRoomId] = useState(null)

  // Firebase 로그인 세션 구독 (새로고침해도 유지)
  useEffect(() => {
    if (!isFirebaseConfigured) {
      // 설정 전: 로그인 화면을 보여주되 인증 기능은 비활성
      setAuthReady(true)
      return
    }
    const unsub = onAuthStateChanged((u) => {
      setUser(u)
      setAuthReady(true)
    })
    return unsub
  }, [])

  const goHome = () => setScreen('home')

  // 인증 상태 확인 전에는 깜빡임 방지를 위해 아무것도 렌더하지 않음
  if (!authReady) return null

  if (!user) {
    if (authScreen === 'signup') {
      return <SignUpScreen onBack={() => setAuthScreen('login')} />
    }
    return <LoginScreen onSignUp={() => setAuthScreen('signup')} />
  }

  if (screen === 'editor') {
    return <FloorPlanEditor onBack={goHome} avatarSrc={avatarImg} />
  }

  if (screen === 'roomDetail') {
    return (
      <RoomDetail roomId={roomId} onBack={goHome} onAddDefect={() => setScreen('addRepair')} />
    )
  }

  if (screen === 'addRepair') {
    return <AddRepair defaultRoomId={roomId} onBack={goHome} onSaved={goHome} />
  }

  if (screen === 'myinfo') {
    return <MyInfo user={user} onNavHome={goHome} onLogout={goHome} />
  }

  return (
    <HomeDashboard
      onOpenEditor={() => setScreen('editor')}
      onOpenAddRepair={() => {
        setRoomId(null)
        setScreen('addRepair')
      }}
      onSelectRoom={(id) => {
        setRoomId(id)
        setScreen('roomDetail')
      }}
      onOpenMyInfo={() => setScreen('myinfo')}
    />
  )
}
