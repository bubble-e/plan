/* 집좀봐줘 — 회원가입 (디자인 시스템 기반 자체 설계)
 * 상단 뒤로가기 + 이름/이메일/비밀번호/비밀번호 확인 + 약관 동의 + 가입하기.
 * props: onSignUp()(가입 완료), onBack()(로그인으로) */

import { useState } from 'react'
import styled from 'styled-components'
import { TopAppBar, TextField, Button, Icon } from '../components'
import { signUp, authErrorMessage } from '../lib/auth'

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
  padding: ${({ theme }) => `${theme.space[2]} ${theme.space[5]} ${theme.space[6]}`};
`

const Intro = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[2]};
  margin-bottom: ${({ theme }) => theme.space[8]};
`

const Title = styled.h2`
  font-size: 24px;
  line-height: 1.3;
  font-weight: ${({ theme }) => theme.font.weight.bold};
  color: ${({ theme }) => theme.color.textPrimary};
`

const Sub = styled.p`
  font-size: ${({ theme }) => theme.font.size[14]};
  line-height: ${({ theme }) => theme.font.lineHeight[20]};
  color: ${({ theme }) => theme.color.textTertiary};
`

const Fields = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[4]};
`

const ErrorText = styled.span`
  font-size: ${({ theme }) => theme.font.size[12]};
  line-height: ${({ theme }) => theme.font.lineHeight[16]};
  color: ${({ theme }) => theme.color.danger};
`

const Agree = styled.button`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]};
  margin: ${({ theme }) => `${theme.space[5]} 0`};
  font-size: ${({ theme }) => theme.font.size[14]};
  color: ${({ theme }) => theme.color.textSecondary};
`

const Check = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 2px solid
    ${({ theme, $on }) => ($on ? theme.color.primary : theme.color.borderStrong)};
  background: ${({ theme, $on }) => ($on ? theme.color.primary : 'transparent')};
  color: ${({ theme }) => theme.color.textOnPrimary};
  flex-shrink: 0;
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

export default function SignUpScreen({ onSignUp, onBack }) {
  const [form, setForm] = useState({ name: '', email: '', pw: '', pw2: '' })
  const [agreed, setAgreed] = useState(false)
  const [touched, setTouched] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const pwMismatch = form.pw2.length > 0 && form.pw !== form.pw2
  const filled = form.name && form.email && form.pw && form.pw2
  const valid = filled && !pwMismatch && agreed

  const submit = async (e) => {
    e.preventDefault()
    setTouched(true)
    setError('')
    if (!valid || loading) return
    setLoading(true)
    try {
      const user = await signUp({ name: form.name, email: form.email, password: form.pw })
      onSignUp?.(user)
    } catch (err) {
      setError(authErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <Screen>
      <TopAppBar title="회원가입" onBack={onBack} />

      <Body onSubmit={submit}>
        <Intro>
          <Title>집좀봐줘 시작하기</Title>
          <Sub>몇 가지 정보만 입력하면 바로 시작할 수 있어요.</Sub>
        </Intro>

        <Fields>
          <TextField
            label="이름"
            placeholder="이름을 입력하세요"
            value={form.name}
            onChange={set('name')}
            autoComplete="name"
          />
          <TextField
            label="이메일"
            type="email"
            placeholder="example@email.com"
            value={form.email}
            onChange={set('email')}
            autoComplete="email"
          />
          <TextField
            label="비밀번호"
            type="password"
            placeholder="8자 이상 입력하세요"
            value={form.pw}
            onChange={set('pw')}
            autoComplete="new-password"
          />
          <div>
            <TextField
              label="비밀번호 확인"
              type="password"
              placeholder="비밀번호를 다시 입력하세요"
              value={form.pw2}
              onChange={set('pw2')}
              autoComplete="new-password"
            />
            {pwMismatch && <ErrorText>비밀번호가 일치하지 않습니다.</ErrorText>}
          </div>
        </Fields>

        <Agree type="button" onClick={() => setAgreed((v) => !v)}>
          <Check $on={agreed}>{agreed && <Icon name="check" size={14} />}</Check>
          <span>이용약관 및 개인정보 처리방침에 동의합니다.</span>
        </Agree>
        {touched && !agreed && <ErrorText>약관에 동의해 주세요.</ErrorText>}
        {error && <ErrorText>{error}</ErrorText>}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          disabled={loading || (touched && !valid)}
        >
          {loading ? '가입 중…' : '가입하기'}
        </Button>

        <Footer>
          <span>이미 계정이 있으신가요?</span>
          <Button type="button" variant="text" size="sm" onClick={onBack}>
            로그인
          </Button>
        </Footer>
      </Body>
    </Screen>
  )
}
