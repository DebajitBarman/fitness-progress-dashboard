import MainLayout from "../layouts/MainLayout";
import { useGoal } from "../context/GoalContext";

function Goals() {
  const { goals, setGoals } = useGoal();

  const handleChange = (e) => {
    setGoals({
      ...goals,
      [e.target.name]:
        e.target.type === "number"
          ? Number(e.target.value)
          : e.target.value,
    });
  };

  return (
    <MainLayout>
      <h1 className="text-4xl font-bold text-slate-700 mb-8">
        Weekly Fitness Goals
      </h1>

      <div className="bg-white rounded-2xl shadow-md p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div>
            <label className="block mb-2 font-medium">
              Weekly Calories Goal (kcal)
            </label>

            <input
              type="number"
              name="caloriesGoal"
              value={goals.caloriesGoal}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Weekly Workout Goal
            </label>

            <input
              type="number"
              name="workoutGoal"
              value={goals.workoutGoal}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Daily Workout Duration (minutes)
            </label>

            <input
              type="number"
              name="durationGoal"
              value={goals.durationGoal}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Daily Water Goal (Litres)
            </label>

            <input
              type="number"
              step="0.25"
              name="waterGoal"
              value={goals.waterGoal}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Target Weight (kg)
            </label>

            <input
              type="number"
              name="weightGoal"
              value={goals.weightGoal}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            />
          </div>

        </div>

        <div className="mt-10 bg-slate-50 rounded-xl p-6">
          <h2 className="text-2xl font-semibold mb-6">
            Weekly Goal Summary
          </h2>

          <div className="grid grid-cols-2 xl:grid-cols-5 gap-6">

            <div className="bg-white p-5 rounded-xl shadow">
              <p className="text-gray-500">Calories</p>
              <h3 className="text-3xl font-bold">
                {goals.caloriesGoal}
              </h3>
              <p className="text-sm text-gray-400">kcal</p>
            </div>

            <div className="bg-white p-5 rounded-xl shadow">
              <p className="text-gray-500">Workouts</p>
              <h3 className="text-3xl font-bold">
                {goals.workoutGoal}
              </h3>
              <p className="text-sm text-gray-400">per week</p>
            </div>

            <div className="bg-white p-5 rounded-xl shadow">
              <p className="text-gray-500">Workout Time</p>
              <h3 className="text-3xl font-bold">
                {goals.durationGoal}
              </h3>
              <p className="text-sm text-gray-400">min/day</p>
            </div>

            <div className="bg-white p-5 rounded-xl shadow">
              <p className="text-gray-500">Water</p>
              <h3 className="text-3xl font-bold">
                {goals.waterGoal}
              </h3>
              <p className="text-sm text-gray-400">L/day</p>
            </div>

            <div className="bg-white p-5 rounded-xl shadow">
              <p className="text-gray-500">Target Weight</p>
              <h3 className="text-3xl font-bold">
                {goals.weightGoal}
              </h3>
              <p className="text-sm text-gray-400">kg</p>
            </div>

          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default Goals;