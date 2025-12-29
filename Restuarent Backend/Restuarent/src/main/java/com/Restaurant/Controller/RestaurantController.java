package com.Restaurant.Controller;

import com.Restaurant.Entity.Restaurant;
import com.Restaurant.Service.RestaurantService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/restaurants")
@CrossOrigin("http://localhost:3000")
public class RestaurantController {

    private final RestaurantService service;

    // Constructor injection
    public RestaurantController(RestaurantService service) {
        this.service = service;
    }


    @PostMapping
    public Restaurant addRestaurant(@RequestBody Restaurant restaurant) {
        return service.addRestaurant(restaurant);
    }


    @GetMapping
    public List<Restaurant> getRestaurants() {
        return service.getAllRestaurants();
    }


    @GetMapping("/{id}")
    public Restaurant getRestaurantById(@PathVariable Long id) {
        return service.getRestaurantById(id);
    }


    @DeleteMapping("/{id}")
    public void deleteRestaurant(
            @PathVariable Long id,
            @RequestHeader("role") String role) {

        if (!"ADMIN".equals(role)) {
            throw new RuntimeException("Only ADMIN can delete restaurant");
        }

        service.deleteRestaurant(id); // ⚡ Reviews will be deleted automatically via cascade
    }
}
