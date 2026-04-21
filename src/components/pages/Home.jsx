import { useEffect, useState } from "react";
import axios from "axios";
import VehicleCard from "./VehicleCard";

const Home = () => {
  const [vehicles, setVehicles] = useState([]);
  const [type, setType] = useState("all");
  const [category, setCategory] = useState("all");

  useEffect(() => {
    axios
      .get("http://localhost:3001/vehicles")
      .then((res) => setVehicles(res.data))
      .catch((err) => console.log(err));
  }, []);

  const filteredVehicles = vehicles.filter((vehicle) => {
    return (
      (type === "all" || vehicle.type === type) &&
      (category === "all" || vehicle.category === category)
    );
  });

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="bg-white p-4 shadow-sm flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 sticky top-0 z-10">
        {/* LEFT */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Featured Vehicles
          </h1>
          <p className="text-gray-500 mt-1">
            Browse and filter available vehicles
          </p>
        </div>

        {/* RIGHT FILTERS */}
        <div className="flex flex-wrap gap-4 items-end">
          {/* TYPE */}
          <div className="flex flex-col">
            <label className="text-xs text-gray-500 mb-1">Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="border rounded-md px-3 py-2 text-sm"
            >
              <option value="all">All Types</option>
              <option value="car">Car</option>
              <option value="bike">Bike</option>
              <option value="scooter">Scooter</option>
              <option value="mpv">MPV</option>
              <option value="van">Van</option>
            </select>
          </div>

          {/* CATEGORY */}
          <div className="flex flex-col">
            <label className="text-xs text-gray-500 mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border rounded-md px-3 py-2 text-sm"
            >
              <option value="all">All Categories</option>
              <option value="suv">SUV</option>
              <option value="hatchback">Hatchback</option>
              <option value="cruiser">Cruiser</option>
              <option value="sports">Sports</option>
              <option value="family">Family</option>
              <option value="tourist">Tourist</option>
            </select>
          </div>

          {/* COUNT */}
          <div className="text-sm text-gray-500 pb-2">
            {filteredVehicles.length} vehicles
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredVehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
