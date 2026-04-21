import { useEffect, useState } from "react";
import axios from "axios";

const Dashboard = () => {
  const [vehicles, setVehicles] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3001/vehicles")
      .then((res) => setVehicles(res.data))
      .catch((err) => console.log(err));

    axios
      .get("http://localhost:3001/bookings")
      .then((res) => setBookings(res.data))
      .catch((err) => console.log(err));
  }, []);

  const totalVehicles = vehicles.length;
  const availableVehicles = vehicles.filter((v) => v.available).length;

  const totalBookings = bookings.length;
  const confirmedBookings = bookings.filter(
    (b) => b.bookingStatus === "confirmed",
  ).length;

  const pendingBookings = bookings.filter(
    (b) => b.bookingStatus === "pending",
  ).length;

  return (
    <div className="p-6 min-50 bg-gray-50">
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900">
          📊 Dashboard Overview
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Vehicle & booking insights in real time
        </p>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* TOTAL VEHICLES */}
        <div
          className="rounded-2xl border border-gray-200 bg-white p-6
                        hover:shadow-md hover:-translate-y-1 transition"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Vehicles</p>
              <h2 className="text-3xl font-bold text-gray-900 mt-2">
                {totalVehicles}
              </h2>
            </div>

            <div className="text-2xl opacity-80">🚗</div>
          </div>
        </div>

        {/* AVAILABLE VEHICLES */}
        <div
          className="rounded-2xl border border-gray-200 bg-white p-6
                        hover:shadow-md hover:-translate-y-1 transition"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Available Vehicles</p>
              <h2 className="text-3xl font-bold text-green-600 mt-2">
                {availableVehicles}
              </h2>
            </div>

            <div className="text-2xl opacity-80">✅</div>
          </div>
        </div>

        {/* BOOKINGS */}
        <div
          className="rounded-2xl border border-gray-200 bg-white p-6
                        hover:shadow-md hover:-translate-y-1 transition"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-500 text-sm">Bookings</p>

              <h2 className="text-3xl font-bold text-indigo-600 mt-2">
                {totalBookings}
              </h2>

              <div className="text-xs text-gray-500 mt-3 space-y-1">
                <p>✔ Confirmed: {confirmedBookings}</p>
                <p>⏳ Pending: {pendingBookings}</p>
              </div>
            </div>

            <div className="text-2xl opacity-80">📅</div>
          </div>
        </div>
      </div>

      {/* INSIGHTS */}
      <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-2">
          Quick Insights
        </h2>

        <p className="text-gray-500 text-sm leading-relaxed">
          Monitor vehicle availability and booking activity. This dashboard
          helps you track performance without clutter, giving a clean and
          professional rental management view.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
