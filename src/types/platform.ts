export type LanguageCode = 'en' | 'ja' | 'ko'
export type PracticeType = 'vocabulary' | 'grammar' | 'speaking' | 'listening'

export interface UserProfile {
  id: string
  nickname: string
  email: string
  targetLanguages: LanguageCode[]
  currentLevel: string
  learningGoal: string
  streakDays: number
  minutesLearned: number
}

export interface OverviewData {
  brand: {
    name: string
    slogan: string
    statement: string
  }
  user: UserProfile
  languages: Array<{
    code: LanguageCode
    name: string
    label: string
    accent: string
    levelSystem: string
    immersion: string
  }>
  featuredCourses: Array<{
    id: string
    language: LanguageCode
    level: string
    title: string
    tagline: string
    completionRate: number
    lessonCount: number
    focus: string[]
  }>
  practiceModules: Array<{
    id: PracticeType
    title: string
    description: string
    highlight: string
  }>
  communityHighlights: Array<{
    id: string
    author: string
    targetLanguage: LanguageCode
    streak: number
    content: string
    likes: number
    replies: number
  }>
  quickStats: Array<{
    label: string
    value: string
  }>
  recommendation: {
    focus: string[]
    dailyTasks: Array<{
      id: string
      type: 'course' | 'practice' | 'review' | 'community'
      title: string
      estimatedMinutes: number
    }>
  }
}

export interface LearningData {
  languages: OverviewData['languages']
  courses: OverviewData['featuredCourses']
  studyModes: Array<{
    title: string
    description: string
  }>
}

export interface DashboardData {
  user: UserProfile
  streakDays: number
  minutesLearned: number
  completionRate: number
  masteredWords: number
  speakingScore: number
  weeklyTrend: number[]
  studyHeatmap: number[][]
  skillMatrix: Array<{
    skill: string
    score: number
  }>
  reviewQueue: string[]
  dailyTasks: OverviewData['recommendation']['dailyTasks']
  recommendations: string[]
}

export interface CommunityData {
  posts: OverviewData['communityHighlights']
  challenges: Array<{
    id: string
    title: string
    participants: number
    reward: string
  }>
  achievements: Array<{
    id: string
    title: string
    detail: string
    progress: number
  }>
  leaderboard: Array<{
    rank: number
    name: string
    points: number
    language: LanguageCode
  }>
}
