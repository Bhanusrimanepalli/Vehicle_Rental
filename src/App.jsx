import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";

import Home from "./components/pages/Home";
import Dashboard from "./components/pages/Dashboard";
import VehicleDetails from "./components/pages/VehicleDetails";
import Bookings from "./components/pages/Bookings";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          {/* VEHICLES PAGE */}
          <Route path="/vehicles" element={<Home />} />

          {/* DASHBOARD PAGE */}
          <Route path="/dashboard" element={<Dashboard />} />

          {/* BOOKINGS PAGE */}
          <Route path="/bookings" element={<Bookings />} />

          {/* VEHICLE DETAILS PAGE */}
          <Route path="/vehicle/:id" element={<VehicleDetails />} />

          {/* DEFAULT ROUTE */}
          <Route path="/" element={<Home />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
