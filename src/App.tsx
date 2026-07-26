import { useEffect } from 'react';
import {BrowserRouter} from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { useAppDispatch } from './hooks/reduxHooks';
import { loadCourses } from './features/courses/coursesSlice';
import './index.css';

export default function App() {
  const dispatch = useAppDispatch()

  useEffect(()=>{
    dispatch(loadCourses())
  },[dispatch])
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}