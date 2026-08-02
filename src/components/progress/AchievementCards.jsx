import { useWorkout } from "../../context/WorkoutContext";

function AchievementCards() {
  const {
    totalWorkouts,
    totalCalories,
    totalDuration,
  } = useWorkout();

  const achievements = [
    {
      title: "Workout Starter",
      unlocked: totalWorkouts >= 1,
      description: "Complete your first workout",
    },
    {
      title: "5 Workout Club",
      unlocked: totalWorkouts >= 5,
      description: "Complete 5 workouts",
    },
    {
      title: "1000 Calories",
      unlocked: totalCalories >= 1000,
      description: "Burn 1000 calories",
    },
    {
      title: "5 Hours Training",
      unlocked: totalDuration >= 300,
      description: "Train for 300 minutes",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-2xl font-semibold mb-6">
        Achievements
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {achievements.map((item, index) => (
          <div
            key={index}
            className={`rounded-xl p-5 border transition ${
              item.unlocked
                ? "bg-green-50 border-green-400"
                : "bg-gray-50 border-gray-300"
            }`}
          >
            <h3 className="text-lg font-bold">
              {item.unlocked ? "🏆" : "🔒"} {item.title}
            </h3>

            <p className="text-gray-500 mt-2">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AchievementCards;