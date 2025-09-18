package com.example.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

import com.example.springapp.model.Payment;

@Repository
public interface PaymentRepository extends JpaRepository<Payment,Long> {
    // Fetch all payments with User and Booking details
    @Query("SELECT p FROM Payment p JOIN FETCH p.user u JOIN FETCH p.booking b")
    List<Payment> findAllWithUserAndBooking();

    // Fetch payments for a specific User
    @Query("SELECT p FROM Payment p JOIN FETCH p.user u JOIN FETCH p.booking b WHERE u.userId = :userId")
    List<Payment> findByUserId(@Param("userId") Long userId);

    // Fetch payment for a specific Booking
    @Query("SELECT p FROM Payment p JOIN FETCH p.user u JOIN FETCH p.booking b WHERE b.bookingId = :bookingId")
    List<Payment> findByBookingId(@Param("bookingId") Long bookingId);
} 