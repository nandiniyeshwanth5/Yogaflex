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

    public Payment createPaymentFromRequest(PaymentCreateRequest request) {
        if (request == null) {
            throw new RuntimeException("Request body is required");
        }

        // Resolve userId from nested or flat field
        final Long userId = (request.getUser() != null && request.getUser().getUserId() != null)
                ? request.getUser().getUserId()
                : request.getUserId();
        if (userId == null) {
            throw new RuntimeException("userId is required (nested user.userId or flat userId)");
        }

        // Resolve bookingId from nested or flat field
        final Long bookingId = (request.getBooking() != null && request.getBooking().getBookingId() != null)
                ? request.getBooking().getBookingId()
                : request.getBookingId();
        if (bookingId == null) {
            throw new RuntimeException("bookingId is required (nested booking.bookingId or flat bookingId)");
        }

        // Look up entities
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id " + userId));
        Booking booking = bookingRepo.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found with id " + bookingId));

        // Validate required scalar fields
        if (request.getPaymentMethod() == null || request.getPaymentMethod().trim().isEmpty()) {
            throw new RuntimeException("paymentMethod is required");
        }
        if (request.getStatus() == null || request.getStatus().trim().isEmpty()) {
            throw new RuntimeException("status is required");
        }
        if (request.getAmount() <= 0) {
            throw new RuntimeException("amount must be greater than 0");
        }

        // Create payment
        Payment payment = new Payment();
        payment.setUser(user);
        payment.setBooking(booking);
        payment.setAmount(request.getAmount());
        payment.setPaymentMethod(request.getPaymentMethod().trim());
        payment.setStatus(request.getStatus().trim());

        // Parse date string to LocalDateTime with robustness
        LocalDateTime paymentDateTime = LocalDateTime.now();
        if (request.getPaymentDate() != null && !request.getPaymentDate().trim().isEmpty()) {
            String rawDate = request.getPaymentDate().trim();
            try {
                // Try ISO first
                paymentDateTime = LocalDateTime.parse(rawDate);
            } catch (Exception ignored) {
                try {
                    // Try common patterns like "yyyy-MM-dd'T'HH:mm:ss" without nanos
                    DateTimeFormatter fmt = DateTimeFormatter.ofPattern("yyyy-MM-dd['T'][' ']HH:mm[:ss]");
                    paymentDateTime = LocalDateTime.parse(rawDate, fmt);
                } catch (Exception ignoredToo) {
                    // Fallback to now
                    paymentDateTime = LocalDateTime.now();
                }
            }
        }
        payment.setPaymentDate(paymentDateTime);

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
