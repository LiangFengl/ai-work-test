import { Link, NavLink } from 'react-router-dom'
import { BookOpenText, BrainCircuit, Flame, Globe2, LogOut, Sparkles, Trophy, UserRound } from 'lucide-react'
import type { PropsWithChildren } from 'react'
import { usePlatformStore } from '@/hooks/usePlatformStore'

const navigation = [
  { to: '/', label: '首页', icon: Globe2 },
  { to: '/learn', label: '课程', icon: BookOpenText },
  { to: '/practice', label: '训练', icon: BrainCircuit },
  { to: '/dashboard', label: '学习中心', icon: Sparkles },
  { to: '/community', label: '社区', icon: Trophy },
]

export default function AppLayout({ children }: PropsWithChildren) {
  const currentUser = usePlatformStore((state) => state.currentUser)
  const clearSession = usePlatformStore((state) => state.clearSession)

  return (
    <div className="min-h-screen bg-[#07111f] text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 pb-12 pt-6 lg:px-10">
        <header className="glass-panel sticky top-4 z-20 mb-8 flex flex-wrap items-center justify-between gap-4 rounded-[28px] px-5 py-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-sky-500 to-fuchsia-500 text-slate-950 shadow-[0_0_40px_rgba(56,189,248,0.3)]">
              <Globe2 className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-lg tracking-[0.24em] text-slate-100">LINGUAVERSE</p>
              <p className="text-xs uppercase tracking-[0.32em] text-slate-400">Immersive Language Journey</p>
            </div>
          </Link>

          <nav className="flex flex-wrap items-center gap-2">
            {navigation.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-full px-4 py-2 text-sm transition ${
                    isActive
                      ? 'bg-white/14 text-white shadow-[0_12px_32px_rgba(15,23,42,0.28)]'
                      : 'text-slate-300 hover:bg-white/8 hover:text-white'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {currentUser ? (
              <>
                <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/6 px-4 py-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-500 text-slate-950">
                    <UserRound className="h-4 w-4" />
                  </div>
                  <div className="text-sm">
                    <p className="font-medium text-white">{currentUser.nickname}</p>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <Flame className="h-3 w-3 text-amber-300" />
                      <span>{currentUser.streakDays} 天连胜</span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={clearSession}
                  className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
                >
                  <LogOut className="h-4 w-4" />
                  退出
                </button>
              </>
            ) : (
              <Link to="/auth" className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-slate-950 transition hover:translate-y-[-1px] hover:shadow-[0_10px_30px_rgba(255,255,255,0.25)]">
                注册 / 登录
              </Link>
            )}
          </div>
        </header>

        <main className="flex-1">{children}</main>
      </div>
    </div>
  )
}
