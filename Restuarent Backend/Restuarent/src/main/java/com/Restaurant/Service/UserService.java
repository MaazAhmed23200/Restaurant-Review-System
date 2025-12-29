package com.Restaurant.Service;

import com.Restaurant.Entity.User;
import com.Restaurant.Repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository repo;


    private static final String ADMIN_EMAIL = "admin@restaurant.com";
    private static final String ADMIN_PASSWORD = "admin123";

    public UserService(UserRepository repo) {
        this.repo = repo;
    }


    public User register(User user) {

        if (repo.findByEmail(user.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        return repo.save(user);
    }


    public String login(String email, String password) {


        if (ADMIN_EMAIL.equals(email) && ADMIN_PASSWORD.equals(password)) {
            return "ADMIN";
        }


        User user = repo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Invalid email"));

        if (!user.getPassword().equals(password)) {
            throw new RuntimeException("Invalid password");
        }

        return "USER";
    }
}
