package com.example.springapp.controller;

import com.example.springapp.model.User;
import com.example.springapp.service.UserService;
import com.example.springapp.dto.ErrorResponse;
import com.example.springapp.dto.SignupResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.validation.BindingResult;
import org.springframework.validation.FieldError;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(originPatterns = {"http://localhost:*", "http://127.0.0.1:*"}, allowCredentials = "true")
public class UserController {

    private final UserService service;

    public UserController(UserService service) {
        this.service = service;
    }

    // Get all users
    @GetMapping
    public List<User> getAllUsers() {
        return service.getAllUsers();
    }

    // ✅ Test endpoint
    @GetMapping("/test")
    public ResponseEntity<String> test() {
        return ResponseEntity.ok("Login endpoint is working!");
    }

    // ✅ User Login
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody(required = false) LoginRequest loginRequest) {
        System.out.println("=== LOGIN ENDPOINT HIT ===");
        System.out.println("Request received!");
        
        if (loginRequest == null) {
            System.out.println("Request body is null!");
            return ResponseEntity.badRequest().body(new ErrorResponse("Request body is required"));
        }
        
        try {
            System.out.println("Login attempt for email: " + loginRequest.getEmail());
            Optional<User> user = service.findByEmail(loginRequest.getEmail());
            
            if (user.isPresent() && user.get().getPassword().equals(loginRequest.getPassword())) {
                // Login successful
                System.out.println("Login successful for: " + loginRequest.getEmail());
                return ResponseEntity.ok(new LoginResponse(
                    true, 
                    "Login successful", 
                    user.get().getUserId(),
                    user.get().getName(),
                    user.get().getEmail(),
                    user.get().getMembershipType()
                ));
            } else {
                // Invalid credentials
                System.out.println("Invalid credentials for: " + loginRequest.getEmail());
                return ResponseEntity.badRequest().body(new ErrorResponse("Invalid email or password"));
            }
        } catch (Exception e) {
            System.out.println("Login error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body(new ErrorResponse("Login failed: " + e.getMessage()));
        }
    }

    // Get user by ID
    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        return service.getUserById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Create new user
    @PostMapping
    public User createUser(@RequestBody User user) {
        return service.createUser(user);
    }

    // Update user
    @PutMapping("/{id}")
    public ResponseEntity<User> updateUser(@PathVariable Long id, @RequestBody User user) {
        user.setUserId(id); // Ensure ID is set before saving
        return ResponseEntity.ok(service.updateUser(user));
    }

    // Delete user
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        service.deleteUser(id);
        return ResponseEntity.noContent().build();
    }

    // ✅ User Signup
    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody User user) {
        try {
            // Validate phone number
            if (user.getPhone() == null || !user.getPhone().matches("^\\d{10}$")) {
                return ResponseEntity.badRequest().body(new ErrorResponse("Phone number must be exactly 10 digits"));
            }

            // Check if user already exists
            Optional<User> existingUser = service.findByEmail(user.getEmail());
            if (existingUser.isPresent()) {
                // If user exists, return success with existing user data
                User existing = existingUser.get();
                return ResponseEntity.ok(new SignupResponse(
                    true,
                    "User already exists - login successful",
                    existing.getUserId(),
                    existing.getName(),
                    existing.getEmail(),
                    existing.getMembershipType()
                ));
            }

            // Create new user
            User newUser = service.createUser(user);
            return ResponseEntity.ok(new SignupResponse(
                true,
                "User registered successfully",
                newUser.getUserId(),
                newUser.getName(),
                newUser.getEmail(),
                newUser.getMembershipType()
            ));
        } catch (Exception e) {
            System.out.println("Signup error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body(new ErrorResponse("Registration failed: " + e.getMessage()));
        }
    }

    // ✅ Find user by email
    @GetMapping("/email/{email}")
    public ResponseEntity<?> getUserByEmail(@PathVariable String email) {
        try {
            Optional<User> user = service.findByEmail(email);
            if (user.isPresent()) {
                return ResponseEntity.ok(user.get());
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ErrorResponse("Error finding user: " + e.getMessage()));
        }
    }

    // ✅ Forgot Password
    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestBody ForgotPasswordRequest request) {
        try {
            Optional<User> user = service.findByEmail(request.getEmail());
            if (user.isPresent()) {
                // Generate a simple reset token (in production, use a more secure method)
                String resetToken = generateResetToken();
                
                // Store the reset token (in production, store in database with expiration)
                // For now, we'll just return the token for demo purposes
                
                return ResponseEntity.ok(new ForgotPasswordResponse(
                    true,
                    "Password reset instructions sent to your email",
                    resetToken // In production, don't return this token
                ));
            } else {
                return ResponseEntity.badRequest().body(new ErrorResponse("Email not found"));
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ErrorResponse("Error processing request: " + e.getMessage()));
        }
    }

    // ✅ Reset Password
    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody ResetPasswordRequest request) {
        try {
            // In production, validate the reset token and check expiration
            // For demo purposes, we'll just update the password directly
            
            Optional<User> user = service.findByEmail(request.getEmail());
            if (user.isPresent()) {
                User userToUpdate = user.get();
                userToUpdate.setPassword(request.getNewPassword());
                service.updateUser(userToUpdate);
                
                return ResponseEntity.ok(new ResetPasswordResponse(
                    true,
                    "Password reset successfully"
                ));
            } else {
                return ResponseEntity.badRequest().body(new ErrorResponse("User not found"));
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ErrorResponse("Error resetting password: " + e.getMessage()));
        }
    }

    // Helper method to generate reset token
    private String generateResetToken() {
        return "RESET_" + System.currentTimeMillis() + "_" + (int)(Math.random() * 1000);
    }

    // ✅ Cleanup duplicate users endpoint
    @PostMapping("/cleanup-duplicates")
    public ResponseEntity<?> cleanupDuplicateUsers() {
        try {
            service.cleanupDuplicateUsers();
            return ResponseEntity.ok(new ErrorResponse("Duplicate users cleaned up successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ErrorResponse("Error cleaning up duplicates: " + e.getMessage()));
        }
    }

    // Inner classes for request/response DTOs
    public static class LoginRequest {
        private String email;
        private String password;

        public LoginRequest() {}

        public LoginRequest(String email, String password) {
            this.email = email;
            this.password = password;
        }

        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }

    public static class LoginResponse {
        private boolean success;
        private String message;
        private Long userId;
        private String name;
        private String email;
        private String membershipType;

        public LoginResponse(boolean success, String message, Long userId, String name, String email, String membershipType) {
            this.success = success;
            this.message = message;
            this.userId = userId;
            this.name = name;
            this.email = email;
            this.membershipType = membershipType;
        }

        // Getters
        public boolean isSuccess() { return success; }
        public String getMessage() { return message; }
        public Long getUserId() { return userId; }
        public String getName() { return name; }
        public String getEmail() { return email; }
        public String getMembershipType() { return membershipType; }
    }


    public static class ForgotPasswordRequest {
        private String email;

        public ForgotPasswordRequest() {}

        public ForgotPasswordRequest(String email) {
            this.email = email;
        }

        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
    }

    public static class ForgotPasswordResponse {
        private boolean success;
        private String message;
        private String resetToken;

        public ForgotPasswordResponse(boolean success, String message, String resetToken) {
            this.success = success;
            this.message = message;
            this.resetToken = resetToken;
        }

        public boolean isSuccess() { return success; }
        public String getMessage() { return message; }
        public String getResetToken() { return resetToken; }
    }

    public static class ResetPasswordRequest {
        private String email;
        private String resetToken;
        private String newPassword;

        public ResetPasswordRequest() {}

        public ResetPasswordRequest(String email, String resetToken, String newPassword) {
            this.email = email;
            this.resetToken = resetToken;
            this.newPassword = newPassword;
        }

        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getResetToken() { return resetToken; }
        public void setResetToken(String resetToken) { this.resetToken = resetToken; }
        public String getNewPassword() { return newPassword; }
        public void setNewPassword(String newPassword) { this.newPassword = newPassword; }
    }

    public static class ResetPasswordResponse {
        private boolean success;
        private String message;

        public ResetPasswordResponse(boolean success, String message) {
            this.success = success;
            this.message = message;
        }

        public boolean isSuccess() { return success; }
        public String getMessage() { return message; }
    }
}
