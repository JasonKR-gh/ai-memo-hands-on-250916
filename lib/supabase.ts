// lib/supabase.ts
// Supabase 클라이언트 설정 및 초기화
// 프로젝트 전반에서 사용되는 Supabase 인스턴스를 제공
// 관련 파일: app/signup/page.tsx, lib/auth/actions.ts

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase URL과 Anonymous Key가 환경변수에 설정되지 않았습니다.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
