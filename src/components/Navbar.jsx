const Navbar = () => {
  return (
    <header className="h-16 sticky top-0 z-50 bg-white border-b shadow-sm flex items-center justify-between px-6">
      {/* LEFT SIDE : LOGO + TITLE */}

      <div className="flex items-center gap-2">
        {/* LOGO */}

        <span className="text-2xl">🚗</span>

        {/* BRAND NAME */}

        <span className="text-lg font-semibold text-gray-800 tracking-wide">
          Vehicle Rental
        </span>
      </div>

      {/* RIGHT SIDE : ACTIONS */}

      <div className="flex items-center gap-6 text-sm text-gray-600">
        <button className="hover:text-indigo-600 transition">Help</button>

        <button className="hover:text-indigo-600 transition">Docs</button>

        {/* USER PROFILE */}

        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-9 h-9 bg-indigo-100 text-indigo-600 font-semibold rounded-full flex items-center justify-center">
            B
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
