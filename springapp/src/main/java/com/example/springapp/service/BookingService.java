package com.example.springapp.service;

import com.example.springapp.model.Booking;
import com.example.springapp.model.User;
import com.example.springapp.model.Schedule;
import com.example.springapp.repository.BookingRepository;
import com.example.springapp.repository.UserRepository;
import com.example.springapp.repository.ScheduleRepository;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BookingService {

    private final BookingRepository bookingRepo;
    private final UserRepository userRepo;
    private final ScheduleRepository scheduleRepo;

    public BookingService(BookingRepository bookingRepo, UserRepository userRepo, ScheduleRepository scheduleRepo) {
        this.bookingRepo = bookingRepo;
        this.userRepo = userRepo;
        this.scheduleRepo = scheduleRepo;
    }

    // Get all bookings
    public List<Booking> getAllBooking() {
        return bookingRepo.findAll();
    }

    // Get booking by ID
    public Optional<Booking> getBookingById(Long id) {
        return bookingRepo.findById(id);
    }

    // Create booking with userId and scheduleId
    public Booking createBooking(Long userId, Long scheduleId, Booking booking) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id " + userId));

        Schedule schedule = scheduleRepo.findById(scheduleId)
                .orElseThrow(() -> new RuntimeException("Schedule not found with id " + scheduleId));

        booking.setUser(user);
        booking.setSchedule(schedule);

        return bookingRepo.save(booking);
    }

    // Update booking
    public Booking updateBooking(Booking booking) {
        return bookingRepo.save(booking);
    }

    // Delete booking
    public void deleteBooking(Long id) {
        bookingRepo.deleteById(id);
    }

    // JPQL: Get all bookings with user and schedule details
    public List<Booking> getAllBookingsWithDetails() {
        return bookingRepo.findAllWithUserAndSchedule();
    }

    // JPQL: Get bookings by user
    public List<Booking> getBookingsByUserId(Long userId) {
        return bookingRepo.findByUserId(userId);
    }

    // JPQL: Get bookings by schedule
    public List<Booking> getBookingsByScheduleId(Long scheduleId) {
        return bookingRepo.findByScheduleId(scheduleId);
    }
}
