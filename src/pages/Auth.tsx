import { useMemo, useState } from 'react'
import { ArrowRight, CheckCircle2, Languages, ShieldCheck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import AppLayout from '@/components/AppLayout'
import SurfaceCard from '@/components/SurfaceCard'
import { usePlatformStore } from '@/hooks/usePlatformStore'
import { login, register } from '@/utils/api'

const languageOptions = [
  { value: 'en', label: '英语' },
  { value: 'ja', label: '日语' },
  { value: 'ko', label: '韩语' },
] as const

export default function Auth() {
  const navigate = useNavigate()
  const setSession = usePlatformStore((state) => state.setSession)
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [form, setForm] = useState({
    nickname: '',
    email: 'learner@example.com',
    password: 'demo123456',
    learningGoal: '提升真实场景中的口语表达能力',
    targetLanguages: ['en', 'ja'],
  })

  const helperText = useMemo(
    () =>
      mode === 'login'
        ? '演示账号已自动填入，可直接登录体验完整学习流。'
        : '注册后系统会基于目标语言和学习目标生成首日学习路径。',
    [mode],
  )

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      const payload =
        mode === 'login'
          ? await login(form.email, form.password)
          : await register({
              nickname: form.nickname || '新学习者',
              email: form.email,
              password: form.password,
              targetLanguages: form.targetLanguages,
              learningGoal: form.learningGoal,
            })

      if (!payload.token || !payload.user) {
        throw new Error('认证结果不完整')
      }

      setSession({ token: payload.token, user: payload.user })
      navigate('/dashboard')
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : '提交失败')
    } finally {
      setSubmitting(false)
    }
  }

  function toggleLanguage(value: string) {
    setForm((current) => {
      const exists = current.targetLanguages.includes(value)
      return {
        ...current,
        targetLanguages: exists
          ? current.targetLanguages.filter((item) => item !== value)
          : [...current.targetLanguages, value],
      }
    })
  }

  return (
    <AppLayout>
      <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
        <SurfaceCard className="overflow-hidden">
          <div className="space-y-5">
            <p className="text-xs uppercase tracking-[0.34em] text-cyan-300">Account Gateway</p>
            <h1 className="font-display text-5xl text-white">让第一步就带着清晰方向开始</h1>
            <p className="text-sm leading-7 text-slate-300">
              注册与登录不只是进入平台，而是初始化你的语种偏好、学习目标与每日推荐节奏。
            </p>
            <div className="grid gap-4">
              {[
                ['智能学习路径初始化', '根据语言、目标和当前阶段生成首周任务。'],
                ['沉浸式训练权限开通', '直接进入单词、语法、口语、听力四大模块。'],
                ['社区激励同步开启', '打卡、徽章、挑战赛与成长进度实时联动。'],
              ].map(([title, description]) => (
                <div key={title} className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-cyan-300" />
                    <p className="font-medium text-white">{title}</p>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </SurfaceCard>

        <SurfaceCard>
          <div className="mb-6 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`rounded-full px-5 py-2 text-sm transition ${mode === 'login' ? 'bg-white text-slate-950' : 'border border-white/10 text-slate-300 hover:bg-white/8'}`}
            >
              登录
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`rounded-full px-5 py-2 text-sm transition ${mode === 'register' ? 'bg-white text-slate-950' : 'border border-white/10 text-slate-300 hover:bg-white/8'}`}
            >
              注册
            </button>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{mode === 'login' ? '快速体验' : '新用户 onboarding'}</p>
              <p className="mt-2 text-sm leading-7 text-slate-300">{helperText}</p>
            </div>

            {mode === 'register' && (
              <label className="grid gap-2 text-sm text-slate-200">
                昵称
                <input
                  value={form.nickname}
                  onChange={(event) => setForm({ ...form, nickname: event.target.value })}
                  className="rounded-[18px] border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition focus:border-cyan-300/40"
                  placeholder="例如：Luna"
                />
              </label>
            )}

            <label className="grid gap-2 text-sm text-slate-200">
              邮箱
              <input
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                className="rounded-[18px] border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition focus:border-cyan-300/40"
                placeholder="you@example.com"
              />
            </label>

            <label className="grid gap-2 text-sm text-slate-200">
              密码
              <input
                type="password"
                value={form.password}
                onChange={(event) => setForm({ ...form, password: event.target.value })}
                className="rounded-[18px] border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition focus:border-cyan-300/40"
              />
            </label>

            {mode === 'register' && (
              <>
                <label className="grid gap-2 text-sm text-slate-200">
                  学习目标
                  <textarea
                    value={form.learningGoal}
                    onChange={(event) => setForm({ ...form, learningGoal: event.target.value })}
                    className="min-h-28 rounded-[18px] border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition focus:border-cyan-300/40"
                  />
                </label>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-slate-200">
                    <Languages className="h-4 w-4 text-cyan-300" />
                    目标语种
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {languageOptions.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => toggleLanguage(option.value)}
                        className={`rounded-full px-4 py-2 text-sm transition ${
                          form.targetLanguages.includes(option.value)
                            ? 'bg-white text-slate-950'
                            : 'border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {error && <div className="rounded-[18px] border border-rose-300/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">{error}</div>}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-[18px] bg-white px-5 py-3 text-sm font-medium text-slate-950 transition hover:translate-y-[-1px] disabled:cursor-not-allowed disabled:opacity-70"
            >
              <ShieldCheck className="h-4 w-4" />
              {submitting ? '提交中...' : mode === 'login' ? '进入学习中心' : '创建账号并生成路径'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </SurfaceCard>
      </div>
    </AppLayout>
  )
}
