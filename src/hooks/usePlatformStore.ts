import { create } from 'zustand'
import type { UserProfile } from '@/types/platform'

interface PlatformState {
  token: string
  currentUser: UserProfile | null
  activeLanguage: 'en' | 'ja' | 'ko'
  setSession: (payload: { token: string; user: UserProfile }) => void
  clearSession: () => void
  setActiveLanguage: (language: 'en' | 'ja' | 'ko') => void
}

export const usePlatformStore = create<PlatformState>((set) => ({
  token: '',
  currentUser: null,
  activeLanguage: 'en',
  setSession: ({ token, user }) =>
    set({
      token,
      currentUser: user,
      activeLanguage: user.targetLanguages[0] ?? 'en',
    }),
  clearSession: () =>
    set({
      token: '',
      currentUser: null,
    }),
  setActiveLanguage: (language) =>
    set({
      activeLanguage: language,
    }),
}))
