import { useEffect, useMemo, useState } from 'react'
import { BookMarked, ChevronRight, Route } from 'lucide-react'
import { Link } from 'react-router-dom'
import AppLayout from '@/components/AppLayout'
import SectionTitle from '@/components/SectionTitle'
import SurfaceCard from '@/components/SurfaceCard'
import { usePlatformStore } from '@/hooks/usePlatformStore'
import type { LearningData } from '@/types/platform'
import { fetchLearningData } from '@/utils/api'

export default function Learn() {
  const [data, setData] = useState<LearningData | null>(null)
  const [loading, setLoading] = useState(true)
  const activeLanguage = usePlatformStore((state) => state.activeLanguage)
  const setActiveLanguage = usePlatformStore((state) => state.setActiveLanguage)

  useEffect(() => {
    fetchLearningData()
      .then(setData)
      .finally(() => setLoading(false))
  }, [])

  const filteredCourses = useMemo(
    () => data?.courses.filter((course) => course.language === activeLanguage) ?? [],
    [activeLanguage, data],
  )

  return (
    <AppLayout>
      <div className="space-y-8">
        <SurfaceCard>
          <SectionTitle
            eyebrow="课程体系"
            title="先建立等级路径，再进入真实语境的深水区"
            description="课程页面以等级树为主轴，把每个阶段所需词汇、语法、表达任务和测评节点拆成清晰关卡。"
          />
          <div className="flex flex-wrap gap-3">
            {data?.languages.map((language) => (
              <button
                key={language.code}
                type="button"
                onClick={() => setActiveLanguage(language.code)}
                className={`rounded-full px-5 py-2 text-sm transition ${
                  activeLanguage === language.code
                    ? 'bg-white text-slate-950'
                    : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {language.name} · {language.levelSystem}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {data?.studyModes.map((mode) => (
              <div key={mode.title} className="rounded-[24px] border border-white/10 bg-slate-950/35 p-5">
                <Route className="h-5 w-5 text-cyan-300" />
                <h3 className="mt-4 text-lg font-semibold text-white">{mode.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{mode.description}</p>
              </div>
            ))}
            {loading &&
              Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="h-44 animate-pulse rounded-[24px] bg-white/6" />
              ))}
          </div>
        </SurfaceCard>

        <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
          <SurfaceCard>
            <SectionTitle
              eyebrow="课程路径"
              title="每门课都是一组连续升级的任务链"
              description="课程卡片包含当前完成度、课时规模与训练重点，帮助学习者快速决策。"
            />
            <div className="grid gap-4">
              {filteredCourses.map((course) => (
                <div key={course.id} className="rounded-[24px] border border-white/10 bg-white/5 p-5 transition hover:border-cyan-300/30">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-[0.26em] text-slate-400">{course.level}</p>
                      <h3 className="mt-2 text-xl font-semibold text-white">{course.title}</h3>
                    </div>
                    <div className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">{course.lessonCount} 节</div>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{course.tagline}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {course.focus.map((item) => (
                      <span key={item} className="rounded-full bg-white/7 px-3 py-1 text-xs text-slate-200">
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center gap-4">
                    <div className="h-2 flex-1 rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-sky-500" style={{ width: `${course.completionRate}%` }} />
                    </div>
                    <span className="text-sm text-white">{course.completionRate}%</span>
                  </div>
                </div>
              ))}
            </div>
          </SurfaceCard>

          <SurfaceCard>
            <SectionTitle
              eyebrow="单元结构"
              title="一个单元覆盖输入、理解、输出与复盘"
              description="进入课程后，用户会沿着以下顺序完成学习闭环。"
            />
            <div className="space-y-3">
              {[
                ['01', '情景导入', '用真实场景视频或对话打开本单元语境。'],
                ['02', '词汇聚焦', '拆解高频词与表达块，形成语义网络。'],
                ['03', '语法落地', '通过结构模板理解规则，再进入造句。'],
                ['04', '跟读输出', '逐句模仿与评分，提升语音和反应速度。'],
                ['05', '听力复现', '精听、听写与关键词抓取巩固输入。'],
                ['06', '阶段测评', '综合反馈进入推荐引擎，决定下一步学习。'],
              ].map(([step, title, desc]) => (
                <div key={step} className="flex gap-4 rounded-[22px] border border-white/10 bg-slate-950/35 px-4 py-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/8 text-sm font-medium text-cyan-200">
                    {step}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-white">
                      <BookMarked className="h-4 w-4 text-cyan-300" />
                      <span className="font-medium">{title}</span>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-slate-300">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-[22px] border border-dashed border-cyan-300/30 bg-cyan-300/8 px-4 py-4 text-sm leading-7 text-cyan-100">
              系统会将每个单元的错题、发音薄弱点和复习词汇自动汇总到学习中心，形成个性化回顾包。
            </div>
          </SurfaceCard>
        </div>

        <SurfaceCard>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-slate-400">继续前进</p>
              <h3 className="mt-2 font-display text-3xl text-white">把课程学习和训练模块连成一条线</h3>
            </div>
            <Link to="/practice" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-slate-950 transition hover:translate-y-[-1px]">
              前往互动训练
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-5 rounded-[24px] border border-white/10 bg-white/5 p-5 text-sm leading-7 text-slate-300">
            学习路径不是静态目录，而是会根据你的练习表现动态调整的课程地图。完成课程后，系统会优先推送最影响输出能力的训练模块。
          </div>
        </SurfaceCard>
      </div>
    </AppLayout>
  )
}
