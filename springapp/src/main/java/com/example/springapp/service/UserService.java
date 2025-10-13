package com.example.springapp.service;

import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.HashSet;
import java.util.ArrayList;

import org.springframework.stereotype.Service;

import com.example.springapp.model.User;
import com.example.springapp.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository repo;

    public UserService(UserRepository repo) {
        this.repo = repo;
    }

    public List<User> getAllUsers() {
        return repo.findAll();
    }

    public Optional<User> getUserById(Long id) {
        return repo.findById(id);
    }

    public User createUser(User user) {
        return repo.save(user);
    }

    public User updateUser(User user) {
        return repo.save(user);
    }

    public void deleteUser(Long id) {
        repo.deleteById(id);
    }

    public Optional<User> findByEmail(String email) {
        List<User> users = repo.findAll().stream()
            .filter(user -> email.equals(user.getEmail()))
            .toList();
        
        if (users.isEmpty()) {
            return Optional.empty();
        } else if (users.size() == 1) {
            return Optional.of(users.get(0));
        } else {
            // If there are duplicates, return the first one and log a warning
            System.out.println("WARNING: Found " + users.size() + " users with email: " + email + ". Returning the first one.");
            return Optional.of(users.get(0));
        }
    }

    // Method to clean up duplicate users (keep the first one, delete the rest)
    public void cleanupDuplicateUsers() {
        List<User> allUsers = repo.findAll();
        Set<String> seenEmails = new HashSet<>();
        List<User> usersToDelete = new ArrayList<>();
        
        for (User user : allUsers) {
            if (seenEmails.contains(user.getEmail())) {
                usersToDelete.add(user);
                System.out.println("Marking duplicate user for deletion: " + user.getEmail() + " (ID: " + user.getUserId() + ")");
            } else {
                seenEmails.add(user.getEmail());
            }
        }
        
        for (User user : usersToDelete) {
            repo.delete(user);
            System.out.println("Deleted duplicate user: " + user.getEmail() + " (ID: " + user.getUserId() + ")");
        }
        
        System.out.println("Cleanup completed. Deleted " + usersToDelete.size() + " duplicate users.");
    }
}
