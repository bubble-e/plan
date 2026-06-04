/* 집좀봐줘 — 로그인 (디자인 시스템 기반 자체 설계)
 * 브랜드 로고 + 이메일/비밀번호 입력 + 로그인 + 카카오 + 회원가입.
 * props: onLogin() */

import { useState } from 'react'
import styled from 'styled-components'
import { Button, TextField, Icon } from '../components'
import { signIn, authErrorMessage } from '../lib/auth'

const Screen = styled.div`
  position: relative;
  width: 390px;
  min-height: 844px;
  margin: 24px auto;
  background: ${({ theme }) => theme.color.bgPage};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.lg};
  overflow: hidden;
  display: flex;
  flex-direction: column;
`

const Body = styled.form`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: ${({ theme }) => `${theme.space[12]} ${theme.space[5]} ${theme.space[6]}`};
`

const Brand = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.space[4]};
  margin-top: ${({ theme }) => theme.space[10]};
  margin-bottom: ${({ theme }) => theme.space[12]};
`

const LogoMark = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 72px;
  height: 72px;
  border-radius: ${({ theme }) => theme.radius.xl};
  background: ${({ theme }) => theme.color.primary};
  color: ${({ theme }) => theme.color.textOnPrimary};
  box-shadow: ${({ theme }) => theme.shadow.lg};
`

const AppName = styled.h1`
  font-size: 28px;
  line-height: 1.2;
  font-weight: ${({ theme }) => theme.font.weight.bold};
  color: ${({ theme }) => theme.color.primary};
`

const Tagline = styled.p`
  font-size: ${({ theme }) => theme.font.size[14]};
  line-height: ${({ theme }) => theme.font.lineHeight[20]};
  color: ${({ theme }) => theme.color.textTertiary};
  text-align: center;
`

const Fields = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[4]};
`

const Forgot = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${({ theme }) => theme.space[2]};
`

const Actions = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[3]};
  margin-top: ${({ theme }) => theme.space[6]};
`

const Divider = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[3]};
  margin: ${({ theme }) => theme.space[5]} 0;
  color: ${({ theme }) => theme.color.textTertiary};
  font-size: ${({ theme }) => theme.font.size[12]};

  &::before,
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: ${({ theme }) => theme.color.borderDefault};
  }
`

const KakaoButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space[2]};
  width: 100%;
  height: 52px;
  border-radius: ${({ theme }) => theme.radius.md};
  background: #fee500;
  color: #191600;
  font-family: ${({ theme }) => theme.font.family};
  font-size: ${({ theme }) => theme.font.size[16]};
  font-weight: ${({ theme }) => theme.font.weight.medium};

  &:hover {
    filter: brightness(0.97);
  }
`

const ErrorText = styled.p`
  font-size: ${({ theme }) => theme.font.size[12]};
  line-height: ${({ theme }) => theme.font.lineHeight[16]};
  color: ${({ theme }) => theme.color.danger};
  margin-top: ${({ theme }) => theme.space[2]};
`

const Footer = styled.div`
  display: flex;
  justify-content: center;
  gap: ${({ theme }) => theme.space[2]};
  margin-top: auto;
  padding-top: ${({ theme }) => theme.space[6]};
  font-size: ${({ theme }) => theme.font.size[14]};
  color: ${({ theme }) => theme.color.textTertiary};
`

export default function LoginScreen({ onLogin, onSignUp }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (!email || !password || loading) return
    setLoading(true)
    try {
      const user = await signIn({ email, password })
      onLogin?.(user)
    } catch (err) {
      setError(authErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const kakaoNotReady = () =>
    setError('카카오 로그인은 준비 중입니다. 이메일로 로그인해 주세요.')

  return (
    <Screen>
      <Body onSubmit={submit}>
        <Brand>
          <LogoMark>
            <Icon name="home" size={36} />
          </LogoMark>
          <AppName>집좀봐줘</AppName>
          <Tagline>우리 집 하자, 꼼꼼하게 기록하고 관리하세요</Tagline>
        </Brand>

        <Fields>
          <TextField
            label="이메일"
            type="email"
            placeholder="example@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
          <TextField
            label="비밀번호"
            type="password"
            placeholder="비밀번호를 입력하세요"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </Fields>

        <Forgot>
          <Button type="button" variant="text" size="sm">
            비밀번호를 잊으셨나요?
          </Button>
        </Forgot>

        {error && <ErrorText>{error}</ErrorText>}

        <Actions>
          <Button type="submit" variant="primary" size="lg" fullWidth disabled={loading}>
            {loading ? '로그인 중…' : '로그인'}
          </Button>
        </Actions>

        <Divider>또는</Divider>

        <KakaoButton type="button" onClick={kakaoNotReady}>
          카카오로 시작하기
        </KakaoButton>

        <Footer>
          <span>아직 회원이 아니신가요?</span>
          <Button type="button" variant="text" size="sm" onClick={onSignUp}>
            회원가입
          </Button>
        </Footer>
      </Body>
    </Screen>
  )
}
