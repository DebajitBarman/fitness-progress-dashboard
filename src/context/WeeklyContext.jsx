import { createContext, useContext, useEffect, useState } from "react";

const WeeklyContext = createContext();

export function WeeklyProvider({ children }) {
  const [weekData, setWeekData] = useState(() => {
    const saved = localStorage.getItem("weekData");

    return saved
      ? JSON.parse(saved)
      : {
          week: 1,
          lastReset: new Date().toISOString(),
        };
  });

  useEffect(() => {
    localStorage.setItem("weekData", JSON.stringify(weekData));
  }, [weekData]);

  const resetWeek = () => {
    const workouts =
      JSON.parse(localStorage.getItem("workouts")) || [];

    const history =
      JSON.parse(localStorage.getItem("history")) || [];

    history.push({
      week: weekData.week,
      date: new Date().toLocaleDateString(),
      workouts,
    });

    localStorage.setItem("history", JSON.stringify(history));

    localStorage.setItem("workouts", JSON.stringify([]));

    localStorage.setItem("waterIntake", 0);

    setWeekData({
      week: weekData.week + 1,
      lastReset: new Date().toISOString(),
    });
  };

  useEffect(() => {
    const today = new Date();

    // Monday = 1
    if (today.getDay() !== 1) return;

    const lastReset = new Date(weekData.lastReset);

    const sameDay =
      today.toDateString() === lastReset.toDateString();

    if (!sameDay) {
      resetWeek();
    }
  }, []);

  return (
    <WeeklyContext.Provider
      value={{
        weekData,
        resetWeek,
      }}
    >
      {children}
    </WeeklyContext.Provider>
  );
}

export function useWeekly() {
  return useContext(WeeklyContext);
}