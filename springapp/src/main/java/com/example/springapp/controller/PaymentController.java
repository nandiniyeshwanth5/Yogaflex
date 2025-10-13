package com.example.springapp.controller;

import com.example.springapp.model.Payment;
import com.example.springapp.service.PaymentService;
import com.example.springapp.dto.PaymentCreateRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
@CrossOrigin(originPatterns = {"http://localhost:*", "http://127.0.0.1:*"}, allowCredentials = "true")
public class PaymentController {
    private final PaymentService service;

    public PaymentController(PaymentService service) {
        this.service = service;
    }

    // Get all payments
    @GetMapping
    public List<Payment> getAllPayments() {
        return service.getAllPayment();
    }

    // Get payment by ID
    @GetMapping("/{id}")
    public ResponseEntity<Payment> getPaymentById(@PathVariable Long id) {
        return service.getPaymentById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Create a new payment (handles both direct Payment objects and frontend DTO)
    @PostMapping
    public Payment createPayment(@RequestBody PaymentCreateRequest request) {
        try {
            return service.createPaymentFromRequest(request);
        } catch (RuntimeException ex) {
            throw new org.springframework.web.server.ResponseStatusException(
                org.springframework.http.HttpStatus.BAD_REQUEST,
                ex.getMessage()
            );
        }
    }

    // Update an existing payment
    @PutMapping("/{id}")
    public ResponseEntity<Payment> updatePayment(@PathVariable Long id, @RequestBody Payment payment) {
        payment.setPaymentId(id); // Ensure the ID is set
        return ResponseEntity.ok(service.updatePayment(payment));
    }

    // Delete a payment
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePayment(@PathVariable Long id) {
        service.deletePayment(id);
        return ResponseEntity.noContent().build();
    }

    // JPQL: Get all payments with user and booking details
    @GetMapping("/details")
    public List<Payment> getAllPaymentsWithDetails() {
        return service.getAllPaymentsWithDetails();
    }

    // JPQL: Get payments by user
    @GetMapping("/user/{userId}")
    public List<Payment> getPaymentsByUser(@PathVariable Long userId) {
        return service.getPaymentsByUserId(userId);
    }

    // JPQL: Get payments by booking
    @GetMapping("/booking/{bookingId}")
    public List<Payment> getPaymentsByBooking(@PathVariable Long bookingId) {
        return service.getPaymentsByBookingId(bookingId);
    }
}
