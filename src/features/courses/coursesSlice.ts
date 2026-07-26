import { createSlice, type PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import type { Course } from "../../types/course";
import { fetchCoursesMock, enrolledCourseIds } from "../../data/coursesMock";

interface CoursesState {
    items: Course[]
    favoriteIds: string[]
    enrolleIds: string[]
    status: 'idle' | 'loading' | 'succeeded' | 'failed'
    error: string | null
}

const initialState: CoursesState = {
    items: [],
    favoriteIds: [],
    enrolleIds: enrolledCourseIds,
    status: 'idle',
    error: null,
}

export const loadCourses = createAsyncThunk('courses/loadCourses', async () => {
  const courses = await fetchCoursesMock()
  return courses
})

const coursesSlice = createSlice({
    name: 'courses',
    initialState,
    reducers: {
        toggleFavorite: (state, action: PayloadAction<string>) => {
            const courseId = action.payload
            const index = state.favoriteIds.indexOf(courseId)
            if (index === -1) {
                state.favoriteIds.push(courseId)
            } else {
                state.favoriteIds.splice(index, 1)
            }
        },

    },
    extraReducers:(builder)=>{
        builder
        .addCase(loadCourses.pending, (state)=>{
            state.status='loading'
            state.error=null
        })
        .addCase(loadCourses.fulfilled, (state, action)=>{
            state.status='succeeded'
            state.items=action.payload
        })
        .addCase(loadCourses.rejected,(state,action)=>{
            state.status='failed'
            state.error=action.error.message??'An unknown error has occurred.'
        })
    }
})

export const { toggleFavorite } = coursesSlice.actions
export default coursesSlice.reducer