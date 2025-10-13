package com.example.springapp.controller;

import com.example.springapp.model.Booking;
import com.example.springapp.service.BookingService;
import com.example.springapp.dto.AvailabilityResponse;
import com.example.springapp.dto.ErrorResponse;
import com.example.springapp.dto.CancellationResponse;
import com.example.springapp.dto.BookingResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.Set;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(originPatterns = {"http://localhost:*", "http://127.0.0.1:*"}, allowCredentials = "true")
public class BookingController {

    private final BookingService service;

    public BookingController(BookingService service) {
        this.service = service;
    }

    // ✅ Get all bookings
    @GetMapping
    public List<Booking> getAllBookings() {
        return service.getAllBooking();
    }

    // ✅ Get booking by ID
    @GetMapping("/{id}")
    public ResponseEntity<Booking> getBookingById(@PathVariable Long id) {
        return service.getBookingById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ✅ Create booking (ensures User & Schedule exist)
    @PostMapping("/{userId}/{scheduleId}")
    public ResponseEntity<?> createBooking(
            @PathVariable Long userId,
            @PathVariable Long scheduleId,
            @RequestBody Booking booking) {
        try {
            System.out.println("Creating booking for userId: " + userId + ", scheduleId: " + scheduleId);
            Booking createdBooking = service.createBooking(userId, scheduleId, booking);
            System.out.println("Booking created successfully with ID: " + createdBooking.getBookingId());
            return ResponseEntity.ok(createdBooking);
        } catch (Exception e) {
            System.err.println("Error creating booking: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body(new ErrorResponse("Failed to create booking: " + e.getMessage()));
        }
    }

    // ✅ Update booking
    @PutMapping("/{id}")
    public ResponseEntity<Booking> updateBooking(
            @PathVariable Long id,
            @RequestBody Booking booking) {
        booking.setBookingId(id);
        return ResponseEntity.ok(service.updateBooking(booking));
    }

    // ✅ Delete booking
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBooking(@PathVariable Long id) {
        service.deleteBooking(id);
        return ResponseEntity.noContent().build();
    }

    // ✅ Check if schedule is available
    @GetMapping("/availability/{scheduleId}")
    public ResponseEntity<?> checkAvailability(@PathVariable Long scheduleId) {
        try {
            boolean isAvailable = service.isScheduleAvailable(scheduleId);
            int availableSpots = service.getAvailableSpots(scheduleId);
            
            return ResponseEntity.ok(new AvailabilityResponse(isAvailable, availableSpots, scheduleId));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ErrorResponse(e.getMessage()));
        }
    }

    // ✅ Cancel booking
    @PutMapping("/cancel/{bookingId}")
    public ResponseEntity<?> cancelBooking(@PathVariable Long bookingId) {
        try {
            service.cancelBooking(bookingId);
            return ResponseEntity.ok(new CancellationResponse("Booking cancelled successfully", bookingId));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new ErrorResponse(e.getMessage()));
        }
    }

    // ✅ Get bookings by user email
    @GetMapping("/user/{email}")
    public ResponseEntity<?> getBookingsByUserEmail(@PathVariable String email) {
        try {
            System.out.println("Fetching bookings for email: " + email);
            List<BookingResponse> bookings = service.getBookingsByUserEmailAsResponse(email);
            System.out.println("Found " + bookings.size() + " bookings for email: " + email);
            return ResponseEntity.ok(bookings);
        } catch (Exception e) {
            System.err.println("Error fetching bookings for email " + email + ": " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body(new ErrorResponse(e.getMessage()));
        }
    }

    // ✅ Update payment status (Admin only)
    @PutMapping("/{bookingId}/payment-status")
    public ResponseEntity<?> updatePaymentStatus(
            @PathVariable Long bookingId,
            @RequestBody Map<String, String> statusUpdate) {
        try {
            String newStatus = statusUpdate.get("paymentStatus");
            if (newStatus == null || newStatus.trim().isEmpty()) {
                return ResponseEntity.badRequest().body(new ErrorResponse("Payment status is required"));
            }
            
            // Validate status values
            if (!newStatus.equals("PENDING") && !newStatus.equals("SUCCESS") && !newStatus.equals("FAILED")) {
                return ResponseEntity.badRequest().body(new ErrorResponse("Invalid payment status. Must be PENDING, SUCCESS, or FAILED"));
            }
            
            Booking updatedBooking = service.updatePaymentStatus(bookingId, newStatus);
            System.out.println("Payment status updated for booking " + bookingId + " to: " + newStatus);
            
            return ResponseEntity.ok(updatedBooking);
        } catch (Exception e) {
            System.err.println("Error updating payment status: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body(new ErrorResponse("Failed to update payment status: " + e.getMessage()));
        }
    }

    // ✅ Get all bookings with payment details (Admin view)
    @GetMapping("/admin/payments")
    public ResponseEntity<?> getAllBookingsForPaymentManagement() {
        try {
            List<Booking> allBookings = service.getAllBookingsWithDetails();
            System.out.println("Admin: Retrieved " + allBookings.size() + " bookings for payment management");
            return ResponseEntity.ok(allBookings);
        } catch (Exception e) {
            System.err.println("Error retrieving bookings for admin: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body(new ErrorResponse(e.getMessage()));
        }
    }

    // ✅ Debug endpoint - Get all users with their emails
    @GetMapping("/debug/users")
    public ResponseEntity<?> getAllUsersForDebug() {
        try {
            List<Booking> allBookings = service.getAllBookingsWithDetails();
            System.out.println("Total bookings in system: " + allBookings.size());
            
            // Extract unique user emails
            Set<String> userEmails = allBookings.stream()
                .map(booking -> booking.getUser().getEmail())
                .collect(Collectors.toSet());
            
            System.out.println("User emails in system: " + userEmails);
            
            Map<String, Object> debugInfo = new HashMap<>();
            debugInfo.put("totalBookings", allBookings.size());
            debugInfo.put("userEmails", userEmails);
            debugInfo.put("bookings", allBookings);
            
            return ResponseEntity.ok(debugInfo);
        } catch (Exception e) {
            System.err.println("Error in debug endpoint: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body(new ErrorResponse(e.getMessage()));
        }
    }
}
