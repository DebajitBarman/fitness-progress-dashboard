import MainLayout from "../layouts/MainLayout";
import { useWorkout } from "../context/WorkoutContext";

function Achievements() {
  const {
    totalCalories,
    totalWorkouts,
    totalDuration,
    workouts,
  } = useWorkout();

  const totalWater = workouts.reduce(
    (sum, item) => sum + Number(item.water || 0),
    0
  );

  const achievements = [
    {
      id: 1,
      title: "🏅 First Workout",
      unlocked: totalWorkouts >= 1,
      description: "Complete your first workout.",
    },
    {
      id: 2,
      title: "🔥 Burn 1000 Calories",
      unlocked: totalCalories >= 1000,
      description: "Burn 1000 total calories.",
    },
    {
      id: 3,
      title: "💪 Workout Warrior",
      unlocked: totalWorkouts >= 10,
      description: "Complete 10 workouts.",
    },
    {
      id: 4,
      title: "⏱️ Endurance Master",
      unlocked: totalDuration >= 500,
      description: "Train for 500 minutes.",
    },
    {
      id: 5,
      title: "💧 Hydration Hero",
      unlocked: totalWater >= 20,
      description: "Drink 20L of water.",
    },
    {
      id: 6,
      title: "🏆 Fitness Champion",
      unlocked:
        totalCalories >= 3000 &&
        totalWorkouts >= 5 &&
        totalDuration >= 300,
      description: "Complete the weekly challenge.",
    },
  ];

  return (
    <MainLayout>
      <h1 className="text-4xl font-bold text-slate-700 mb-8">
        Achievements
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {achievements.map((achievement) => (
          <div
            key={achievement.id}
            className={`rounded-2xl shadow-md p-6 transition hover:shadow-xl ${
              achievement.unlocked
                ? "bg-green-50 border-2 border-green-400"
                : "bg-gray-100 border border-gray-300 opacity-70"
            }`}
          >
            <div className="text-5xl mb-4">
              {achievement.title.split(" ")[0]}
            </div>

            <h2 className="text-xl font-bold">
              {achievement.title.substring(2)}
            </h2>

            <p className="text-gray-600 mt-3">
              {achievement.description}
            </p>

            <div className="mt-6">
              {achievement.unlocked ? (
                <span className="bg-green-500 text-white px-4 py-2 rounded-full text-sm">
                  Unlocked
                </span>
              ) : (
                <span className="bg-gray-400 text-white px-4 py-2 rounded-full text-sm">
                  Locked
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </MainLayout>
  );
}

export default Achievements;