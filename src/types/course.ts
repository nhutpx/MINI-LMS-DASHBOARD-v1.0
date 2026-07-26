export interface Course {
    id: string
    title: string
    category: string
    instructor: string
    thumbnail: string
    price: number
    rating: number
    studentsCount: number
    level: 'Beginner' | 'Intermediate' | 'Advanced'
    description: string
    duration: string
}

export interface User {
  id: string
  name: string
  email: string
}

interface AuthState {
  isLoggedIn: boolean
  user: User | null
}