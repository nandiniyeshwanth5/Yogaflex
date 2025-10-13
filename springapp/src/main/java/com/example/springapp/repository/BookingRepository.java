package com.example.springapp.repository;

import com.example.springapp.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    // Fetch all bookings with user and schedule details
    @Query("SELECT b FROM Booking b JOIN FETCH b.user u JOIN FETCH b.schedule s")
    List<Booking> findAllWithUserAndSchedule();

    // Fetch bookings for a specific user
    @Query("SELECT b FROM Booking b JOIN FETCH b.user u JOIN FETCH b.schedule s WHERE u.userId = :userId")
    List<Booking> findByUserId(@Param("userId") Long userId);

    // Fetch bookings for a specific schedule
    @Query("SELECT b FROM Booking b JOIN FETCH b.user u JOIN FETCH b.schedule s WHERE s.scheduleId = :scheduleId")
    List<Booking> findByScheduleId(@Param("scheduleId") Long scheduleId);

    // Fetch bookings for a specific user by email
    @Query("SELECT b FROM Booking b JOIN FETCH b.user u JOIN FETCH b.schedule s WHERE u.email = :email")
    List<Booking> findByUserEmail(@Param("email") String email);

    // Check if user has already booked a specific schedule
    @Query("SELECT b FROM Booking b WHERE b.user.userId = :userId AND b.schedule.scheduleId = :scheduleId")
    List<Booking> findByUserIdAndScheduleId(@Param("userId") Long userId, @Param("scheduleId") Long scheduleId);

    // Fetch CONFIRMED bookings for a specific schedule (excludes cancelled bookings)
    @Query("SELECT b FROM Booking b WHERE b.schedule.scheduleId = :scheduleId AND b.bookingStatus = 'CONFIRMED'")
    List<Booking> findConfirmedBookingsByScheduleId(@Param("scheduleId") Long scheduleId);

    // Check if user has already booked a specific schedule with CONFIRMED status
    @Query("SELECT b FROM Booking b WHERE b.user.userId = :userId AND b.schedule.scheduleId = :scheduleId AND b.bookingStatus = 'CONFIRMED'")
    List<Booking> findConfirmedBookingsByUserIdAndScheduleId(@Param("userId") Long userId, @Param("scheduleId") Long scheduleId);
}
