import MainLayout from "../layouts/MainLayout";
import { useWorkout } from "../context/WorkoutContext";

function History() {
  const {
    workouts,
    totalCalories,
    totalDuration,
    totalWorkouts,
  } = useWorkout();

  return (
    <MainLayout>
      <h1 className="text-4xl font-bold text-slate-700 mb-8">
        Workout History
      </h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        <div className="bg-white rounded-2xl shadow-md p-6">
          <p className="text-gray-500">Total Workouts</p>
          <h2 className="text-4xl font-bold mt-2">
            {totalWorkouts}
          </h2>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <p className="text-gray-500">Calories Burned</p>
          <h2 className="text-4xl font-bold mt-2">
            {totalCalories}
          </h2>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <p className="text-gray-500">Workout Time</p>
          <h2 className="text-4xl font-bold mt-2">
            {totalDuration} min
          </h2>
        </div>

      </div>

      {/* History Table */}
      <div className="bg-white rounded-2xl shadow-md p-6 overflow-x-auto">

        <h2 className="text-2xl font-semibold mb-6">
          Workout Records
        </h2>

        {workouts.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            No workout history available.
          </div>
        ) : (
          <table className="min-w-full">

            <thead>

              <tr className="bg-slate-100">

                <th className="p-3 text-left">Date</th>

                <th className="p-3 text-left">Workout</th>

                <th className="p-3 text-left">Type</th>

                <th className="p-3 text-left">Duration</th>

                <th className="p-3 text-left">Calories</th>

                <th className="p-3 text-left">Water</th>

                <th className="p-3 text-left">Weight</th>

              </tr>

            </thead>

            <tbody>

              {workouts.map((item) => (

                <tr
                  key={item.id}
                  className="border-b hover:bg-slate-50"
                >

                  <td className="p-3">
                    {item.date}
                  </td>

                  <td className="p-3">
                    {item.workout}
                  </td>

                  <td className="p-3">
                    {item.type}
                  </td>

                  <td className="p-3">
                    {item.duration} min
                  </td>

                  <td className="p-3">
                    {item.calories} kcal
                  </td>

                  <td className="p-3">
                    {item.water} L
                  </td>

                  <td className="p-3">
                    {item.weight} kg
                  </td>

                </tr>

              ))}

            </tbody>

          </table>
        )}

      </div>

    </MainLayout>
  );
}

export default History;