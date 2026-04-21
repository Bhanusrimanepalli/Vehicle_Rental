import { Link, useLocation } from "react-router-dom";

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const location = useLocation();

  const menu = [
    { name: "Vehicles", icon: "🚗", path: "/" },
    { name: "Dashboard", icon: "📊", path: "/dashboard" },
    { name: "Bookings", icon: "📅", path: "/bookings" },
  ];

  return (
    <aside
      className={`h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-gray-200 transition-all duration-300 flex flex-col border-r border-gray-800 ${
        isOpen ? "w-64" : "w-20"
      }`}
    >
      {/* HEADER */}

      <div className="flex items-center justify-between px-4 py-5 border-b border-gray-800">
        <button onClick={toggleSidebar} className="space-y-1 group">
          <span className="block w-5 h-0.5 bg-gray-400 group-hover:bg-indigo-400 transition"></span>
          <span className="block w-5 h-0.5 bg-gray-400 group-hover:bg-indigo-400 transition"></span>
          <span className="block w-5 h-0.5 bg-gray-400 group-hover:bg-indigo-400 transition"></span>
        </button>

        {isOpen && (
          <span className="text-sm font-semibold text-gray-300">
            Vehicles Panel
          </span>
        )}
      </div>

      {/* MENU */}

      <nav className="flex flex-col gap-2 px-3 py-4">
        {menu.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-4 px-3 py-2 rounded-xl transition-all duration-200

              ${
                isActive
                  ? "bg-white/10 text-indigo-200 border-l-4 border-indigo-400 pl-2 shadow-sm"
                  : "hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className="text-lg">{item.icon}</span>

              {isOpen && (
                <span className="text-sm font-medium">{item.name}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* FOOTER */}

      <div className="mt-auto p-4 border-t border-gray-800 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-indigo-500 flex items-center justify-center font-semibold text-white">
          B
        </div>

        {isOpen && (
          <div className="flex flex-col">
            <span className="text-sm text-gray-200 font-medium">Bhanu</span>

            <span className="text-xs text-gray-500">Admin</span>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
