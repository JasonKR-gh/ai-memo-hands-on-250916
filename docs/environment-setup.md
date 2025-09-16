# 환경변수 설정 안내

회원가입 기능을 사용하기 위해 다음 환경변수들을 `.env.local` 파일에 설정해주세요:

```
# Supabase 설정
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# 사이트 URL (이메일 인증 리다이렉트용)
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Supabase 설정 방법

1. [Supabase](https://supabase.com)에서 새 프로젝트를 생성합니다.
2. 프로젝트 설정에서 API 키를 확인합니다.
3. Authentication 설정에서 이메일 인증을 활성화합니다.
4. 위의 환경변수 값들을 프로젝트 루트의 `.env.local` 파일에 설정합니다.
