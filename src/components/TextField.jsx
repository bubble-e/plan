/* 집좀봐줘 — TextField
 * 라벨 + 입력 필드. 포커스 시 네이비 테두리.
 * props: label, type, value, onChange, placeholder, ...input props
 */

import { useId } from 'react'
import styled from 'styled-components'

const Field = styled.label`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[2]};
  width: 100%;
`

const LabelText = styled.span`
  font-size: ${({ theme }) => theme.font.size[14]};
  line-height: ${({ theme }) => theme.font.lineHeight[20]};
  font-weight: ${({ theme }) => theme.font.weight.medium};
  color: ${({ theme }) => theme.color.textSecondary};
`

const Input = styled.input`
  width: 100%;
  height: 52px;
  padding: 0 ${({ theme }) => theme.space[4]};
  background: ${({ theme }) => theme.color.bgSurface};
  border: 1px solid ${({ theme }) => theme.color.borderStrong};
  border-radius: ${({ theme }) => theme.radius.md};
  font-family: ${({ theme }) => theme.font.family};
  font-size: ${({ theme }) => theme.font.size[16]};
  line-height: ${({ theme }) => theme.font.lineHeight[24]};
  color: ${({ theme }) => theme.color.textPrimary};
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &::placeholder {
    color: ${({ theme }) => theme.color.textTertiary};
  }

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.color.primary};
    box-shadow: 0 0 0 3px rgba(0, 40, 142, 0.12);
  }
`

export function TextField({ label, ...rest }) {
  const id = useId()
  return (
    <Field htmlFor={id}>
      {label && <LabelText>{label}</LabelText>}
      <Input id={id} {...rest} />
    </Field>
  )
}

export default TextField
