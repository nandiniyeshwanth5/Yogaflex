package com.example.springapp.model;

import jakarta.persistence.*;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonIgnore;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;  // <-- needed for List<Booking>

@Entity
@Data
@Table(name = "schedules")
public class Schedule {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long scheduleId;

    // Each schedule belongs to one yoga class
    @ManyToOne
    @JoinColumn(name = "class_id", nullable = false)
    private YogaClass yogaClass;

    // Each schedule is assigned to one trainer
    @ManyToOne
    @JoinColumn(name = "trainer_id", nullable = false)
    private Trainer trainer;

    private LocalDate date;
    private LocalTime startTime;
    private LocalTime endTime;

    // One schedule can have many bookings
    @OneToMany(mappedBy = "schedule", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<Booking> bookings;
}
