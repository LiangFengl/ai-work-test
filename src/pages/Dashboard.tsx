import { useEffect, useMemo, useState } from 'react'
import { Flame, Radar, Sparkles, TimerReset, TrendingUp } from 'lucide-react'
import AppLayout from '@/components/AppLayout'
import SectionTitle from '@/components/SectionTitle'
import SurfaceCard from '@/components/SurfaceCard'
import { usePlatformStore } from '@/hooks/usePlatformStore'
import type { DashboardData } from '@/types/platform'
import { fetchDashboard } from '@/utils/api'
import { averageScore, normalizeHeatmapCell, strongestSkill } from '@/utils/platform'

export default function Dashboard() {
  const currentUser = usePlatformStore((state) => state.currentUser)
  const [data, setData] = useState<DashboardData | null>(null)

  useEffect(() => {
    fetchDashboard(currentUser?.id).then(setData)
  }, [currentUser])

  const topSkill = useMemo(() => strongestSkill(data?.skillMatrix ?? []), [data])
  const weeklyAverage = useMemo(() => averageScore(data?.weeklyTrend ?? []), [data])
  const summaryStats = [
    { label: '累计时长', value: `${data?.minutesLearned ?? '--'} 分钟`, Icon: TimerReset },
    { label: '当前连胜', value: `${data?.streakDays ?? '--'} 天`, Icon: Flame },
    { label: '学习完成率', value: `${data?.completionRate ?? '--'}%`, Icon: TrendingUp },
    { label: '口语评分', value: `${data?.speakingScore ?? '--'} 分`, Icon: Sparkles },
  ]

  return (
    <AppLayout>
      <div className="space-y-8">
        <SurfaceCard>
          <SectionTitle
            eyebrow="学习中心"
            title="学习不是一次次孤立练习，而是一条可视化的成长轨迹"
            description="进度追踪页整合课程完成度、练习表现、词汇掌握、复习队列和系统推荐，用统一视图呈现你的语言升级曲线。"
          />
          <div className="grid gap-4 md:grid-cols-4">
            {summaryStats.map(({ label, value, Icon }) => (
              <div key={label} className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                <Icon className="h-5 w-5 text-cyan-300" />
                <p className="mt-4 text-xs uppercase tracking-[0.24em] text-slate-400">{label}</p>
                <p className="mt-3 text-3xl font-semibold text-white">{value}</p>
              </div>
            ))}
          </div>
        </SurfaceCard>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <SurfaceCard>
            <SectionTitle
              eyebrow="能力画像"
              title="系统优先显示最值得投入精力的能力缺口"
              description="词汇、语法、听力、口语、阅读得分会共同决定推荐顺序。"
            />
            <div className="space-y-4">
              {data?.skillMatrix.map((item) => (
                <div key={item.skill}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-slate-200">{item.skill}</span>
                    <span className="text-white">{item.score}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-fuchsia-400" style={{ width: `${item.score}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-[22px] border border-white/10 bg-slate-950/35 p-5">
                <div className="flex items-center gap-3">
                  <Radar className="h-5 w-5 text-cyan-300" />
                  <p className="text-sm font-medium text-white">最强能力</p>
                </div>
                <p className="mt-3 text-2xl font-semibold text-white">{topSkill?.skill ?? '加载中'}</p>
                <p className="mt-2 text-sm text-slate-300">当前得分 {topSkill?.score ?? '--'}，可作为输出任务的支点。</p>
              </div>
              <div className="rounded-[22px] border border-white/10 bg-slate-950/35 p-5">
                <div className="flex items-center gap-3">
                  <TrendingUp className="h-5 w-5 text-cyan-300" />
                  <p className="text-sm font-medium text-white">周均表现</p>
                </div>
                <p className="mt-3 text-2xl font-semibold text-white">{weeklyAverage}</p>
                <p className="mt-2 text-sm text-slate-300">最近七天综合训练均值，用于判断学习节奏是否稳定。</p>
              </div>
            </div>
          </SurfaceCard>

          <SurfaceCard>
            <SectionTitle
              eyebrow="学习热力"
              title="把每天的投入变成一张可追踪的热力地图"
              description="学习日历会突出高强度日和空白日，帮助用户维持稳定节奏。"
            />
            <div className="grid grid-cols-7 gap-3">
              {data?.studyHeatmap.flatMap((week, weekIndex) =>
                week.map((value, dayIndex) => (
                  <div
                    key={`${weekIndex}-${dayIndex}`}
                    className={`h-16 rounded-2xl border border-white/8 ${
                      normalizeHeatmapCell(value) === 'intense'
                        ? 'bg-cyan-300/55'
                        : normalizeHeatmapCell(value) === 'steady'
                          ? 'bg-cyan-300/30'
                          : normalizeHeatmapCell(value) === 'light'
                            ? 'bg-cyan-300/12'
                            : 'bg-white/5'
                    }`}
                  >
                    <div className="flex h-full items-end justify-start p-3 text-xs text-slate-950/80">{value || ''}</div>
                  </div>
                )),
              )}
            </div>
            <div className="mt-5 rounded-[22px] border border-dashed border-white/10 bg-white/5 px-4 py-4 text-sm leading-7 text-slate-300">
              你已掌握 <span className="font-medium text-white">{data?.masteredWords ?? '--'} 个词汇</span>，
              建议把更多时间投入到 <span className="font-medium text-white">口语流畅度和长句听力</span>。
            </div>
          </SurfaceCard>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.98fr_1.02fr]">
          <SurfaceCard>
            <SectionTitle
              eyebrow="每日任务"
              title="系统先安排最能提升整体表现的任务"
              description="学习计划把课程、训练、复习与社区动作打包成一张轻量清单。"
            />
            <div className="space-y-3">
              {data?.dailyTasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between rounded-[22px] border border-white/10 bg-white/5 px-4 py-4">
                  <div>
                    <p className="text-sm font-medium text-white">{task.title}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">{task.type}</p>
                  </div>
                  <div className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">{task.estimatedMinutes} 分钟</div>
                </div>
              ))}
            </div>
          </SurfaceCard>

          <SurfaceCard>
            <SectionTitle
              eyebrow="个性化建议"
              title="推荐不只告诉你学什么，还告诉你为什么现在学"
              description="系统会把薄弱项、近期表现和社区偏好综合起来，给出可执行的路径建议。"
            />
            <div className="space-y-4">
              {data?.recommendations.map((item) => (
                <div key={item} className="rounded-[22px] border border-white/10 bg-slate-950/35 px-4 py-4 text-sm leading-7 text-slate-200">
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-[22px] border border-white/10 bg-gradient-to-r from-cyan-400/12 to-fuchsia-400/12 px-4 py-4 text-sm leading-7 text-slate-100">
              复习队列：{data?.reviewQueue.join('、') ?? '正在加载中'}。
            </div>
          </SurfaceCard>
        </div>
      </div>
    </AppLayout>
  )
}
