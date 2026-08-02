import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { useWorkout } from "../../context/WorkoutContext";

function CaloriesChart() {
  const { workouts } = useWorkout();

  // Create chart data from workouts
  const caloriesData =
    workouts.length > 0
      ? workouts.map((workout, index) => ({
          day: `W${index + 1}`,
          calories: Number(workout.calories),
        }))
      : [
          {
            day: "No Data",
            calories: 0,
          },
        ];

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-xl font-semibold mb-6">
        Calories Burned
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={caloriesData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />

          <Bar
            dataKey="calories"
            fill="#2563EB"
            radius={[10, 10, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CaloriesChart;