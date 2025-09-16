// lib/auth/actions.ts
// 인증 관련 서버 액션들을 정의
// Supabase Auth를 통한 회원가입, 로그인 등의 서버사이드 로직 처리
// 관련 파일: app/signup/page.tsx, lib/supabase.ts, lib/validations/auth.ts

'use server'

import { supabase } from '@/lib/supabase'
import { signUpSchema, type SignUpFormData } from '@/lib/validations/auth'
import { redirect } from 'next/navigation'

export type AuthResult = {
  success: boolean
  error?: string
}

export async function signUpAction(formData: SignUpFormData): Promise<AuthResult> {
  try {
    // 폼 데이터 유효성 검증
    const validatedData = signUpSchema.parse(formData)
    
    // Supabase를 통한 회원가입
    const { data, error } = await supabase.auth.signUp({
      email: validatedData.email,
      password: validatedData.password,
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
      },
    })

    if (error) {
      // 사용자 친화적인 에러 메시지 매핑
      if (error.message.includes('already registered')) {
        return {
          success: false,
          error: '이미 가입된 이메일 주소입니다. 로그인을 시도해주세요.',
        }
      }
      
      if (error.message.includes('Invalid email')) {
        return {
          success: false,
          error: '올바른 이메일 형식을 입력해주세요.',
        }
      }

      if (error.message.includes('Password')) {
        return {
          success: false,
          error: '비밀번호 요구사항을 확인해주세요.',
        }
      }

      return {
        success: false,
        error: '회원가입 중 오류가 발생했습니다. 다시 시도해주세요.',
      }
    }

    // 회원가입 성공
    if (data.user && !data.user.email_confirmed_at) {
      return {
        success: true,
        error: undefined,
      }
    }

    return { success: true }
  } catch (error) {
    console.error('회원가입 오류:', error)
    return {
      success: false,
      error: '입력 정보를 확인해주세요.',
    }
  }
}

export async function redirectToOnboarding() {
  redirect('/onboarding')
}
