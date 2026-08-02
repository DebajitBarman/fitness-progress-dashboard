import { useWorkout } from "../../context/WorkoutContext";

function RecentWorkouts() {
  const { workouts } = useWorkout();

  // Show latest workouts first
  const recentWorkouts = [...workouts].reverse().slice(0, 5);

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-xl font-semibold mb-6">
        Recent Workouts
      </h2>

      {recentWorkouts.length === 0 ? (
        <div className="text-center text-gray-500 py-8">
          No workouts added yet.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b">
                <th className="pb-3">Workout</th>
                <th className="pb-3">Type</th>
                <th className="pb-3">Duration</th>
                <th className="pb-3">Calories</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {recentWorkouts.map((item) => (
                <tr
                  key={item.id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="py-4">{item.workout}</td>
                  <td>{item.type}</td>
                  <td>{item.duration} min</td>
                  <td>{item.calories} kcal</td>

                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        item.status === "Completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default RecentWorkouts;