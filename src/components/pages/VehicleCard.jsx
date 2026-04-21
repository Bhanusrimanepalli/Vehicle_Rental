import { useNavigate } from "react-router-dom";

const VehicleCard = ({ vehicle }) => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "10px",
        cursor: "pointer",
      }}
      onClick={() => navigate(`/vehicle/${vehicle.id}`)}
    >
      <img
        src={vehicle.image}
        alt={vehicle.name}
        style={{
          width: "100%",
          height: "150px",
          objectFit: "cover",
          borderRadius: "8px",
        }}
      />

      <h3>{vehicle.name}</h3>
    </div>
  );
};

export default VehicleCard;
