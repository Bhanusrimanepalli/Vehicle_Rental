import { useEffect, useState } from "react";
import axios from "axios";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3001/bookings")
      .then((res) => setBookings(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="p-6 bg-50 min-h-screen">
      {/* HEADER */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Bookings List</h2>
        <p className="text-sm text-gray-500 mt-1">
          All vehicle booking records
        </p>
      </div>

      {/* TABLE WRAPPER (SCROLL ENABLED) */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        {/* SCROLL CONTAINER */}
        <div className="max-h-[500px] overflow-auto">
          <table className="w-full text-left border-collapse">
            {/* HEADER (STICKY) */}
            <thead className="bg-gray-50 sticky top-0 z-10 border-b">
              <tr className="text-sm text-gray-600">
                <th className="px-5 py-3 font-medium">Vehicle</th>
                <th className="px-5 py-3 font-medium">Owner</th>
                <th className="px-5 py-3 font-medium">Phone</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>

            {/* BODY */}
            <tbody>
              {bookings.length > 0 ? (
                bookings.map((booking) => (
                  <tr
                    key={booking.id}
                    className="border-b last:border-none hover:bg-gray-50 transition"
                  >
                    <td className="px-5 py-4 font-medium text-gray-800">
                      {booking.vehicleName}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {booking.ownerName}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {booking.ownerPhone}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {booking.bookingDate}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium
                        ${
                          booking.bookingStatus === "confirmed"
                            ? "bg-green-100 text-green-600"
                            : booking.bookingStatus === "pending"
                              ? "bg-yellow-100 text-yellow-600"
                              : "bg-red-100 text-red-600"
                        }`}
                      >
                        {booking.bookingStatus}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-10 text-gray-500">
                    No bookings found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Bookings;
