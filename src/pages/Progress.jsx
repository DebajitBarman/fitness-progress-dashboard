import MainLayout from "../layouts/MainLayout";
import SummaryCards from "../components/progress/SummaryCards";
import WorkoutTypeChart from "../components/progress/WorkoutTypeChart";
import AchievementCards from "../components/progress/AchievementCards";

import WeightChart from "../components/charts/WeightChart";
import CaloriesChart from "../components/charts/CaloriesChart";

import { useWorkout } from "../context/WorkoutContext";

function Progress() {
  const {
    workouts,
    totalCalories,
    totalDuration,
    totalWorkouts,
  } = useWorkout();

  const totalWater = workouts.reduce(
    (sum, workout) => sum + Number(workout.water || 0),
    0
  );

  const avgCalories =
    totalWorkouts > 0
      ? Math.round(totalCalories / totalWorkouts)
      : 0;

  return (
    <MainLayout>
      <h1 className="text-4xl font-bold text-slate-700 mb-8">
        Progress Analytics
      </h1>

      {/* Existing Summary Cards */}
      <SummaryCards />

      {/* Weekly Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">

        <div className="bg-white rounded-2xl shadow-md p-6">
          <p className="text-gray-500">
            Total Workouts
          </p>

          <h2 className="text-4xl font-bold text-blue-600 mt-2">
            {totalWorkouts}
          </h2>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <p className="text-gray-500">
            Calories Burned
          </p>

          <h2 className="text-4xl font-bold text-red-500 mt-2">
            {totalCalories}
          </h2>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <p className="text-gray-500">
            Workout Time
          </p>

          <h2 className="text-4xl font-bold text-cyan-500 mt-2">
            {totalDuration} min
          </h2>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <p className="text-gray-500">
            Water Intake
          </p>

          <h2 className="text-4xl font-bold text-green-500 mt-2">
            {totalWater.toFixed(1)} L
          </h2>
        </div>

      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">

        <CaloriesChart />

        <WeightChart />

      </div>

      {/* Workout Type */}
      <div className="mt-8">
        <WorkoutTypeChart />
      </div>

      {/* Performance Summary */}
      <div className="bg-white rounded-2xl shadow-md p-6 mt-8">

        <h2 className="text-2xl font-semibold mb-6">
          Performance Summary
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div>
            <p className="text-gray-500">
              Average Calories / Workout
            </p>

            <h3 className="text-3xl font-bold mt-2">
              {avgCalories} kcal
            </h3>
          </div>

          <div>
            <p className="text-gray-500">
              Workout Types
            </p>

            <h3 className="text-3xl font-bold mt-2">
              {new Set(workouts.map((w) => w.type)).size}
            </h3>
          </div>

          <div>
            <p className="text-gray-500">
              Latest Weight
            </p>

            <h3 className="text-3xl font-bold mt-2">
              {workouts.length > 0
                ? `${workouts[workouts.length - 1].weight} kg`
                : "-"}
            </h3>
          </div>

        </div>

      </div>

      {/* Achievements */}
      <div className="mt-8">
        <AchievementCards />
      </div>

    </MainLayout>
  );
}

export default Progress;