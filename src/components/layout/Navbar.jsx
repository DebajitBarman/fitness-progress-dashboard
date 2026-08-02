import { Bell, Search, UserCircle } from "lucide-react";

function Navbar() {
  return (
    <header className="h-20 bg-white shadow flex items-center justify-between px-8">
      <div>
        <h2 className="text-3xl font-bold text-slate-700">
          Dashboard
        </h2>
      </div>

      <div className="flex items-center gap-5">
        <Search className="cursor-pointer" />
        <Bell className="cursor-pointer" />
        <UserCircle size={35} />
      </div>
    </header>
  );
}

export default Navbar;