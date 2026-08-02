import { createContext, useContext, useEffect, useState } from "react";

const GoalContext = createContext();

export function GoalProvider({ children }) {
  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem("goals");

    if (saved) {
      return JSON.parse(saved);
    }

    return {
      caloriesGoal: 3500,
      workoutGoal: 5,
      durationGoal: 45,
      waterGoal: 4,
      targetWeight: 70,
    };
  });

  useEffect(() => {
    localStorage.setItem("goals", JSON.stringify(goals));
  }, [goals]);

  return (
    <GoalContext.Provider
      value={{
        goals,
        setGoals,
      }}
    >
      {children}
    </GoalContext.Provider>
  );
}

export function useGoal() {
  return useContext(GoalContext);
}