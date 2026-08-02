import { useState, useEffect } from "react";

function WorkoutForm({
  onAddWorkout,
  onUpdateWorkout,
  editingWorkout,
  setEditingWorkout,
}) {
  const [formData, setFormData] = useState({
    workout: "",
    type: "Cardio",
    date: new Date().toISOString().split("T")[0],
    duration: "",
    calories: "",
    water: "",
    weight: "",
    notes: "",
  });

  useEffect(() => {
    if (editingWorkout) {
      setFormData(editingWorkout);
    }
  }, [editingWorkout]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setFormData({
      workout: "",
      type: "Cardio",
      date: new Date().toISOString().split("T")[0],
      duration: "",
      calories: "",
      water: "",
      weight: "",
      notes: "",
    });

    setEditingWorkout(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.workout ||
      !formData.duration ||
      !formData.calories
    ) {
      alert("Please fill all required fields");
      return;
    }

    const workoutData = {
      ...formData,
      duration: Number(formData.duration),
      calories: Number(formData.calories),
      water: Number(formData.water) || 0,
      weight: Number(formData.weight) || 0,
    };

    if (editingWorkout) {
      onUpdateWorkout({
        ...workoutData,
        id: editingWorkout.id,
        status: editingWorkout.status,
      });
    } else {
      onAddWorkout({
        ...workoutData,
        id: Date.now(),
        status: "Completed",
      });
    }

    resetForm();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-md p-6 mb-8"
    >
      <h2 className="text-2xl font-semibold mb-6">
        {editingWorkout ? "Edit Workout" : "Add Daily Log"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

        <input
          type="text"
          name="workout"
          placeholder="Workout Name"
          value={formData.workout}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
          className="border rounded-lg p-3"
        >
          <option>Cardio</option>
          <option>Strength</option>
          <option>HIIT</option>
          <option>Flexibility</option>
        </select>

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <input
          type="number"
          name="duration"
          placeholder="Duration (min)"
          value={formData.duration}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <input
          type="number"
          name="calories"
          placeholder="Calories Burned"
          value={formData.calories}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <input
          type="number"
          step="0.25"
          name="water"
          placeholder="Water Intake (L)"
          value={formData.water}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <input
          type="number"
          step="0.1"
          name="weight"
          placeholder="Current Weight (kg)"
          value={formData.weight}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <textarea
          name="notes"
          placeholder="Notes (optional)"
          value={formData.notes}
          onChange={handleChange}
          className="border rounded-lg p-3 md:col-span-2 lg:col-span-3"
          rows={3}
        />

      </div>

      <div className="flex gap-4 mt-6">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
        >
          {editingWorkout ? "Update Log" : "Save Today's Log"}
        </button>

        {editingWorkout && (
          <button
            type="button"
            onClick={resetForm}
            className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
export default WorkoutForm;