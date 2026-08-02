import { useWorkout } from "../../context/WorkoutContext";
import { useGoal } from "../../context/GoalContext";

function WeeklyChallengeCard() {
  const {
    workouts,
    totalCalories,
    totalDuration,
    totalWorkouts,
  } = useWorkout();

  const { goals } = useGoal();

  const caloriesGoal = Number(goals?.caloriesGoal) || 1;
  const workoutGoal = Number(goals?.workoutGoal) || 1;
  const durationGoal = Number(goals?.durationGoal) || 1;
  const waterGoal = Number(goals?.waterGoal) || 1;

  const waterTaken = workouts.reduce(
    (sum, item) => sum + Number(item.water || 0),
    0
  );

  const caloriesPercent = Math.min(
    Math.round((totalCalories / caloriesGoal) * 100),
    100
  );

  const workoutPercent = Math.min(
    Math.round((totalWorkouts / workoutGoal) * 100),
    100
  );

  const durationPercent = Math.min(
    Math.round(
      (totalDuration /
        (durationGoal * workoutGoal)) *
        100
    ),
    100
  );

  const waterPercent = Math.min(
    Math.round(
      (waterTaken /
        (waterGoal * workoutGoal)) *
        100
    ),
    100
  );

  const overall = Math.round(
    (
      caloriesPercent +
      workoutPercent +
      durationPercent +
      waterPercent
    ) / 4
  );

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">
            🔥 Weekly Challenge
          </h2>

          <p className="text-gray-500 mt-1">
            Overall Progress
          </p>
        </div>

        <div className="text-5xl font-bold text-blue-600">
          {overall}%
        </div>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-4 mt-6">
        <div
          className="bg-blue-600 h-4 rounded-full transition-all duration-700"
          style={{
            width: `${overall}%`,
          }}
        />
      </div>

      <div className="mt-8 space-y-4">
        <ProgressRow
          title="Calories"
          percent={caloriesPercent}
        />

        <ProgressRow
          title="Workouts"
          percent={workoutPercent}
        />

        <ProgressRow
          title="Workout Time"
          percent={durationPercent}
        />

        <ProgressRow
          title="Water Intake"
          percent={waterPercent}
        />
      </div>
    </div>
  );
}

function ProgressRow({ title, percent }) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <span>{title}</span>

        <span className="font-semibold">
          {percent}%
        </span>
      </div>

      <div className="bg-gray-200 h-2 rounded-full">
        <div
          className="bg-green-500 h-2 rounded-full"
          style={{
            width: `${percent}%`,
          }}
        />
      </div>
    </div>
  );
}

export default WeeklyChallengeCard;