// __tests__/app/signup/page.test.tsx
// 회원가입 페이지 컴포넌트 테스트
// 폼 렌더링, 유효성 검사, 사용자 상호작용을 테스트
// 관련 파일: app/signup/page.tsx, lib/validations/auth.ts

import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SignUpPage from '@/app/signup/page'

// Supabase Auth 모킹
jest.mock('@/lib/auth/actions', () => ({
  signUpAction: jest.fn(),
  redirectToOnboarding: jest.fn(),
}))

// Next.js Link 모킹
jest.mock('next/link', () => {
  const LinkComponent = ({ children, href }: { children: React.ReactNode; href: string }) => {
    return <a href={href}>{children}</a>
  }
  LinkComponent.displayName = 'MockedLink'
  return LinkComponent
})

describe('SignUpPage', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('회원가입 폼이 올바르게 렌더링되어야 함', () => {
    render(<SignUpPage />)

    // @testing-library/jest-dom의 toBeInTheDocument 확장자가 누락된 경우 import 필요
    // import '@testing-library/jest-dom' 을 테스트 setup 파일 또는 상단에 추가해야 함

    expect(screen.getByText('AI 메모장 가입하기')).toBeTruthy()
    expect(screen.getByLabelText('이메일 주소')).toBeTruthy()
    expect(screen.getByLabelText('비밀번호')).toBeTruthy()
    expect(screen.getByLabelText('비밀번호 확인')).toBeTruthy()
    expect(screen.getByRole('button', { name: '회원가입' })).toBeTruthy()
  })

  it('로그인 링크가 올바르게 표시되어야 함', () => {
    render(<SignUpPage />)
    // @testing-library/jest-dom 확장자 import 필요 (setup 파일 또는 상단에서 import '@testing-library/jest-dom' 필수)
    const loginLink = screen.getByText('기존 계정으로 로그인')
    // toBeInTheDocument, toHaveAttribute 사용을 위해 jest-dom 확장자가 반드시 필요함
    expect(loginLink).toBeTruthy()
    const anchor = loginLink.closest('a')
    expect(anchor).not.toBeNull()
    expect(anchor?.getAttribute('href')).toBe('/login')
  })

  it('빈 폼 제출 시 유효성 검사 에러가 표시되어야 함', async () => {
    const user = userEvent.setup()
    render(<SignUpPage />)
    
    const submitButton = screen.getByRole('button', { name: '회원가입' })
    await user.click(submitButton)
    // @testing-library/jest-dom의 toBeInTheDocument 확장자가 누락된 경우 import 필요
    // setup 파일 또는 상단에 import '@testing-library/jest-dom' 추가 권장
    await waitFor(() => {
      expect(screen.getByText('이메일을 입력해주세요.')).toBeTruthy()
    })
  })

  it('잘못된 이메일 형식 입력 시 에러가 표시되어야 함', async () => {
    const user = userEvent.setup()
    render(<SignUpPage />)
    
    const emailInput = screen.getByLabelText('이메일 주소')
    const submitButton = screen.getByRole('button', { name: '회원가입' })
    
    await user.type(emailInput, 'invalid-email')
    await user.click(submitButton)
    // @testing-library/jest-dom의 toBeInTheDocument 확장자가 누락된 경우 import 필요
    // setup 파일 또는 상단에 import '@testing-library/jest-dom' 추가 권장
    await waitFor(() => {
      expect(screen.getByText('올바른 이메일 형식을 입력해주세요.')).toBeTruthy()
    })
  })

  it('약한 비밀번호 입력 시 에러가 표시되어야 함', async () => {
    const user = userEvent.setup()
    render(<SignUpPage />)
    
    const emailInput = screen.getByLabelText('이메일 주소')
    const passwordInput = screen.getByLabelText('비밀번호')
    const submitButton = screen.getByRole('button', { name: '회원가입' })
    
    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, '123')
    await user.click(submitButton)
    // @testing-library/jest-dom의 toBeInTheDocument 확장자가 누락된 경우 import 필요
    // setup 파일 또는 상단에 import '@testing-library/jest-dom' 추가 권장
    await waitFor(() => {
      expect(screen.getByText('비밀번호는 최소 8자 이상이어야 합니다.')).toBeTruthy()
    })
  })

  it('비밀번호 불일치 시 에러가 표시되어야 함', async () => {
    const user = userEvent.setup()
    render(<SignUpPage />)
    
    const emailInput = screen.getByLabelText('이메일 주소')
    const passwordInput = screen.getByLabelText('비밀번호')
    const confirmPasswordInput = screen.getByLabelText('비밀번호 확인')
    const submitButton = screen.getByRole('button', { name: '회원가입' })
    
    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'Test123!')
    await user.type(confirmPasswordInput, 'Different123!')
    await user.click(submitButton)

    // @testing-library/jest-dom의 toBeInTheDocument 확장자가 누락된 경우 import 필요
    // setup 파일 또는 상단에 import '@testing-library/jest-dom' 추가 권장
    await waitFor(() => {
      expect(screen.getByText('비밀번호가 일치하지 않습니다.')).toBeTruthy()
    })
  })

  it('올바른 폼 데이터 입력 시 유효성 검사를 통과해야 함', async () => {
    const user = userEvent.setup()
    render(<SignUpPage />)
    
    const emailInput = screen.getByLabelText('이메일 주소')
    const passwordInput = screen.getByLabelText('비밀번호')
    const confirmPasswordInput = screen.getByLabelText('비밀번호 확인')
    
    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'Test123!')
    await user.type(confirmPasswordInput, 'Test123!')

    // 유효성 검사 에러가 없는지 확인
    // @testing-library/jest-dom의 toBeInTheDocument 확장자가 누락된 경우 import 필요
    // setup 파일 또는 상단에 import '@testing-library/jest-dom' 추가 권장
    await waitFor(() => {
      expect(screen.queryByText('이메일을 입력해주세요.')).toBeFalsy()
      expect(screen.queryByText('비밀번호는 최소 8자 이상이어야 합니다.')).toBeFalsy()
      expect(screen.queryByText('비밀번호가 일치하지 않습니다.')).toBeFalsy()
    })
  })
})
