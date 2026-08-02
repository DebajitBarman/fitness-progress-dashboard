import WorkoutItem from "./WorkoutItem";

function WorkoutList({ workouts, onDelete, onEdit }) {
  if (workouts.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-md p-8 text-center">
        <div className="text-6xl mb-4">🏋️</div>

        <h2 className="text-2xl font-semibold text-slate-700">
          No Workout Logs Yet
        </h2>

        <p className="text-gray-500 mt-2">
          Add your first daily workout log to begin tracking your progress.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 overflow-x-auto">
      <h2 className="text-2xl font-semibold mb-6">
        Daily Workout Logs
      </h2>

      <table className="min-w-full">
        <thead>
          <tr className="border-b bg-slate-100 text-slate-700">
            <th className="p-3 text-left">Date</th>
            <th className="p-3 text-left">Workout</th>
            <th className="p-3 text-left">Type</th>
            <th className="p-3 text-left">Duration</th>
            <th className="p-3 text-left">Calories</th>
            <th className="p-3 text-left">Water</th>
            <th className="p-3 text-left">Weight</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {workouts.map((item) => (
            <WorkoutItem
              key={item.id}
              workout={item}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default WorkoutList;