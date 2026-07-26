import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Course } from "../../types/course";
import { coursesMock, enrolledCourseIds } from "../../data/coursesMock";

interface CoursesState{
    items: Course[]
    favoriteIds: string[]
    enrolleIds:string[]
}

const initialState: CoursesState = {
    items: coursesMock,
    favoriteIds:[],
    enrolleIds: enrolledCourseIds,
}

const coursesSlice= createSlice({
    name:'courses',
    initialState,
    reducers:{
        toggleFavorite: (state, action:PayloadAction<string>)=>{
            const courseId = action.payload
            const index=state.favoriteIds.indexOf(courseId)
            if (index===-1){
                state.favoriteIds.push(courseId)
            }else{
                state.favoriteIds.splice(index,1)
            }
        },

    }
})

export const {toggleFavorite}= coursesSlice.actions
export default coursesSlice.reducer