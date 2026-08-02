import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { useWorkout } from "../../context/WorkoutContext";

const COLORS = [
  "#2563EB",
  "#22C55E",
  "#F97316",
  "#A855F7",
];

function WorkoutTypeChart() {
  const { workouts } = useWorkout();

  const grouped = {};

  workouts.forEach((workout) => {
    grouped[workout.type] = (grouped[workout.type] || 0) + 1;
  });

  const data = Object.keys(grouped).map((key) => ({
    name: key,
    value: grouped[key],
  }));

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-2xl font-semibold mb-6">
        Workout Type Distribution
      </h2>

      {data.length === 0 ? (
        <p className="text-gray-500 text-center py-12">
          No workout data available.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={350}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              outerRadius={120}
              label
            >
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default WorkoutTypeChart;