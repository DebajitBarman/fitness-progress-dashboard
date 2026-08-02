import { NavLink } from "react-router-dom";
import {
LayoutDashboard,
Dumbbell,
BarChart3,
Target,
User,
Trophy,
History,
} from "lucide-react";

const menu = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Workouts", path: "/workouts", icon: Dumbbell },
  { name: "Progress", path: "/progress", icon: BarChart3 },
  { name: "Goals", path: "/goals", icon: Target },
  { name: "Achievements", path: "/achievements", icon: Trophy },
  { name: "History", path: "/history", icon: History },
  { name: "Profile", path: "/profile", icon: User },
];

function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen p-6">
      <h1 className="text-2xl font-bold mb-10 text-blue-400">
        FitnessPro
      </h1>

      <nav className="space-y-3">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-xl transition ${
                  isActive
                    ? "bg-blue-600"
                    : "hover:bg-slate-800"
                }`
              }
            >
              <Icon size={20} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;