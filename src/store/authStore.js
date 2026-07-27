import { create } from 'zustand'

const mockUser = {
  id: '1',
  name: 'Carlos Mendoza',
  email: 'carlos@ejemplo.com',
  role: 'student',
  avatar: null,
  bio: 'Apasionado por la tecnología y el aprendizaje continuo.',
  joinedAt: '2025-03-15',
  coursesCompleted: 8,
  certificationsEarned: 5,
  hoursLearned: 124,
}

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  login: (role = 'student') => {
    const users = {
      student: mockUser,
      admin: { ...mockUser, id: '2', name: 'Admin Principal', email: 'admin@aprendecode.com', role: 'admin' },
      enterprise: { ...mockUser, id: '3', name: 'María García', email: 'maria@empresa.com', role: 'enterprise', company: 'TechCorp Solutions' },
      mentor: { ...mockUser, id: '4', name: 'Dr. Roberto Silva', email: 'roberto@aprendecode.com', role: 'mentor', specialty: 'No-Code Development' },
      crm: { ...mockUser, id: '5', name: 'Ana Martínez', email: 'ana@aprendecode.com', role: 'crm', title: 'Account Manager' },
    }
    set({ user: users[role] || users.student, isAuthenticated: true })
  },
  logout: () => set({ user: null, isAuthenticated: false }),
  updateProfile: (data) => set((state) => ({ user: { ...state.user, ...data } })),
}))
