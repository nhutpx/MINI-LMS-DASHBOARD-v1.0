import type {Course} from '../types/course';

export const coursesMock: Course[] = [
    {
    id: '1',
    title: 'Introduction to TypeScript',
    category: 'Programming',
    instructor: 'John Doe',
    thumbnail: 'https://cdn-media-0.freecodecamp.org/2022/03/photo-1619410283995-43d9134e7656.jpeg',
    price: 49.99,
    rating: 4.5,
    studentsCount: 1200,
    level: 'Beginner',
    description: 'Learn the basics of TypeScript, a powerful typed superset of JavaScript that compiles to plain JavaScript.',
    duration: '6 weeks'
},
{
    id: '2',
    title: 'Advanced React Patterns',
    category: 'Web Development',
    instructor: 'Jane Smith',
    thumbnail: 'https://miro.medium.com/v2/resize:fit:1400/0*J2rck5SCjeNxAwjY',
    price: 79.99,
    rating: 4.8,
    studentsCount: 800,
    level: 'Advanced',
    description: 'Master advanced patterns in React to build scalable and maintainable applications.',
    duration: '2 months'

},
{
    id: '3',
    title: 'javaScript for Beginners',
    category: 'Programming',
    instructor: 'Alice Johnson',
    thumbnail: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQciSnVmCpOOTAbuxSY4abemCYNuM8q49eTtFEp0Km2qEEJpj0EOMyU4KN&s=10',
    price: 49.99,
    rating: 4.6,
    studentsCount: 1560,
    level: 'Beginner',
    description: 'Start your journey into programming with this comprehensive JavaScript course for beginners.',
    duration: '8 weeks'
},
{
    id: '4',
    title: 'Front-End Web Development with React',
    category: 'Web Development',
    instructor: 'Michael Brown',
    thumbnail: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHc9a1bKQIPP6EmKvZof_LTqZpWx1GTij0OxrhZ-Ezp9ovL9OybJ4m1Rc&s=10',
    price: 159.99,
    rating: 4.7,
    studentsCount: 950,
    level: 'Intermediate',
    description: 'Learn how to build dynamic and responsive web applications using React, one of the most popular front-end libraries.',
    duration: '5 months'
},
{
    id: '5',
    title: 'Back-End Development with Node.js',
    category: 'Web Development',
    instructor: 'Emily Davis',
    thumbnail: 'https://cdn4.vieclam24h.vn/Backend_la_gi_5_1_755e5b5533.jpeg',
    price: 299.99,
    rating: 4.9,
    studentsCount: 1100,
    level: 'Advanced',
    description: 'Dive into back-end development with Node.js and learn how to build scalable server-side applications.',
    duration: '4 months'
},
{
    id: '6',
    title: 'Full-Stack Web Development Bootcamp',
    category: 'Web Development',
    instructor: 'David Wilson',
    thumbnail: 'https://cdn2.fptshop.com.vn/unsafe/Uploads/images/tin-tuc/166182/Originals/full-stack-la-gi-4.jpeg',
    price: 399.99,
    rating: 4.8,
    studentsCount: 1500,
    level: 'Intermediate',
    description: 'Become a full-stack web developer by learning both front-end and back-end technologies in this comprehensive bootcamp.',
    duration: '8 months'
},
]

export const enrolledCourseIds = ['1', '3', '5']

export function fetchCoursesMock(): Promise<Course[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const shouldFail = Math.random() < 0.1
      if (shouldFail) {
        reject(new Error('Không thể tải danh sách khóa học. Vui lòng thử lại.'))
      } else {
        resolve(coursesMock)
      }
    }, 800)
  })
}

export const enrolledProgress: Record<string, {
  progress: number
  currentModule: string
  hoursLeft: string
  hoursSpent: number
  score: number
}> = {
  '1': { progress: 65, currentModule: 'Module 3: Advanced Concepts', hoursLeft: '4h 20m left', hoursSpent: 14, score: 92 },
  '3': { progress: 32, currentModule: 'Module 4: Advanced Concepts', hoursLeft: '8h 15m left', hoursSpent: 8, score: 88 },
  '5': { progress: 100, currentModule: 'Completed', hoursLeft: '0h left', hoursSpent: 4, score: 95 },
}