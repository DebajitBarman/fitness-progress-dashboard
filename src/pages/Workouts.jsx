import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import WorkoutForm from "../components/workouts/WorkoutForm";
import WorkoutList from "../components/workouts/WorkoutList";
import SearchBar from "../components/workouts/SearchBar";
import { useWorkout } from "../context/WorkoutContext";

function Workouts() {
  // Get data from Context
  const {
  workouts,
  addWorkout,
  deleteWorkout,
  updateWorkout,
} = useWorkout();

  // Local UI state
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [editingWorkout, setEditingWorkout] = useState(null);

  // Search & Filter
  const filteredWorkouts = workouts.filter((workout) => {
    const matchesSearch = workout.workout
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesType =
      filterType === "All" ||
      workout.type === filterType;

    return matchesSearch && matchesType;
  });

  return (
    <MainLayout>
      <h1 className="text-4xl font-bold text-slate-700 mb-8">
        Workout Management
      </h1>

      <WorkoutForm
  onAddWorkout={addWorkout}
  onUpdateWorkout={updateWorkout}
  editingWorkout={editingWorkout}
  setEditingWorkout={setEditingWorkout}
/>
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filterType={filterType}
        setFilterType={setFilterType}
      />

      <WorkoutList
        workouts={filteredWorkouts}
        onDelete={deleteWorkout}
        onEdit={setEditingWorkout}
      />
    </MainLayout>
  );
}

export default Workouts;