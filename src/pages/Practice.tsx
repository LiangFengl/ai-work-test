import { useMemo, useState } from 'react'
import { AudioLines, BrainCircuit, CheckCheck, Ear, Mic2, WholeWord } from 'lucide-react'
import AppLayout from '@/components/AppLayout'
import SectionTitle from '@/components/SectionTitle'
import SurfaceCard from '@/components/SurfaceCard'
import { usePlatformStore } from '@/hooks/usePlatformStore'
import type { PracticeType } from '@/types/platform'
import { submitPractice } from '@/utils/api'

const practiceTabs: Array<{
  id: PracticeType
  title: string
  icon: typeof WholeWord
  prompt: string
  tip: string
}> = [
  {
    id: 'vocabulary',
    title: '单词记忆',
    icon: WholeWord,
    prompt: '请用目标语言复述“我正在为明天的演讲做准备”。',
    tip: '推荐先做词义匹配，再做例句回填，最后进入复述任务。',
  },
  {
    id: 'grammar',
    title: '语法练习',
    icon: BrainCircuit,
    prompt: '把“如果明天下雨，我就在线上参加课程”改写成目标语言条件句。',
    tip: '建议先完成句型排序，再做改错题，强化结构感。',
  },
  {
    id: 'speaking',
    title: '口语跟读',
    icon: Mic2,
    prompt: '跟读场景句：“Thanks for joining the meeting on such short notice.”',
    tip: '先慢速模仿，再逐步接近原速，重点观察重音和停顿位置。',
  },
  {
    id: 'listening',
    title: '听力训练',
    icon: Ear,
    prompt: '听一段 20 秒音频后，提取其中的时间、地点与行动信息。',
    tip: '第一遍抓关键词，第二遍定位细节，第三遍做听写或复述。',
  },
]

export default function Practice() {
  const currentUser = usePlatformStore((state) => state.currentUser)
  const [activeTab, setActiveTab] = useState<PracticeType>('speaking')
  const [score, setScore] = useState(88)
  const [feedback, setFeedback] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const activeModule = useMemo(
    () => practiceTabs.find((item) => item.id === activeTab) ?? practiceTabs[0],
    [activeTab],
  )
  const ActiveIcon = activeModule.icon

  async function handleSubmit() {
    setSubmitting(true)
    try {
      const result = await submitPractice({
        userId: currentUser?.id,
        moduleType: activeTab,
        score,
        durationSeconds: 720,
      })
      setFeedback(`${result.message} 当前累计学习 ${result.updatedMinutes} 分钟，连胜 ${result.updatedStreak} 天。`)
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : '提交失败，请稍后重试。')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AppLayout>
      <div className="space-y-8">
        <SurfaceCard>
          <SectionTitle
            eyebrow="互动训练"
            title="把短时间练习变成高反馈的密集输入输出循环"
            description="四类模块以统一设计语言呈现，但每种模块针对不同能力维度给出专属反馈。"
          />
          <div className="grid gap-4 md:grid-cols-4">
            {practiceTabs.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`rounded-[24px] border p-5 text-left transition ${
                    activeTab === item.id
                      ? 'border-cyan-300/35 bg-cyan-300/10'
                      : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/8'
                  }`}
                >
                  <Icon className="h-5 w-5 text-cyan-200" />
                  <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{item.tip}</p>
                </button>
              )
            })}
          </div>
        </SurfaceCard>

        <div className="grid gap-8 lg:grid-cols-[1.06fr_0.94fr]">
          <SurfaceCard>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/8 text-cyan-200">
                <ActiveIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-cyan-300">{activeModule.title}</p>
                <h2 className="mt-2 font-display text-3xl text-white">今日训练场</h2>
              </div>
            </div>

            <div className="mt-6 rounded-[24px] border border-white/10 bg-slate-950/35 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">训练提示</p>
              <p className="mt-3 text-sm leading-7 text-slate-200">{activeModule.prompt}</p>
              <div className="mt-5 grid gap-3 md:grid-cols-3">
                {[32, 58, 74, 52, 80, 64, 92, 48, 61].map((value, index) => (
                  <div key={index} className="flex items-end gap-2">
                    <div className="flex-1 rounded-full bg-white/8">
                      <div className="rounded-full bg-gradient-to-t from-cyan-300 to-fuchsia-400" style={{ height: `${value}px` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-[24px] border border-white/10 bg-white/5 p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">即时评估分数</p>
                  <p className="mt-2 text-4xl font-semibold text-white">{score}</p>
                </div>
                <AudioLines className="h-8 w-8 text-cyan-200" />
              </div>
              <input
                type="range"
                min={60}
                max={100}
                value={score}
                onChange={(event) => setScore(Number(event.target.value))}
                className="mt-6 w-full accent-cyan-300"
              />
              <div className="mt-4 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-400">
                <span>需要复盘</span>
                <span>良好</span>
                <span>优秀</span>
              </div>
            </div>
          </SurfaceCard>

          <SurfaceCard>
            <SectionTitle
              eyebrow="反馈引擎"
              title="一次提交，进度、推荐与复习队列同步刷新"
              description="练习结果会写入学习画像，系统用它重新排序下一步任务。"
            />
            <div className="space-y-4">
              {[
                ['识别薄弱项', '记录发音、句型、听力关键词等易错点。'],
                ['进入复习清单', '将错词与低分训练推入明日复习队列。'],
                ['推荐下一步', '动态决定继续新课还是先补练习。'],
              ].map(([title, description]) => (
                <div key={title} className="rounded-[22px] border border-white/10 bg-slate-950/35 px-4 py-4">
                  <div className="flex items-center gap-3 text-white">
                    <CheckCheck className="h-4 w-4 text-cyan-300" />
                    <span className="font-medium">{title}</span>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-slate-300">{description}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={submitting}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[18px] bg-white px-5 py-3 text-sm font-medium text-slate-950 transition hover:translate-y-[-1px] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? '正在同步...' : '提交训练结果'}
            </button>

            <div className="mt-5 rounded-[24px] border border-dashed border-cyan-300/30 bg-cyan-300/10 px-4 py-4 text-sm leading-7 text-cyan-50">
              {feedback || '完成提交后，这里会显示即时反馈、累计学习时长和连胜变化。'}
            </div>
          </SurfaceCard>
        </div>
      </div>
    </AppLayout>
  )
}
