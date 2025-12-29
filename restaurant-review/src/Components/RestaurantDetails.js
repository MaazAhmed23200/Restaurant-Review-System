
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../Service/api";
import AddReview from "./AddReview";
import ReviewList from "./ReviewList";
import "./RestaurantDetails.css";

function RestaurantDetails() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    api.get(`/restaurants/${id}`).then((res) => {
      setRestaurant(res.data);
    });
  }, [id]);

  if (!restaurant) return <p className="loading">Loading...</p>;

  return (
    <div className="details-container">
      {/* Restaurant Info */}
      <div className="restaurant-card">
        <h2>{restaurant.name}</h2>
        <p className="location">{restaurant.location}</p>
      </div>

      {/* Add Review */}
      <div className="review-section">
        <AddReview
          restaurantId={id}
          onReviewAdded={() => setRefresh(!refresh)}
        />
      </div>

      {/* Review List */}
      <div className="review-list-section">
        <h3>All Reviews</h3>
        <ReviewList restaurantId={id} refresh={refresh} />
      </div>
    </div>
  );
}

export default RestaurantDetails;
