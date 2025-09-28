package com.example.springapp.model;

import jakarta.persistence.*;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonIgnore;

import java.time.LocalDateTime;

@Entity
@Data
@Table(name = "payments")
public class Payment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long paymentId;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    private double amount;
    private String paymentMethod; // UPI, Card, Cash
    private LocalDateTime paymentDate;
    private String status; // Success, Failed, Refund

    // getters and setters
    @OneToOne
    @JoinColumn(name = "booking_id")
    private Booking booking;

}
