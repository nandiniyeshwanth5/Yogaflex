package com.example.springapp.controller;

import com.example.springapp.model.Booking;
import com.example.springapp.service.BookingService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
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
    public ResponseEntity<Booking> createBooking(
            @PathVariable Long userId,
            @PathVariable Long scheduleId,
            @RequestBody Booking booking) {
        return ResponseEntity.ok(service.createBooking(userId, scheduleId, booking));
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
}
