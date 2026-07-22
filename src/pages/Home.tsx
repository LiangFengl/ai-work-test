import { ArrowRight, Languages, Orbit, Stars, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import AppLayout from '@/components/AppLayout'
import SectionTitle from '@/components/SectionTitle'
import SurfaceCard from '@/components/SurfaceCard'
import { usePlatformStore } from '@/hooks/usePlatformStore'
import type { OverviewData } from '@/types/platform'
import { fetchOverview } from '@/utils/api'

export default function Home() {
  const [overview, setOverview] = useState<OverviewData | null>(null)
  const [loading, setLoading] = useState(true)
  const activeLanguage = usePlatformStore((state) => state.activeLanguage)
  const setActiveLanguage = usePlatformStore((state) => state.setActiveLanguage)

  useEffect(() => {
    fetchOverview()
      .then(setOverview)
      .finally(() => setLoading(false))
  }, [])

  const spotlightLanguage = useMemo(
    () => overview?.languages.find((item) => item.code === activeLanguage) ?? overview?.languages[0],
    [activeLanguage, overview],
  )

  return (
    <AppLayout>
      <div className="space-y-8">
        <SurfaceCard className="hero-grid overflow-hidden">
          <div className="grid gap-8 lg:grid-cols-[1.25fr_0.95fr]">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs uppercase tracking-[0.32em] text-cyan-200">
                <Stars className="h-3.5 w-3.5" />
                多语种沉浸式学习
              </div>
              <div className="space-y-4">
                <h1 className="font-display text-5xl leading-[1.05] text-white md:text-7xl">
                  把英语、日语、韩语
                  <span className="block text-cyan-300">学成一段连续的升级旅程</span>
                </h1>
                <p className="max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                  {overview?.brand.statement ?? '课程体系、互动训练、口语跟读、学习追踪与社区激励，在一个统一节奏里协同推进。'}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to="/auth" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-slate-950 transition hover:translate-y-[-1px] hover:shadow-[0_14px_40px_rgba(255,255,255,0.22)]">
                  立即开始
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/learn" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm text-slate-100 transition hover:bg-white/8">
                  浏览分级课程
                  <Languages className="h-4 w-4" />
                </Link>
              </div>
              <div className="grid gap-4 sm:grid-cols-4">
                {(overview?.quickStats ?? []).map((stat) => (
                  <div key={stat.label} className="rounded-[22px] border border-white/10 bg-white/5 px-4 py-4">
                    <p className="text-xs uppercase tracking-[0.26em] text-slate-400">{stat.label}</p>
                    <p className="mt-3 text-2xl font-semibold text-white">{stat.value}</p>
                  </div>
                ))}
                {loading &&
                  Array.from({ length: 4 }).map((_, index) => (
                    <div key={index} className="h-[108px] animate-pulse rounded-[22px] bg-white/6" />
                  ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-[28px] border border-white/10 bg-slate-950/40 p-6">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">语言宇宙</p>
                    <h2 className="mt-2 font-display text-3xl text-white">{spotlightLanguage?.name ?? '英语'}</h2>
                  </div>
                  <div className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs text-slate-300">
                    {spotlightLanguage?.levelSystem ?? 'CEFR'}
                  </div>
                </div>
                <p className="text-sm leading-7 text-slate-300">{spotlightLanguage?.immersion}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {overview?.languages.map((language) => (
                    <button
                      key={language.code}
                      type="button"
                      onClick={() => setActiveLanguage(language.code)}
                      className={`rounded-full px-4 py-2 text-sm transition ${
                        activeLanguage === language.code
                          ? 'bg-white text-slate-950'
                          : 'border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'
                      }`}
                    >
                      {language.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[24px] border border-white/10 bg-gradient-to-br from-cyan-400/20 to-sky-500/10 p-5">
                  <Orbit className="h-6 w-6 text-cyan-200" />
                  <p className="mt-4 text-sm uppercase tracking-[0.22em] text-cyan-200/80">分级课程</p>
                  <p className="mt-2 text-sm leading-7 text-slate-200">按 CEFR、JLPT、TOPIK 构建路线，保证入门、进阶、冲刺层层衔接。</p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-gradient-to-br from-fuchsia-400/20 to-rose-500/10 p-5">
                  <Zap className="h-6 w-6 text-fuchsia-200" />
                  <p className="mt-4 text-sm uppercase tracking-[0.22em] text-fuchsia-200/80">互动练习</p>
                  <p className="mt-2 text-sm leading-7 text-slate-200">词汇、语法、跟读、听力组成沉浸循环，让输入输出彼此强化。</p>
                </div>
              </div>
            </div>
          </div>
        </SurfaceCard>

        <SurfaceCard>
          <SectionTitle
            eyebrow="课程地图"
            title="从等级体系到真实场景，持续向更难的表达推进"
            description="每条路径都把语法、词汇、听说能力和文化语境组合成渐进式单元，不再割裂学习。"
          />
          <div className="grid gap-4 lg:grid-cols-3">
            {(overview?.featuredCourses ?? []).map((course) => (
              <div key={course.id} className="rounded-[24px] border border-white/10 bg-white/5 p-5 transition hover:border-cyan-300/30 hover:bg-white/7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.26em] text-slate-400">{course.level}</p>
                    <h3 className="mt-2 text-xl font-semibold text-white">{course.title}</h3>
                  </div>
                  <div className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200">{course.lessonCount} 节</div>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-300">{course.tagline}</p>
                <div className="mt-4 h-2 rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-sky-500" style={{ width: `${course.completionRate}%` }} />
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {course.focus.map((item) => (
                    <span key={item} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </SurfaceCard>

        <div className="grid gap-8 lg:grid-cols-[1.12fr_0.88fr]">
          <SurfaceCard>
            <SectionTitle
              eyebrow="互动训练"
              title="四种训练模块围绕同一个目标语言滚动强化"
              description="练习不是孤立功能，而是与课程、推荐和进度追踪同步更新的训练引擎。"
            />
            <div className="grid gap-4 md:grid-cols-2">
              {(overview?.practiceModules ?? []).map((module) => (
                <div key={module.id} className="rounded-[24px] border border-white/10 bg-slate-950/35 p-5">
                  <p className="text-xs uppercase tracking-[0.26em] text-cyan-300">{module.title}</p>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{module.description}</p>
                  <p className="mt-4 text-sm font-medium text-white">{module.highlight}</p>
                </div>
              ))}
            </div>
          </SurfaceCard>

          <SurfaceCard>
            <SectionTitle
              eyebrow="社区共学"
              title="打卡、讨论与成就联动，延长学习曲线"
              description="平台把社区热度纳入激励系统，让高质量输出反哺学习动力。"
            />
            <div className="space-y-4">
              {(overview?.communityHighlights ?? []).map((post) => (
                <div key={post.id} className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                  <div className="flex items-center justify-between text-sm text-slate-400">
                    <span>{post.author}</span>
                    <span>{post.streak} 天连学</span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-200">{post.content}</p>
                  <div className="mt-4 flex gap-4 text-xs uppercase tracking-[0.18em] text-slate-400">
                    <span>{post.likes} 喜欢</span>
                    <span>{post.replies} 回复</span>
                  </div>
                </div>
              ))}
              <Link to="/community" className="inline-flex items-center gap-2 text-sm text-cyan-200 transition hover:text-white">
                查看全部社区内容
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </SurfaceCard>
        </div>

        <SurfaceCard>
          <SectionTitle
            eyebrow="推荐路径"
            title="系统依据目标、强弱项与学习节奏生成次日任务"
            description="先修正最影响输出的短板，再进入新课。推荐不是单点内容，而是一条可执行的日程。"
          />
          <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[24px] border border-white/10 bg-slate-950/35 p-5">
              <p className="text-xs uppercase tracking-[0.26em] text-slate-400">当前重点</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {overview?.recommendation.focus.map((item) => (
                  <span key={item} className="rounded-full bg-cyan-300/12 px-4 py-2 text-sm text-cyan-100">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid gap-3">
              {overview?.recommendation.dailyTasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between rounded-[20px] border border-white/10 bg-white/5 px-4 py-4">
                  <div>
                    <p className="text-sm font-medium text-white">{task.title}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">{task.type}</p>
                  </div>
                  <div className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">{task.estimatedMinutes} 分钟</div>
                </div>
              ))}
            </div>
          </div>
        </SurfaceCard>
      </div>
    </AppLayout>
  )
}
