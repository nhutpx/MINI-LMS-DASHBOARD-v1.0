import { LEVELS, type Level } from "../../types/courseLevel";

interface CourseFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedLevel: Level | "all";
  onLevelChange: (value: Level | "all") => void;
}

function CourseFilters({
  searchTerm,
  onSearchChange,
  selectedLevel,
  onLevelChange,
}: CourseFiltersProps) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
      <input
        type="text"
        value={searchTerm}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => onSearchChange(e.target.value)}
        placeholder="Search courses..."
        className="w-full rounded-lg border border-gray-300 
        px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none sm:max-w-xs"
      />

      <select
        value={selectedLevel}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
          onLevelChange(e.target.value as Level | "all")
        }
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm
         focus:border-indigo-500 focus:outline-none"
      >
        {LEVELS.map((lvl) => (
          <option key={lvl.value} value={lvl.value}>
            {lvl.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CourseFilters;