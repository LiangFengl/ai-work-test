export type LanguageCode = 'en' | 'ja' | 'ko'
export type PracticeType = 'vocabulary' | 'grammar' | 'speaking' | 'listening'

export interface PlatformUser {
  id: string
  nickname: string
  email: string
  password: string
  targetLanguages: LanguageCode[]
  currentLevel: string
  learningGoal: string
  streakDays: number
  minutesLearned: number
}

export interface PublicUserProfile {
  id: string
  nickname: string
  email: string
  targetLanguages: LanguageCode[]
  currentLevel: string
  learningGoal: string
  streakDays: number
  minutesLearned: number
}

interface CourseItem {
  id: string
  language: LanguageCode
  level: string
  title: string
  tagline: string
  completionRate: number
  lessonCount: number
  focus: string[]
}

interface PracticeSubmission {
  userId: string
  moduleType: PracticeType
  score: number
  durationSeconds: number
  weaknesses: string[]
}

const languages = [
  {
    code: 'en',
    name: '英语',
    label: 'English',
    accent: 'from-cyan-400 to-sky-500',
    levelSystem: 'CEFR',
    immersion: '商务沟通、旅行会话与全球内容阅读',
  },
  {
    code: 'ja',
    name: '日语',
    label: 'Japanese',
    accent: 'from-fuchsia-400 to-rose-500',
    levelSystem: 'JLPT',
    immersion: '动漫对话、留学面试与职场礼貌表达',
  },
  {
    code: 'ko',
    name: '韩语',
    label: 'Korean',
    accent: 'from-amber-300 to-orange-500',
    levelSystem: 'TOPIK',
    immersion: '韩流文化、日常口语与考试写作训练',
  },
] as const

const courseCatalog: CourseItem[] = [
  {
    id: 'en-a2-survival',
    language: 'en',
    level: 'CEFR A2',
    title: '英语生存对话营',
    tagline: '围绕机场、酒店、会议与社交场景构建高频表达',
    completionRate: 72,
    lessonCount: 18,
    focus: ['生存会话', '听力抓关键信息', '场景表达'],
  },
  {
    id: 'en-b1-speaking',
    language: 'en',
    level: 'CEFR B1',
    title: '英语口语表达进阶',
    tagline: '训练观点表达、复述能力与面试回答结构',
    completionRate: 48,
    lessonCount: 22,
    focus: ['观点输出', '即兴表达', '面试回答'],
  },
  {
    id: 'ja-n5-foundation',
    language: 'ja',
    level: 'JLPT N5',
    title: '日语五十音到 N5',
    tagline: '用文化故事串联字词、助词和基础句型',
    completionRate: 84,
    lessonCount: 20,
    focus: ['假名识读', '基础语法', '入门听力'],
  },
  {
    id: 'ja-n3-dialogue',
    language: 'ja',
    level: 'JLPT N3',
    title: '日语场景会话实验室',
    tagline: '通过便利店、职场与社交脚本提升会话反应速度',
    completionRate: 35,
    lessonCount: 16,
    focus: ['敬体转换', '场景反应', '语感强化'],
  },
  {
    id: 'ko-topik1-core',
    language: 'ko',
    level: 'TOPIK I',
    title: '韩语基础挑战',
    tagline: '从收音、变音到日常问答，建立稳固输入输出能力',
    completionRate: 57,
    lessonCount: 19,
    focus: ['发音规则', '高频词汇', '听力入门'],
  },
  {
    id: 'ko-topik2-writing',
    language: 'ko',
    level: 'TOPIK II',
    title: '韩语写作与听力跃迁',
    tagline: '围绕考试与真实语境训练复杂句与长文本理解',
    completionRate: 41,
    lessonCount: 24,
    focus: ['写作结构', '长听力', '连接词使用'],
  },
]

const practiceModules = [
  {
    id: 'vocabulary',
    title: '单词记忆',
    description: '用闪卡、例句回填和遗忘曲线提醒加固词汇网络。',
    highlight: '今日待复习 28 个词',
  },
  {
    id: 'grammar',
    title: '语法练习',
    description: '通过拖拽排序、改错与语块重组理解语法在真实语境中的用法。',
    highlight: '本周句型正确率 83%',
  },
  {
    id: 'speaking',
    title: '口语跟读',
    description: '逐句跟读与即时评分结合，强化发音、重音与节奏控制。',
    highlight: '发音流畅度可提升 11%',
  },
  {
    id: 'listening',
    title: '听力训练',
    description: '从关键词抓取到精听听写，兼顾考试与真实场景听力。',
    highlight: '推荐精听任务 3 组',
  },
] as const

const communityPosts = [
  {
    id: 'post-1',
    author: 'Mika',
    targetLanguage: 'ja',
    streak: 19,
    content: '今天终于把 JLPT N4 的助词题刷完了，整理了一份「で / に / を」的区别笔记，欢迎一起补充。',
    likes: 86,
    replies: 14,
  },
  {
    id: 'post-2',
    author: 'Jisoo',
    targetLanguage: 'ko',
    streak: 31,
    content: '分享一个韩语 shadowing 小技巧：先 0.8 倍速跟读，再逐步升到原速，口型会更稳定。',
    likes: 64,
    replies: 9,
  },
  {
    id: 'post-3',
    author: 'Ethan',
    targetLanguage: 'en',
    streak: 42,
    content: '本周英语面试打卡第 5 天，今天练的是「How do you handle conflict?」，欢迎交换答案。',
    likes: 112,
    replies: 21,
  },
]

const achievements = [
  {
    id: 'badge-streak',
    title: '七日沉浸者',
    detail: '连续学习 7 天解锁',
    progress: 100,
  },
  {
    id: 'badge-voice',
    title: '发音雕刻师',
    detail: '口语跟读均分达到 90 分',
    progress: 76,
  },
  {
    id: 'badge-social',
    title: '社区引路人',
    detail: '发布 10 条高质量学习笔记',
    progress: 40,
  },
]

const leaderboard = [
  { rank: 1, name: 'Airi', points: 3850, language: 'ja' },
  { rank: 2, name: 'Leo', points: 3590, language: 'en' },
  { rank: 3, name: 'Minseo', points: 3410, language: 'ko' },
  { rank: 4, name: 'You', points: 2890, language: 'en' },
] as const

const studyHeatmap = [
  [5, 8, 6, 7, 10, 4, 0],
  [2, 9, 12, 8, 7, 6, 5],
  [4, 4, 11, 9, 8, 3, 7],
  [8, 10, 9, 12, 6, 5, 4],
] as const

const users: PlatformUser[] = [
  {
    id: 'user-demo',
    nickname: 'Luna',
    email: 'learner@example.com',
    password: 'demo123456',
    targetLanguages: ['en', 'ja'],
    currentLevel: '英语 B1 / 日语 N4',
    learningGoal: '90 天内强化口语表达并准备海外交流',
    streakDays: 16,
    minutesLearned: 1240,
  },
]

const practiceHistory: PracticeSubmission[] = []

function buildTasks(user: PlatformUser) {
  return [
    {
      id: 'task-1',
      type: 'course',
      title: `${user.targetLanguages[0] === 'ja' ? '日语' : '英语'}情景课第 3 单元`,
      estimatedMinutes: 22,
    },
    {
      id: 'task-2',
      type: 'practice',
      title: '口语跟读 12 分钟',
      estimatedMinutes: 12,
    },
    {
      id: 'task-3',
      type: 'review',
      title: '复习昨日错词 28 个',
      estimatedMinutes: 10,
    },
    {
      id: 'task-4',
      type: 'community',
      title: '发布一条学习打卡',
      estimatedMinutes: 6,
    },
  ]
}

function buildSkillMatrix() {
  return [
    { skill: '词汇', score: 82 },
    { skill: '语法', score: 77 },
    { skill: '听力', score: 74 },
    { skill: '口语', score: 69 },
    { skill: '阅读', score: 80 },
  ]
}

function findUser(email: string) {
  return users.find((user) => user.email.toLowerCase() === email.toLowerCase())
}

function sanitizeUser(user: PlatformUser): PublicUserProfile {
  return {
    id: user.id,
    nickname: user.nickname,
    email: user.email,
    targetLanguages: user.targetLanguages,
    currentLevel: user.currentLevel,
    learningGoal: user.learningGoal,
    streakDays: user.streakDays,
    minutesLearned: user.minutesLearned,
  }
}

export function createToken(userId: string) {
  return `demo-token-${userId}`
}

export function getUserById(userId?: string) {
  if (!userId) {
    return users[0]
  }

  return users.find((user) => user.id === userId) ?? users[0]
}

export function getPublicUserById(userId?: string) {
  return sanitizeUser(getUserById(userId))
}

export function registerUser(payload: {
  nickname?: string
  email?: string
  password?: string
  targetLanguages?: LanguageCode[]
  learningGoal?: string
}) {
  if (!payload.nickname || !payload.email || !payload.password) {
    return { error: '请填写昵称、邮箱与密码。' }
  }

  if (findUser(payload.email)) {
    return { error: '该邮箱已注册，请直接登录。' }
  }

  const nextUser: PlatformUser = {
    id: `user-${users.length + 1}`,
    nickname: payload.nickname,
    email: payload.email,
    password: payload.password,
    targetLanguages: payload.targetLanguages?.length ? payload.targetLanguages : ['en'],
    currentLevel: '入门阶段',
    learningGoal: payload.learningGoal ?? '建立稳定的语言学习习惯',
    streakDays: 1,
    minutesLearned: 35,
  }

  users.push(nextUser)

  return {
    token: createToken(nextUser.id),
    user: sanitizeUser(nextUser),
  }
}

export function loginUser(payload: { email?: string; password?: string }) {
  if (!payload.email || !payload.password) {
    return { error: '请输入邮箱与密码。' }
  }

  const user = findUser(payload.email)

  if (!user || user.password !== payload.password) {
    return { error: '账号或密码不正确。可使用 learner@example.com / demo123456 体验。' }
  }

  return {
    token: createToken(user.id),
    user: sanitizeUser(user),
  }
}

export function getPlatformOverview(userId?: string) {
  const user = getUserById(userId)

  return {
    brand: {
      name: 'LinguaVerse',
      slogan: '沉浸式多语种学习平台',
      statement: '把课程体系、互动练习、进度追踪和学习社区压缩进一条连续的成长路径。',
    },
    user: sanitizeUser(user),
    languages,
    featuredCourses: courseCatalog,
    practiceModules,
    communityHighlights: communityPosts.slice(0, 2),
    quickStats: [
      { label: '累计学习时长', value: `${user.minutesLearned} 分钟` },
      { label: '当前连胜', value: `${user.streakDays} 天` },
      { label: '本周完成率', value: '81%' },
      { label: '推荐命中度', value: '92%' },
    ],
    recommendation: {
      focus: ['口语流畅度', '高频词复现', '日语敬体转换'],
      dailyTasks: buildTasks(user),
    },
  }
}

export function getLearningData() {
  return {
    languages,
    courses: courseCatalog,
    studyModes: [
      {
        title: '分级路径',
        description: '按 CEFR、JLPT、TOPIK 逐级解锁，从输入到输出循序渐进。',
      },
      {
        title: '沉浸单元',
        description: '每个单元串联词汇、语法、听力、口语与文化提示，形成完整场景学习。',
      },
      {
        title: '阶段测评',
        description: '通过阶段考核生成能力标签，自动驱动后续内容推荐。',
      },
    ],
  }
}

export function getDashboardData(userId?: string) {
  const user = getUserById(userId)

  return {
    user: sanitizeUser(user),
    streakDays: user.streakDays,
    minutesLearned: user.minutesLearned,
    completionRate: 81,
    masteredWords: 468,
    speakingScore: 88,
    weeklyTrend: [52, 64, 59, 71, 74, 82, 88],
    studyHeatmap,
    skillMatrix: buildSkillMatrix(),
    reviewQueue: ['商务口语高频词 18 个', '日语动词变形 2 组', '韩语连音听写 1 组'],
    dailyTasks: buildTasks(user),
    recommendations: [
      '先完成 12 分钟口语跟读，再进入英语面试模块，系统会更准确修正发音薄弱点。',
      '日语敬体转换错误率偏高，建议插入 1 组改错训练后再看新课。',
      '你在社区更偏好实战话题，适合加入“30 天开口挑战”。',
    ],
  }
}

export function getCommunityData() {
  return {
    posts: communityPosts,
    challenges: [
      { id: 'challenge-1', title: '7 天口语开口计划', participants: 1280, reward: '专属发音徽章' },
      { id: 'challenge-2', title: '英语面试答题打卡', participants: 760, reward: '社区热榜加权推荐' },
      { id: 'challenge-3', title: '日语句型复现周', participants: 540, reward: 'N4 强化学习包' },
    ],
    achievements,
    leaderboard,
  }
}

export function submitPractice(payload: {
  userId?: string
  moduleType?: PracticeType
  score?: number
  durationSeconds?: number
}) {
  if (!payload.moduleType || typeof payload.score !== 'number') {
    return { error: '练习类型和成绩不能为空。' }
  }

  const user = getUserById(payload.userId)
  const durationSeconds = payload.durationSeconds ?? 600

  practiceHistory.push({
    userId: user.id,
    moduleType: payload.moduleType,
    score: payload.score,
    durationSeconds,
    weaknesses:
      payload.moduleType === 'speaking'
        ? ['重音控制', '句尾停顿']
        : payload.moduleType === 'listening'
          ? ['长句关键词抓取']
          : ['复现率不足'],
  })

  user.minutesLearned += Math.round(durationSeconds / 60)
  user.streakDays += payload.score >= 80 ? 1 : 0

  return {
    success: true,
    feedback: {
      message:
        payload.moduleType === 'speaking'
          ? '语音稳定性不错，建议继续加强重音和连读。'
          : payload.moduleType === 'listening'
            ? '对主题词抓取较好，长句信息还可以再拆分训练。'
            : '基础表现稳定，建议将错题加入明日复习。'
      ,
      updatedMinutes: user.minutesLearned,
      updatedStreak: user.streakDays,
      totalSubmissions: practiceHistory.length,
    },
  }
}
