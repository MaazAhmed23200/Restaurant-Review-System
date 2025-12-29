package com.Restaurant.Controller;

import com.Restaurant.Entity.Review;
import com.Restaurant.Service.ReviewService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin("*")
public class ReviewController {

    private final ReviewService service;

    public ReviewController(ReviewService service) {
        this.service = service;
    }

    @PostMapping("/{restaurantId}")
    public Review addReview(@PathVariable Long restaurantId,
                            @RequestBody Review review) {
        return service.addReview(restaurantId, review);
    }

    @GetMapping("/{restaurantId}")
    public List<Review> getReviews(@PathVariable Long restaurantId) {
        return service.getReviews(restaurantId);
    }
    @GetMapping("/average/{restaurantId}")
    public Double getAverageRating(@PathVariable Long restaurantId) {
        return service.getAverageRating(restaurantId);
    }

    @DeleteMapping("/{id}")
    public void deleteReview(@PathVariable Long id, @RequestHeader("role") String role) {
        if (!"ADMIN".equals(role)) {
            throw new RuntimeException("Only ADMIN can delete review");
        }
        service.deleteReview(id);
    }

}
