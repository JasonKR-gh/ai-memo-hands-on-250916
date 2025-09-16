// lib/validations/auth.ts  
// 인증 관련 폼 스키마 및 유효성 검증 로직
// 이메일 형식과 비밀번호 강도 검증을 담당
// 관련 파일: app/signup/page.tsx, lib/auth/actions.ts

import { z } from 'zod'

export const signUpSchema = z.object({
  email: z
    .string()
    .min(1, '이메일을 입력해주세요.')
    .email('올바른 이메일 형식을 입력해주세요.'),
  password: z
    .string()
    .min(8, '비밀번호는 최소 8자 이상이어야 합니다.')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      '비밀번호는 대문자, 소문자, 숫자를 포함해야 합니다.'
    ),
  confirmPassword: z.string().min(1, '비밀번호 확인을 입력해주세요.'),
}).refine((data) => data.password === data.confirmPassword, {
  message: '비밀번호가 일치하지 않습니다.',
  path: ['confirmPassword'],
})

export type SignUpFormData = z.infer<typeof signUpSchema>
