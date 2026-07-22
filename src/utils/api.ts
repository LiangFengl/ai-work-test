import type {
  CommunityData,
  DashboardData,
  LearningData,
  OverviewData,
  PracticeType,
  UserProfile,
} from '@/types/platform'

interface ApiEnvelope<T> {
  success: boolean
  data?: T
  user?: UserProfile
  token?: string
  error?: string
}

async function request<T>(input: RequestInfo, init?: RequestInit) {
  const response = await fetch(input, {
    headers: {
      'Content-Type': 'application/json',
    },
    ...init,
  })

  const payload = (await response.json()) as ApiEnvelope<T>

  if (!response.ok || !payload.success) {
    throw new Error(payload.error ?? '请求失败')
  }

  return payload
}

export async function fetchOverview() {
  const payload = await request<OverviewData>('/api/platform/overview')
  return payload.data as OverviewData
}

export async function fetchLearningData() {
  const payload = await request<LearningData>('/api/platform/learn')
  return payload.data as LearningData
}

export async function fetchDashboard(userId?: string) {
  const query = userId ? `?userId=${userId}` : ''
  const payload = await request<DashboardData>(`/api/platform/dashboard${query}`)
  return payload.data as DashboardData
}

export async function fetchCommunity() {
  const payload = await request<CommunityData>('/api/platform/community')
  return payload.data as CommunityData
}

export async function login(email: string, password: string) {
  return request<undefined>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
}

export async function register(data: {
  nickname: string
  email: string
  password: string
  targetLanguages: string[]
  learningGoal: string
}) {
  return request<undefined>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export async function submitPractice(payload: {
  userId?: string
  moduleType: PracticeType
  score: number
  durationSeconds: number
}) {
  const response = await request<{
    message: string
    updatedMinutes: number
    updatedStreak: number
    totalSubmissions: number
  }>('/api/platform/practice', {
    method: 'POST',
    body: JSON.stringify(payload),
  })

  return response.data as {
    message: string
    updatedMinutes: number
    updatedStreak: number
    totalSubmissions: number
  }
}
