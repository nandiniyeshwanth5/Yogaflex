package com.example.springapp.service;

import com.example.springapp.model.Payment;
import com.example.springapp.repository.PaymentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PaymentService {
    private final PaymentRepository repo;

    public PaymentService(PaymentRepository repo) {
        this.repo = repo;
    }

    public List<Payment> getAllPayment() {
        return repo.findAll();
    }

    public Optional<Payment> getPaymentById(Long id) {
        return repo.findById(id);
    }

    public Payment createPayment(Payment payment) {
        return repo.save(payment);
    }

    public Payment updatePayment(Payment payment) {
        return repo.save(payment);
    }

    public void deletePayment(Long id) {
        repo.deleteById(id);
    }

    // JPQL: Get all payments with user and booking
    public List<Payment> getAllPaymentsWithDetails() {
        return repo.findAllWithUserAndBooking();
    }

    // JPQL: Get payments by user
    public List<Payment> getPaymentsByUserId(Long userId) {
        return repo.findByUserId(userId);
    }

    // JPQL: Get payments by booking
    public List<Payment> getPaymentsByBookingId(Long bookingId) {
        return repo.findByBookingId(bookingId);
    }
}
