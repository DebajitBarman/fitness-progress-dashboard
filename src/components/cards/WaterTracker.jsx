import { useWorkout } from "../../context/WorkoutContext";
import { useGoal } from "../../context/GoalContext";

function WaterTracker() {
  const { workouts } = useWorkout();
  const { goals } = useGoal();

 const today = new Date().toISOString().split("T")[0];

const waterTaken = workouts
  .filter((workout) => workout.date === today)
  .reduce(
    (sum, workout) => sum + Number(workout.water || 0),
    0
  );
  const goal = Number(goals.waterGoal) || 0;

  const percentage =
    goal > 0
      ? Math.min(
          Math.round((waterTaken / goal) * 100),
          100
        )
      : 0;

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">

      <h2 className="text-xl font-semibold mb-6">
        💧 Water Intake
      </h2>

      <div className="text-center">

        <p className="text-4xl font-bold text-blue-600">
          {waterTaken.toFixed(1)} L
        </p>

        <p className="text-gray-500 mt-2">
          Goal : {goal} L
        </p>

        <div className="w-full bg-gray-200 rounded-full h-4 mt-6">

          <div
            className="bg-blue-500 h-4 rounded-full transition-all duration-500"
            style={{
              width: `${percentage}%`,
            }}
          />

        </div>

        <p className="mt-3 text-sm text-gray-600">
          {percentage}% Completed
        </p>

        <p className="mt-6 text-gray-500 text-sm">
          Water intake is automatically calculated
          from your workout logs.
        </p>

      </div>

    </div>
  );
}

export default WaterTracker;