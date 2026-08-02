import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { useWorkout } from "../../context/WorkoutContext";

function WeightChart() {
  const { workouts } = useWorkout();

  // Use only workouts that have a valid weight
  const weightData =
    workouts
      .filter((workout) => Number(workout.weight) > 0)
      .map((workout) => ({
        date: new Date(workout.date).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
        }),
        weight: Number(workout.weight),
      }));

  if (weightData.length === 0) {
    weightData.push({
      date: "No Data",
      weight: 0,
    });
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-xl font-semibold mb-6">
        Weight Progress
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={weightData}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="date" />

          <YAxis
            domain={[
              Math.min(...weightData.map((d) => d.weight)) - 1,
              Math.max(...weightData.map((d) => d.weight)) + 1,
            ]}
          />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="weight"
            stroke="#2563EB"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default WeightChart;