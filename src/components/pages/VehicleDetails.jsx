import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const VehicleDetails = () => {
  const { id } = useParams();
  const [vehicle, setVehicle] = useState(null);
  const [phone, setPhone] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [showCalendar, setShowCalendar] = useState(false);

  useEffect(() => {
    axios
      .get(`http://localhost:3001/vehicles/${id}`)
      .then((res) => setVehicle(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  /* CALLBACK FUNCTION */
  const handleCallbackRequest = async () => {
    if (!phone) {
      alert("Please enter phone number");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      alert("Enter valid phone number");
      return;
    }

    try {
      await axios.post("http://localhost:3001/callbacks", {
        vehicleId: vehicle.id,
        vehicleName: vehicle.name,
        ownerName: vehicle.ownerName,
        ownerPhone: vehicle.ownerPhone,
        userPhone: phone,
        status: "pending",
        requestedAt: new Date().toISOString(),
      });

      alert("Callback request sent successfully ✅");
      setPhone("");
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  /* WHATSAPP FUNCTION */
  const handleWhatsApp = () => {
    const msg = `Hi ${vehicle.ownerName}, I'm interested in your vehicle ${vehicle.name}`;

    window.open(
      `https://wa.me/${vehicle.whatsapp}?text=${encodeURIComponent(msg)}`,
    );
  };

  /* BOOKING FUNCTION */
  const handleBooking = async () => {
    if (!bookingDate) {
      alert("Please select booking date");
      return;
    }

    try {
      await axios.post("http://localhost:3001/bookings", {
        vehicleId: vehicle.id,
        vehicleName: vehicle.name,
        ownerName: vehicle.ownerName,
        ownerPhone: vehicle.ownerPhone,
        bookingDate,
        bookingStatus: "confirmed",
        bookedAt: new Date().toISOString(),
      });

      alert("Booking confirmed ✅");

      setShowCalendar(false);
      setBookingDate("");
    } catch (error) {
      console.log(error);
      alert("Booking failed. Try again.");
    }
  };

  if (!vehicle) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading vehicle details...
      </div>
    );
  }

  return (
    <div className=" min-h-screen p-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-6">
        {/* LEFT SECTION */}

        <div className="lg:col-span-2 bg-white rounded-2xl shadow-md p-6">
          {/* IMAGE + DETAILS ROW */}

          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* MEDIUM IMAGE */}

            <img
              src={vehicle.image}
              alt={vehicle.name}
              className="w-full md:w-[420px] h-[260px] rounded-xl object-cover"
            />

            {/* VEHICLE INFO */}

            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                {vehicle.name}
              </h1>

              <p className="text-gray-500 mt-1">📍 {vehicle.location}</p>

              {/* TAGS */}

              <div className="flex gap-2 mt-3 flex-wrap">
                <span className="bg-gray-100 px-3 py-1 rounded-lg text-sm">
                  🚗 {vehicle.type}
                </span>

                <span className="bg-gray-100 px-3 py-1 rounded-lg text-sm">
                  🧭 {vehicle.category}
                </span>

                <span className="bg-gray-100 px-3 py-1 rounded-lg text-sm">
                  ⭐ {vehicle.rating}
                </span>
              </div>
            </div>
          </div>

          {/* SPECIFICATIONS */}
          {/* 
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">

            <Spec title="Fuel" value={vehicle.fuel} />
            <Spec title="Transmission" value={vehicle.transmission} />
            <Spec title="Seats" value={vehicle.seats} />
            <Spec title="Price" value={vehicle.price} />

          </div> */}

          {/* DESCRIPTION */}

          <div className="mt-6">
            <h3 className="font-semibold text-lg mb-2">About this vehicle</h3>

            <p className="text-gray-600 leading-relaxed">
              {vehicle.description}
            </p>
          </div>
        </div>

        {/* RIGHT SIDEBAR */}

        <div className="bg-white rounded-2xl shadow-md p-6 sticky top-6 h-fit">
          <h2 className="text-3xl font-bold text-indigo-600">
            {vehicle.price}
          </h2>

          <p className="text-gray-500 text-sm">per day</p>

          {/* BOOKING */}

          <button
            onClick={() => setShowCalendar(true)}
            className="w-full mt-4 bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition"
          >
            Request Booking
          </button>

          {showCalendar && (
            <div className="mt-4">
              <input
                type="date"
                value={bookingDate}
                onChange={(e) => setBookingDate(e.target.value)}
                className="border rounded-lg px-3 py-2 w-full"
              />

              <button
                onClick={handleBooking}
                className="w-full mt-3 bg-green-600 text-white py-2 rounded-lg"
              >
                Confirm Booking
              </button>
            </div>
          )}

          {/* WHATSAPP */}

          <button
            onClick={handleWhatsApp}
            className="w-full mt-4 border border-green-500 text-green-600 py-2 rounded-xl hover:bg-green-50"
          >
            Chat on WhatsApp
          </button>

          {/* CALLBACK */}

          <div className="mt-6">
            <input
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border px-3 py-2 rounded-lg w-full"
            />

            <button
              onClick={handleCallbackRequest}
              className="w-full mt-2 bg-gray-800 text-white py-2 rounded-lg"
            >
              Request Callback
            </button>
          </div>

          {/* OWNER */}

          <div className="mt-6 border-t pt-4">
            <p className="text-sm text-gray-500">Vehicle Owner</p>

            <p className="font-semibold">{vehicle.ownerName}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const Spec = ({ title, value }) => (
  <div className="bg-gray-50 rounded-lg p-3 text-center">
    <p className="text-gray-400 text-xs">{title}</p>
    <p className="font-semibold">{value}</p>
  </div>
);

export default VehicleDetails;
