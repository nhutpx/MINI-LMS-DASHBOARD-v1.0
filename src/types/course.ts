export interface Course {
    id: string
    title: string
    category: string
    instructor: string
    thumbnail: string
    price: number
    rating: number
    studentscount: number
    Level: 'Beginner' | 'Intermediate' | 'Advanced'
    description: string
    duration: string
}