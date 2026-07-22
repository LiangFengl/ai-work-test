import { useEffect, useState } from 'react'
import { Flame, Medal, MessageCircleMore, Sparkles, Trophy, UsersRound } from 'lucide-react'
import AppLayout from '@/components/AppLayout'
import SectionTitle from '@/components/SectionTitle'
import SurfaceCard from '@/components/SurfaceCard'
import type { CommunityData } from '@/types/platform'
import { fetchCommunity } from '@/utils/api'

const languageNames = {
  en: '英语',
  ja: '日语',
  ko: '韩语',
}

export default function Community() {
  const [data, setData] = useState<CommunityData | null>(null)

  useEffect(() => {
    fetchCommunity().then(setData)
  }, [])

  return (
    <AppLayout>
      <div className="space-y-8">
        <SurfaceCard>
          <SectionTitle
            eyebrow="社区与成就"
            title="让公开表达、协作反馈与成长奖励一起发生"
            description="社区不是附属功能，而是保持学习节奏与输出密度的重要动力系统。"
          />
          <div className="grid gap-4 md:grid-cols-3">
            {data?.challenges.map((challenge) => (
              <div key={challenge.id} className="rounded-[24px] border border-white/10 bg-gradient-to-br from-white/8 to-white/4 p-5">
                <UsersRound className="h-5 w-5 text-cyan-300" />
                <h3 className="mt-4 text-lg font-semibold text-white">{challenge.title}</h3>
                <p className="mt-3 text-sm text-slate-300">{challenge.participants} 人参与</p>
                <p className="mt-2 text-sm leading-7 text-cyan-100">{challenge.reward}</p>
              </div>
            ))}
          </div>
        </SurfaceCard>

        <div className="grid gap-8 lg:grid-cols-[1.04fr_0.96fr]">
          <SurfaceCard>
            <SectionTitle
              eyebrow="讨论流"
              title="真实经验与学习笔记，会持续喂养平台活力"
              description="帖子流支持打卡、问答和经验分享，优质内容可被系统推荐至首页。"
            />
            <div className="space-y-4">
              {data?.posts.map((post) => (
                <div key={post.id} className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-sm font-medium text-white">
                        {post.author.slice(0, 1)}
                      </div>
                      <div>
                        <p className="font-medium text-white">{post.author}</p>
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{languageNames[post.targetLanguage]}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">
                      <Flame className="h-3.5 w-3.5 text-amber-300" />
                      {post.streak} 天连学
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-200">{post.content}</p>
                  <div className="mt-4 flex gap-4 text-sm text-slate-400">
                    <span className="inline-flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-cyan-300" />
                      {post.likes} 点赞
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <MessageCircleMore className="h-4 w-4 text-cyan-300" />
                      {post.replies} 回复
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </SurfaceCard>

          <div className="space-y-8">
            <SurfaceCard>
              <SectionTitle
                eyebrow="成就徽章"
                title="把坚持和高质量输出及时兑现成反馈"
                description="成就系统通过进度条、积分和专属奖励强化正向循环。"
              />
              <div className="space-y-4">
                {data?.achievements.map((badge) => (
                  <div key={badge.id} className="rounded-[24px] border border-white/10 bg-slate-950/35 p-5">
                    <div className="flex items-center gap-3">
                      <Medal className="h-5 w-5 text-amber-300" />
                      <div>
                        <p className="font-medium text-white">{badge.title}</p>
                        <p className="text-sm text-slate-400">{badge.detail}</p>
                      </div>
                    </div>
                    <div className="mt-4 h-2 rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-gradient-to-r from-amber-300 to-orange-500" style={{ width: `${badge.progress}%` }} />
                    </div>
                    <p className="mt-2 text-xs uppercase tracking-[0.18em] text-slate-400">{badge.progress}% 完成</p>
                  </div>
                ))}
              </div>
            </SurfaceCard>

            <SurfaceCard>
              <SectionTitle
                eyebrow="排行榜"
                title="让优秀节奏可见，也让普通学习者获得追赶目标"
                description="榜单以积分、活跃度与内容贡献综合排序。"
              />
              <div className="space-y-3">
                {data?.leaderboard.map((item) => (
                  <div key={item.rank} className="flex items-center justify-between rounded-[22px] border border-white/10 bg-white/5 px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/8 text-sm font-medium text-white">
                        {item.rank}
                      </div>
                      <div>
                        <p className="font-medium text-white">{item.name}</p>
                        <p className="text-xs uppercase tracking-[0.18em] text-slate-400">{languageNames[item.language]}</p>
                      </div>
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-sm text-slate-200">
                      <Trophy className="h-4 w-4 text-amber-300" />
                      {item.points}
                    </div>
                  </div>
                ))}
              </div>
            </SurfaceCard>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
