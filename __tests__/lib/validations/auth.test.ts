// __tests__/lib/validations/auth.test.ts
// 인증 관련 폼 스키마 유효성 검증 테스트
// 이메일 형식과 비밀번호 강도 검증 로직을 테스트
// 관련 파일: lib/validations/auth.ts, app/signup/page.tsx

import { signUpSchema } from '@/lib/validations/auth'

describe('signUpSchema', () => {
  describe('이메일 유효성 검증', () => {
    it('올바른 이메일 형식을 허용해야 함', () => {
      const validData = {
        email: 'test@example.com',
        password: 'Test123!',
        confirmPassword: 'Test123!',
      }
      
      const result = signUpSchema.safeParse(validData)
      expect(result.success).toBe(true)
    })

    it('잘못된 이메일 형식을 거부해야 함', () => {
      const invalidData = {
        email: 'invalid-email',
        password: 'Test123!',
        confirmPassword: 'Test123!',
      }
      
      const result = signUpSchema.safeParse(invalidData)
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0].message).toBe('올바른 이메일 형식을 입력해주세요.')
      }
    })

    it('빈 이메일을 거부해야 함', () => {
      const invalidData = {
        email: '',
        password: 'Test123!',
        confirmPassword: 'Test123!',
      }
      
      const result = signUpSchema.safeParse(invalidData)
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0].message).toBe('이메일을 입력해주세요.')
      }
    })
  })

  describe('비밀번호 유효성 검증', () => {
    it('8자 미만 비밀번호를 거부해야 함', () => {
      const invalidData = {
        email: 'test@example.com',
        password: 'Test1',
        confirmPassword: 'Test1',
      }
      
      const result = signUpSchema.safeParse(invalidData)
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0].message).toBe('비밀번호는 최소 8자 이상이어야 합니다.')
      }
    })

    it('대문자가 없는 비밀번호를 거부해야 함', () => {
      const invalidData = {
        email: 'test@example.com',
        password: 'test123!',
        confirmPassword: 'test123!',
      }
      
      const result = signUpSchema.safeParse(invalidData)
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0].message).toBe('비밀번호는 대문자, 소문자, 숫자를 포함해야 합니다.')
      }
    })

    it('소문자가 없는 비밀번호를 거부해야 함', () => {
      const invalidData = {
        email: 'test@example.com',
        password: 'TEST123!',
        confirmPassword: 'TEST123!',
      }
      
      const result = signUpSchema.safeParse(invalidData)
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0].message).toBe('비밀번호는 대문자, 소문자, 숫자를 포함해야 합니다.')
      }
    })

    it('숫자가 없는 비밀번호를 거부해야 함', () => {
      const invalidData = {
        email: 'test@example.com',
        password: 'TestTest!',
        confirmPassword: 'TestTest!',
      }
      
      const result = signUpSchema.safeParse(invalidData)
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0].message).toBe('비밀번호는 대문자, 소문자, 숫자를 포함해야 합니다.')
      }
    })
  })

  describe('비밀번호 확인 검증', () => {
    it('비밀번호와 확인 비밀번호가 일치하지 않을 때 거부해야 함', () => {
      const invalidData = {
        email: 'test@example.com',
        password: 'Test123!',
        confirmPassword: 'Different123!',
      }
      
      const result = signUpSchema.safeParse(invalidData)
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0].message).toBe('비밀번호가 일치하지 않습니다.')
      }
    })

    it('비밀번호와 확인 비밀번호가 일치할 때 허용해야 함', () => {
      const validData = {
        email: 'test@example.com',
        password: 'Test123!',
        confirmPassword: 'Test123!',
      }
      
      const result = signUpSchema.safeParse(validData)
      expect(result.success).toBe(true)
    })
  })
})
