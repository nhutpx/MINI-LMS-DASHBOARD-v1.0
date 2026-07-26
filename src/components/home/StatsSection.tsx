import Icon from "../atooms/Icons";
import type { IconName } from "../atooms/Icons";

interface StatItem {
  iconName: IconName;
  iconColor: string; 
  iconWrapperClass: string;
  value: string;
  label: string;
}

const stats: StatItem[] = [
  {
    iconName: "users",
    iconColor: "#810cf8",
    iconWrapperClass: "bg-indigo-500/20",
    value: "10k+",
    label: "Active Students",
  },
  {
    iconName: "award",
    iconColor: "#c085fc",
    iconWrapperClass: "bg-purple-500/20",
    value: "120+",
    label: "Expert Instructors",
  },
  {
    iconName: "zap",
    iconColor: "#4ade82",
    iconWrapperClass: "bg-green-500/20",
    value: "500+",
    label: "High-Quality Courses",
  },
];

export default function StatsSection() {
  return (
    <section className="bg-gray-800 px-6 py-14">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center text-center">
            <div className={`mb-3 flex h-12 w-12 items-center 
                justify-center rounded-xl ${stat.iconWrapperClass}`}>
              <Icon name={stat.iconName} size={22} color={stat.iconColor} />
            </div>
            <span className="text-3xl font-bold text-white">{stat.value}</span>
            <span className="mt-1 text-sm text-gray-400">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
