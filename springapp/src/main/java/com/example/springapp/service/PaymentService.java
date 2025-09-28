package com.example.springapp.service;

import com.example.springapp.model.Payment;
import com.example.springapp.model.User;
import com.example.springapp.model.Booking;
import com.example.springapp.repository.PaymentRepository;
import com.example.springapp.repository.UserRepository;
import com.example.springapp.repository.BookingRepository;
import com.example.springapp.dto.PaymentCreateRequest;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Optional;

@Service
public class PaymentService {
    private final PaymentRepository paymentRepo;
    private final UserRepository userRepo;
    private final BookingRepository bookingRepo;

    public PaymentService(PaymentRepository paymentRepo, UserRepository userRepo, BookingRepository bookingRepo) {
        this.paymentRepo = paymentRepo;
        this.userRepo = userRepo;
        this.bookingRepo = bookingRepo;
    }

    public List<Payment> getAllPayment() {
        return paymentRepo.findAllWithUserAndBooking();
    }

    public Optional<Payment> getPaymentById(Long id) {
        return paymentRepo.findById(id);
    }

    public Payment createPayment(Payment payment) {
        return paymentRepo.save(payment);
    }

    // New method to handle frontend's nested object structure
    public Payment createPaymentFromRequest(PaymentCreateRequest request) {
        // Find user and booking
        User user = userRepo.findById(request.getUser().getUserId())
                .orElseThrow(() -> new RuntimeException("User not found with id " + request.getUser().getUserId()));
        
        Booking booking = bookingRepo.findById(request.getBooking().getBookingId())
                .orElseThrow(() -> new RuntimeException("Booking not found with id " + request.getBooking().getBookingId()));

        // Create payment object
        Payment payment = new Payment();
        payment.setUser(user);
        payment.setBooking(booking);
        payment.setAmount(request.getAmount());
        payment.setPaymentMethod(request.getPaymentMethod());
        payment.setStatus(request.getStatus());
        
        // Parse date string to LocalDateTime
        if (request.getPaymentDate() != null && !request.getPaymentDate().isEmpty()) {
            try {
                payment.setPaymentDate(LocalDateTime.parse(request.getPaymentDate()));
            } catch (Exception e) {
                // If parsing fails, use current time
                payment.setPaymentDate(LocalDateTime.now());
            }
        } else {
            payment.setPaymentDate(LocalDateTime.now());
        }

        return paymentRepo.save(payment);
    }

    public Payment updatePayment(Payment payment) {
        return paymentRepo.save(payment);
    }

    public void deletePayment(Long id) {
        paymentRepo.deleteById(id);
    }

    // JPQL: Get all payments with user and booking
    public List<Payment> getAllPaymentsWithDetails() {
        return paymentRepo.findAllWithUserAndBooking();
    }

    // JPQL: Get payments by user
    public List<Payment> getPaymentsByUserId(Long userId) {
        return paymentRepo.findByUserId(userId);
    }

    // JPQL: Get payments by booking
    public List<Payment> getPaymentsByBookingId(Long bookingId) {
        return paymentRepo.findByBookingId(bookingId);
    }
}
