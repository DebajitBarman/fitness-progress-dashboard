import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Workouts from "./pages/Workouts";
import Progress from "./pages/Progress";
import Goals from "./pages/Goals";
import Profile from "./pages/Profile";
import Achievements from "./pages/Achievements";
import History from "./pages/History";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/workouts" element={<Workouts />} />
      <Route path="/progress" element={<Progress />} />
      <Route path="/goals" element={<Goals />} />
      <Route path="/profile" element={<Profile />} />
      <Route
  path="/achievements"
  element={<Achievements />}
/>
<Route
  path="/achievements"
  element={<Achievements />}
/>
<Route
  path="/history"
  element={<History />}
/>
    </Routes>
  );
}

export default App;