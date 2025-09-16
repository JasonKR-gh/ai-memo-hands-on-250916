// app/onboarding/page.tsx
// 회원가입 완료 후 온보딩 페이지
// 새로운 사용자를 위한 안내 페이지
// 관련 파일: app/signup/page.tsx, lib/auth/actions.ts

export default function OnboardingPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">환영합니다!</h1>
          <p className="mt-2 text-lg text-gray-600">
            AI 메모장에 가입해주셔서 감사합니다.
          </p>
          <p className="mt-4 text-sm text-gray-500">
            이메일을 확인하여 계정을 활성화해주세요.
          </p>
        </div>
      </div>
    </div>
  )
}
