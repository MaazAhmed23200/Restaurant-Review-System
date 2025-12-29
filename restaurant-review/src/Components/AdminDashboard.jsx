import { useEffect, useState } from "react";
import api from "../Service/api";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [restaurants, setRestaurants] = useState([]);
  const [refresh, setRefresh] = useState(false);

  
  const loadRestaurants = async () => {
    try {
      const res = await api.get("/restaurants");
      setRestaurants(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      alert("Failed to load restaurants.");
      setRestaurants([]);
    }
  };

  useEffect(() => {
    loadRestaurants();
  }, [refresh]);

 
  const deleteRestaurant = async (id) => {
    try {
      await api.delete(`/restaurants/${id}`, { headers: { role: "ADMIN" } });
      alert("Restaurant deleted successfully");
      setRefresh((prev) => !prev);
    } catch (err) {
      console.error(err);
      alert("Failed to delete restaurant.");
    }
  };


  const deleteReview = async (id) => {
    try {
      await api.delete(`/reviews/${id}`, { headers: { role: "ADMIN" } });
      setRefresh((prev) => !prev);
    } catch (err) {
      console.error(err);
      alert("Failed to delete review.");
    }
  };

  return (
    <div className="admin-container">
      <h2>Admin Dashboard</h2>
      {restaurants.length === 0 ? (
        <p>No restaurants found</p>
      ) : (
        restaurants.map((r) => (
          <div key={r.id} className="restaurant-card">
            <div className="restaurant-header">
              <h3>{r.name}</h3>
              <p className="location">{r.location}</p>
              <button className="delete-btn" onClick={() => deleteRestaurant(r.id)}>
                Delete Restaurant
              </button>
            </div>

            <div className="reviews-section">
              <h4>Reviews</h4>
              <ReviewList restaurantId={r.id} onDelete={deleteReview} refresh={refresh} />
            </div>
          </div>
        ))
      )}
    </div>
  );
}


function ReviewList({ restaurantId, onDelete, refresh }) {
  const [reviews, setReviews] = useState([]);

  const loadReviews = async () => {
    try {
      const res = await api.get(`/reviews/${restaurantId}`);
      setReviews(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setReviews([]);
    }
  };

  useEffect(() => {
    loadReviews();
  }, [restaurantId, refresh]);

  if (!reviews || reviews.length === 0) return <p>No reviews</p>;

  return (
    <div className="review-list">
      {reviews.map((rev) => (
        <div key={rev.id} className="review-item">
          <span>⭐ {rev.rating} - {rev.comment}</span>
          <button className="delete-btn" onClick={() => onDelete(rev.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default AdminDashboard;
