import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

const WorkoutContext = createContext();

export function WorkoutProvider({ children }) {
  const [workouts, setWorkouts] = useState(() => {
    const saved = localStorage.getItem("workouts");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("workouts", JSON.stringify(workouts));
  }, [workouts]);

  // Add Workout
  const addWorkout = (workout) => {
    setWorkouts((prev) => [...prev, workout]);
    toast.success("Workout added successfully!");
  };

  // Delete Workout
  const deleteWorkout = (id) => {
    setWorkouts((prev) =>
      prev.filter((item) => item.id !== id)
    );

    toast.success("Workout deleted successfully!");
  };

  // Update Workout
  const updateWorkout = (updatedWorkout) => {
    setWorkouts((prev) =>
      prev.map((workout) =>
        workout.id === updatedWorkout.id
          ? updatedWorkout
          : workout
      )
    );

    toast.success("Workout updated successfully!");
  };

  // Dashboard Statistics
  const totalWorkouts = workouts.length;

  const totalCalories = workouts.reduce(
    (sum, workout) => sum + Number(workout.calories || 0),
    0
  );

  const totalDuration = workouts.reduce(
    (sum, workout) => sum + Number(workout.duration || 0),
    0
  );

  return (
    <WorkoutContext.Provider
      value={{
        workouts,
        addWorkout,
        deleteWorkout,
        updateWorkout,
        totalWorkouts,
        totalCalories,
        totalDuration,
      }}
    >
      {children}
    </WorkoutContext.Provider>
  );
}

export function useWorkout() {
  return useContext(WorkoutContext);
}