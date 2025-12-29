
import { useEffect, useState } from "react";
import api from "../Service/api";

function ReviewList({ restaurantId, refresh }) {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    api.get(`/reviews/${restaurantId}`).then((res) => {
      setReviews(res.data);
    });
  }, [restaurantId, refresh]);

  return (
    <div>
      <h5>Reviews</h5>

      {reviews.length === 0 && <p>No reviews yet</p>}

      {reviews.map((r) => (
        <div key={r.id}>
          <strong>{"⭐".repeat(r.rating)}</strong>
          <p>{r.comment}</p>
        </div>
      ))}
    </div>
  );
}

export default ReviewList;

