package com.example.springapp.service;

import com.example.springapp.model.Booking;
import com.example.springapp.model.User;
import com.example.springapp.model.Schedule;
import com.example.springapp.repository.BookingRepository;
import com.example.springapp.repository.UserRepository;
import com.example.springapp.repository.ScheduleRepository;
import com.example.springapp.repository.PaymentRepository;
import com.example.springapp.dto.BookingResponse;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BookingService {

    private final BookingRepository bookingRepo;
    private final UserRepository userRepo;
    private final ScheduleRepository scheduleRepo;
    private final PaymentRepository paymentRepo;

    public BookingService(BookingRepository bookingRepo, UserRepository userRepo, ScheduleRepository scheduleRepo, PaymentRepository paymentRepo) {
        this.bookingRepo = bookingRepo;
        this.userRepo = userRepo;
        this.scheduleRepo = scheduleRepo;
        this.paymentRepo = paymentRepo;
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
        try {
            User user = userRepo.findById(userId)
                    .orElseThrow(() -> new RuntimeException("User not found with id " + userId));

            Schedule schedule = scheduleRepo.findById(scheduleId)
                    .orElseThrow(() -> new RuntimeException("Schedule not found with id " + scheduleId));

            // Check if user has already booked this schedule (only check CONFIRMED bookings)
            List<Booking> existingBookings = bookingRepo.findConfirmedBookingsByUserIdAndScheduleId(userId, scheduleId);
            if (!existingBookings.isEmpty()) {
                throw new RuntimeException("You have already booked this class. Please choose a different schedule.");
            }

            // Create a new clean booking object, use provided status or defaults
            // Ignore any nested user/schedule objects from request and use the resolved ones
            Booking newBooking = new Booking();
            newBooking.setBookingStatus(booking.getBookingStatus() != null ? booking.getBookingStatus() : "CONFIRMED");
            newBooking.setPaymentStatus(booking.getPaymentStatus() != null ? booking.getPaymentStatus() : "PENDING");
            newBooking.setUser(user);  // Use resolved user from database
            newBooking.setSchedule(schedule);  // Use resolved schedule from database

            return bookingRepo.save(newBooking);
        } catch (Exception e) {
            System.err.println("Error in createBooking: " + e.getMessage());
            e.printStackTrace();
            throw e;
        }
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

    // Check if schedule has available capacity
    public boolean isScheduleAvailable(Long scheduleId) {
        Schedule schedule = scheduleRepo.findById(scheduleId)
                .orElseThrow(() -> new RuntimeException("Schedule not found with id " + scheduleId));
        
        int currentBookings = bookingRepo.findConfirmedBookingsByScheduleId(scheduleId).size();
        int capacity = schedule.getYogaClass().getCapacity();
        
        return currentBookings < capacity;
    }

    // Check if user already has a booking for this schedule
    public boolean hasUserBookedSchedule(Long userId, Long scheduleId) {
        List<Booking> userBookings = bookingRepo.findConfirmedBookingsByUserIdAndScheduleId(userId, scheduleId);
        return !userBookings.isEmpty();
    }

    // Get available spots for a schedule
    public int getAvailableSpots(Long scheduleId) {
        Schedule schedule = scheduleRepo.findById(scheduleId)
                .orElseThrow(() -> new RuntimeException("Schedule not found with id " + scheduleId));
        
        int currentBookings = bookingRepo.findConfirmedBookingsByScheduleId(scheduleId).size();
        int capacity = schedule.getYogaClass().getCapacity();
        
        return Math.max(0, capacity - currentBookings);
    }

    // Cancel booking
    public void cancelBooking(Long bookingId) {
        Booking booking = bookingRepo.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found with id " + bookingId));
        
        // Check if booking can be cancelled (e.g., not already cancelled, not too close to class time)
        if ("CANCELLED".equals(booking.getBookingStatus())) {
            throw new RuntimeException("Booking is already cancelled");
        }
        
        // Update booking status to cancelled
        booking.setBookingStatus("CANCELLED");
        bookingRepo.save(booking);
    }

    // Get bookings by user email (for user lookup)
    public List<Booking> getBookingsByUserEmail(String email) {
        System.out.println("BookingService: Searching for bookings with email: " + email);
        try {
            List<Booking> bookings = bookingRepo.findByUserEmail(email);
            System.out.println("BookingService: Found " + bookings.size() + " bookings");
            return bookings;
        } catch (Exception e) {
            System.err.println("BookingService: Error in getBookingsByUserEmail: " + e.getMessage());
            e.printStackTrace();
            throw e;
        }
    }
    
    // Get bookings by user email with proper DTO conversion
    public List<BookingResponse> getBookingsByUserEmailAsResponse(String email) {
        System.out.println("BookingService: Searching for bookings with email: " + email);
        try {
            List<Booking> bookings = bookingRepo.findByUserEmail(email);
            System.out.println("BookingService: Found " + bookings.size() + " bookings");
            
            return bookings.stream()
                .map(this::convertToBookingResponse)
                .collect(java.util.stream.Collectors.toList());
        } catch (Exception e) {
            System.err.println("BookingService: Error in getBookingsByUserEmailAsResponse: " + e.getMessage());
            e.printStackTrace();
            throw e;
        }
    }
    
    // Convert Booking entity to BookingResponse DTO
    private BookingResponse convertToBookingResponse(Booking booking) {
        BookingResponse response = new BookingResponse();
        response.setBookingId(booking.getBookingId());
        response.setBookingStatus(booking.getBookingStatus());
        response.setPaymentStatus(booking.getPaymentStatus());
        
        // Convert User
        if (booking.getUser() != null) {
            BookingResponse.UserInfo userInfo = new BookingResponse.UserInfo(
                booking.getUser().getUserId(),
                booking.getUser().getName(),
                booking.getUser().getEmail(),
                booking.getUser().getPhone(),
                booking.getUser().getMembershipType()
            );
            response.setUser(userInfo);
        }
        
        // Convert Schedule
        if (booking.getSchedule() != null) {
            BookingResponse.ScheduleInfo scheduleInfo = new BookingResponse.ScheduleInfo(
                booking.getSchedule().getScheduleId(),
                booking.getSchedule().getDate(),
                booking.getSchedule().getStartTime(),
                booking.getSchedule().getEndTime()
            );
            
            // Convert YogaClass
            if (booking.getSchedule().getYogaClass() != null) {
                BookingResponse.ClassInfo classInfo = new BookingResponse.ClassInfo(
                    booking.getSchedule().getYogaClass().getClassId(),
                    booking.getSchedule().getYogaClass().getClassName(),
                    booking.getSchedule().getYogaClass().getDescription(),
                    booking.getSchedule().getYogaClass().getDuration(),
                    booking.getSchedule().getYogaClass().getCapacity(),
                    booking.getSchedule().getYogaClass().getPrice()
                );
                scheduleInfo.setYogaClass(classInfo);
            }
            
            // Convert Trainer
            if (booking.getSchedule().getTrainer() != null) {
                BookingResponse.TrainerInfo trainerInfo = new BookingResponse.TrainerInfo(
                    booking.getSchedule().getTrainer().getTrainerId(),
                    booking.getSchedule().getTrainer().getName(),
                    booking.getSchedule().getTrainer().getEmail(),
                    booking.getSchedule().getTrainer().getPhone(),
                    booking.getSchedule().getTrainer().getSpecialization(),
                    booking.getSchedule().getTrainer().getExperienceYears()
                );
                scheduleInfo.setTrainer(trainerInfo);
            }
            
            response.setSchedule(scheduleInfo);
        }
        
        return response;
    }

    // ✅ Update payment status (Admin function)
    public Booking updatePaymentStatus(Long bookingId, String paymentStatus) {
        try {
            Booking booking = bookingRepo.findById(bookingId)
                    .orElseThrow(() -> new RuntimeException("Booking not found with id " + bookingId));
            
            System.out.println("BookingService: Updating booking " + bookingId + " payment status from " + 
                             booking.getPaymentStatus() + " to " + paymentStatus);
            
            booking.setPaymentStatus(paymentStatus);
            Booking updatedBooking = bookingRepo.save(booking);
            
            // Also update the related payment record if it exists
            if (updatedBooking.getPayment() != null) {
                updatedBooking.getPayment().setStatus(paymentStatus);
                paymentRepo.save(updatedBooking.getPayment());
                System.out.println("BookingService: Also updated payment record status to " + paymentStatus);
            }
            
            System.out.println("BookingService: Successfully updated payment status for booking " + bookingId);
            return updatedBooking;
        } catch (Exception e) {
            System.err.println("BookingService: Error updating payment status: " + e.getMessage());
            e.printStackTrace();
            throw e;
        }
    }

}
