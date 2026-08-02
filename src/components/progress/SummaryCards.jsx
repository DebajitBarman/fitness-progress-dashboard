import { useWorkout } from "../../context/WorkoutContext";

function SummaryCards() {
  const {
    workouts,
    totalCalories,
    totalDuration,
    totalWorkouts,
  } = useWorkout();

  const averageCalories =
    totalWorkouts > 0
      ? Math.round(totalCalories / totalWorkouts)
      : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

      <div className="bg-white rounded-xl shadow-md p-6">
        <p className="text-gray-500">Total Workouts</p>
        <h2 className="text-4xl font-bold mt-3">
          {totalWorkouts}
        </h2>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <p className="text-gray-500">Calories Burned</p>
        <h2 className="text-4xl font-bold mt-3">
          {totalCalories}
        </h2>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <p className="text-gray-500">Workout Time</p>
        <h2 className="text-4xl font-bold mt-3">
          {totalDuration} min
        </h2>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <p className="text-gray-500">Average Calories</p>
        <h2 className="text-4xl font-bold mt-3">
          {averageCalories}
        </h2>
      </div>

    </div>
  );
}

export default SummaryCards;