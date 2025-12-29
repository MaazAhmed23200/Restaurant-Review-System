
import { useState } from "react";
import api from "../Service/api";
import "./AddReview.css";

function AddReview({ restaurantId, onReviewAdded }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const submitReview = async () => {
    if (!comment.trim()) {
      alert("Please write a review");
      return;
    }

    await api.post(`/reviews/${restaurantId}`, {
      rating,
      comment,
    });

    setComment("");
    setRating(5);

    onReviewAdded();
  };

  return (
    <div className="review-card">
      <h4>Add Review</h4>

      <select
        value={rating}
        onChange={(e) => setRating(e.target.value)}
        className="review-select"
      >
        <option value="1">⭐</option>
        <option value="2">⭐⭐</option>
        <option value="3">⭐⭐⭐</option>
        <option value="4">⭐⭐⭐⭐</option>
        <option value="5">⭐⭐⭐⭐⭐</option>
      </select>

      <input
        type="text"
        placeholder="Write your review..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="review-input"
      />

      <button onClick={submitReview} className="review-btn">
        Add Review
      </button>
    </div>
  );
}

export default AddReview;
