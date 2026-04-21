import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { useState } from "react";

const Layout = ({ children }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* SIDEBAR */}
      <Sidebar isOpen={isOpen} toggleSidebar={() => setIsOpen(!isOpen)} />

      {/* RIGHT SIDE */}
      <div className="flex flex-col flex-1 h-screen overflow-hidden">
        {/* NAVBAR (fixed height) */}
        <div className="shrink-0">
          <Navbar />
        </div>

        {/* CONTENT AREA */}
        <main className="flex-1 overflow-hidden p-6">
          {/* inner container */}
          <div className="h-full bg-white rounded-lg shadow-sm p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
