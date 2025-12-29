
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../Service/api";
import "./RestaurantList.css"; 

function RestaurantList() {
  const [restaurants, setRestaurants] = useState([]);
  const [avgRatings, setAvgRatings] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/restaurants").then((res) => {
      setRestaurants(res.data);
      res.data.forEach((r) => loadAverage(r.id));
    });
  }, []);

  const loadAverage = (id) => {
    api.get(`/reviews/average/${id}`).then((res) => {
      setAvgRatings((prev) => ({ ...prev, [id]: res.data || 0 }));
    });
  };

  return (
    <div className="restaurant-container">
      <h2>Restaurant List</h2>

      <div className="restaurant-grid">
        {restaurants.map((r) => (
          <div
            key={r.id}
            className="restaurant-card"
            onClick={() => navigate(`/restaurant/${r.id}`)}
          >
            <h3>{r.name}</h3>
            <p>{r.location}</p>
            <p className="rating">
              Average Rating: {"⭐".repeat(Math.round(avgRatings[r.id] || 0))} (
              {(avgRatings[r.id] || 0).toFixed(1)})
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RestaurantList;
