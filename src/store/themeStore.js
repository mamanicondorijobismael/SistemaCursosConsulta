import { create } from 'zustand'

export const useThemeStore = create((set) => ({
  theme: 'dark',
  language: 'es',
  toggleTheme: () => set((state) => {
    const newTheme = state.theme === 'dark' ? 'light' : 'dark'
    document.documentElement.setAttribute('data-theme', newTheme)
    return { theme: newTheme }
  }),
  setLanguage: (lang) => set({ language: lang }),
}))
