import { useState, useMemo } from "react";
import type { Course } from "../types/course";
import type { Level } from "../types/courseLevel";

export function useCourseFilters(courses: Course[]) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLevel, setSelectedLevel] = useState<Level | "all">("all");

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchSearch = course.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchLevel =
        selectedLevel === "all" || course.level === selectedLevel;
      return matchSearch && matchLevel;
    });
  }, [courses, searchTerm, selectedLevel]);

  return {
    searchTerm,
    setSearchTerm,
    selectedLevel,
    setSelectedLevel,
    filteredCourses,
  };
}

