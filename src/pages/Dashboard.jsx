import MainLayout from "../layouts/MainLayout";
import StatCard from "../components/cards/StatCard";
import WeightChart from "../components/charts/WeightChart";
import CaloriesChart from "../components/charts/CaloriesChart";
import WeeklyChallengeCard from "../components/cards/WeeklyChallengeCard";
import RecentWorkouts from "../components/cards/RecentWorkouts";
import WaterTracker from "../components/cards/WaterTracker";

import { useWorkout } from "../context/WorkoutContext";
import { useGoal } from "../context/GoalContext";
import { useWeekly } from "../context/WeeklyContext";

import {
  Flame,
  Dumbbell,
  Clock3,
  HeartPulse,
  Weight,
} from "lucide-react";

function Dashboard() {
  const {
    workouts,
    totalWorkouts,
    totalCalories,
    totalDuration,
  } = useWorkout();

  const { goals } = useGoal();
  const { weekData } = useWeekly();

  const profile =
    JSON.parse(localStorage.getItem("profile")) || {};

  // Weekly Goals
  const caloriesGoal = Number(goals?.caloriesGoal) || 1;
  const workoutGoal = Number(goals?.workoutGoal) || 1;
  const durationGoal =
    Number(goals?.durationGoal || 1) * workoutGoal;
  const waterGoal =
    Number(goals?.waterGoal || 1) * workoutGoal;

  // ✅ FIXED HERE
  const targetWeight =
    Number(goals?.weightGoal) || 0;

  // Today's Water Intake
const today = new Date().toISOString().split("T")[0];

const waterTaken = workouts
  .filter((workout) => workout.date === today)
  .reduce(
    (sum, workout) => sum + Number(workout.water || 0),
    0
  );

  // Latest Weight
  const latestWeight =
    workouts.length > 0 &&
    workouts[workouts.length - 1].weight
      ? Number(workouts[workouts.length - 1].weight)
      : null;

  // Completed Days
  const completedDays = workouts.map((workout) => {
    const date = new Date(workout.date);

    return date.toLocaleDateString("en-US", {
      weekday: "short",
    });
  });

  const weekDays = [
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
    "Sun",
  ];

  const dashboardStats = [
    {
      id: 1,
      title: "Calories",
      value: `${totalCalories} / ${caloriesGoal} kcal`,
      subtitle: `${Math.min(
        Math.round((totalCalories / caloriesGoal) * 100),
        100
      )}% Completed`,
      progress: Math.min(
        (totalCalories / caloriesGoal) * 100,
        100
      ),
      icon: Flame,
      color: "text-red-500",
      bg: "bg-red-100",
    },

    {
      id: 2,
      title: "Workouts",
      value: `${totalWorkouts} / ${workoutGoal}`,
      subtitle: `${Math.min(
        Math.round((totalWorkouts / workoutGoal) * 100),
        100
      )}% Completed`,
      progress: Math.min(
        (totalWorkouts / workoutGoal) * 100,
        100
      ),
      icon: Dumbbell,
      color: "text-blue-500",
      bg: "bg-blue-100",
    },

    {
      id: 3,
      title: "Workout Time",
      value: `${totalDuration} / ${durationGoal} min`,
      subtitle: `${Math.min(
        Math.round((totalDuration / durationGoal) * 100),
        100
      )}% Completed`,
      progress: Math.min(
        (totalDuration / durationGoal) * 100,
        100
      ),
      icon: Clock3,
      color: "text-cyan-500",
      bg: "bg-cyan-100",
    },

{
  id: 4,
  title: "Today's Water",
  value: `${waterTaken.toFixed(1)} / ${goals.waterGoal} L`,
  subtitle: `${Math.min(
    Math.round((waterTaken / goals.waterGoal) * 100),
    100
  )}% Completed`,
  progress: Math.min(
    (waterTaken / goals.waterGoal) * 100,
    100
  ),
  icon: HeartPulse,
  color: "text-green-500",
  bg: "bg-green-100",
},
    {
      id: 5,
      title: "Current Weight",
      value: latestWeight
        ? `${latestWeight} kg`
        : "--",
      subtitle: targetWeight
        ? `Target: ${targetWeight} kg`
        : "Target not set",
      progress:
        latestWeight && targetWeight
          ? Math.min(
              Math.max(
                (targetWeight / latestWeight) * 100,
                0
              ),
              100
            )
          : 0,
      icon: Weight,
      color: "text-purple-500",
      bg: "bg-purple-100",
    },
  ];

  return (
    <MainLayout>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-700">
          Welcome
          {profile.name ? `, ${profile.name}` : ""} 👋
        </h1>

        <p className="text-gray-500 mt-2">
          Track your fitness journey and achieve your
          weekly goals.
        </p>
      </div>

      {/* Week Tracker */}

      <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">
              Week {weekData.week}
            </h2>

            <p className="text-gray-500">
              Monday → Saturday Challenge
            </p>
          </div>

          <div className="text-right">
            <p className="text-sm text-gray-500">
              Sunday
            </p>

            <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
              Rest Day 🌴
            </span>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-3 mt-6">
          {weekDays.map((day) => {
            const completed =
              completedDays.includes(day);

            return (
              <div
                key={day}
                className={`rounded-xl p-4 text-center font-semibold transition-all ${
                  day === "Sun"
                    ? "bg-yellow-100 text-yellow-700"
                    : completed
                    ? "bg-green-500 text-white"
                    : "bg-blue-50 text-blue-700"
                }`}
              >
                <div className="text-xl">
                  {day === "Sun"
                    ? "🌴"
                    : completed
                    ? "✅"
                    : "⬜"}
                </div>

                <div className="mt-2">
                  {day}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Stats */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6">
        {dashboardStats.map((card) => (
          <StatCard
            key={card.id}
            title={card.title}
            value={card.value}
            subtitle={card.subtitle}
            progress={card.progress}
            icon={card.icon}
            color={card.color}
            bg={card.bg}
          />
        ))}
      </div>

      {/* Charts */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">
        <WeightChart />
        <CaloriesChart />
      </div>

      {/* Weekly */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">
        <WeeklyChallengeCard />
        <WaterTracker />
      </div>

      {/* Recent Workouts */}

      <div className="mt-8">
        <RecentWorkouts />
      </div>
    </MainLayout>
  );
}

export default Dashboard;