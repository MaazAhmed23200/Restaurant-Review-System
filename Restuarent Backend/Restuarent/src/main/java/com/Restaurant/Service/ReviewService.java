package com.Restaurant.Service;


import com.Restaurant.Entity.Restaurant;
import com.Restaurant.Entity.Review;
import com.Restaurant.Repository.RestaurantRepository;
import com.Restaurant.Repository.ReviewRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestHeader;

import java.util.List;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepo;
    private final RestaurantRepository restaurantRepo;

    public ReviewService(ReviewRepository reviewRepo, RestaurantRepository restaurantRepo) {
        this.reviewRepo = reviewRepo;
        this.restaurantRepo = restaurantRepo;
    }

    public Review addReview(Long restaurantId, Review review) {
        Restaurant restaurant = restaurantRepo.findById(restaurantId).orElseThrow();
        review.setRestaurant(restaurant);
        return reviewRepo.save(review);
    }

    public List<Review> getReviews(Long restaurantId) {
        return reviewRepo.findByRestaurantId(restaurantId);
    }
    public Double getAverageRating(Long restaurantId) {
        return reviewRepo.findAverageRating(restaurantId);
    }

    public void deleteReview(Long id) {
        if (!reviewRepo.existsById(id)) {
            throw new RuntimeException("Review not found");
        }
        reviewRepo.deleteById(id);
    }


}
