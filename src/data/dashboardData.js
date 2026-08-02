import {
  Flame,
  Footprints,
  Droplets,
  HeartPulse,
} from "lucide-react";

export const dashboardStats = [
  {
    id: 1,
    title: "Calories",
    value: "2200 kcal",
    subtitle: "+12% from yesterday",
    icon: Flame,
    color: "text-red-500",
    bg: "bg-red-100",
  },
  {
    id: 2,
    title: "Steps",
    value: "10,890",
    subtitle: "Goal: 12,000",
    icon: Footprints,
    color: "text-blue-500",
    bg: "bg-blue-100",
  },
  {
    id: 3,
    title: "Water Intake",
    value: "3.5 L",
    subtitle: "Goal: 4 L",
    icon: Droplets,
    color: "text-cyan-500",
    bg: "bg-cyan-100",
  },
  {
    id: 4,
    title: "BMI",
    value: "22.4",
    subtitle: "Healthy",
    icon: HeartPulse,
    color: "text-green-500",
    bg: "bg-green-100",
  },
];