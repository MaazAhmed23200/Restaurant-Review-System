package com.Restaurant.Service;

import com.Restaurant.Entity.Restaurant;
import com.Restaurant.Repository.RestaurantRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RestaurantService {

    private final RestaurantRepository repo;

    // Constructor injection
    public RestaurantService(RestaurantRepository repo) {
        this.repo = repo;
    }

    // Add a new restaurant
    public Restaurant addRestaurant(Restaurant restaurant) {
        return repo.save(restaurant);
    }

    // Get all restaurants
    public List<Restaurant> getAllRestaurants() {
        return repo.findAll();
    }

    // Get restaurant by ID
    public Restaurant getRestaurantById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Restaurant not found"));
    }

    public void deleteRestaurant(Long id) {
        if (!repo.existsById(id)) {
            throw new RuntimeException("Restaurant not found");
        }
        repo.deleteById(id); // ⚡ reviews will be deleted automatically
    }
    }


