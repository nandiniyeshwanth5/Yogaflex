package com.example.springapp.model;

import jakarta.persistence.*;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonIgnore;
import java.util.List;

@Entity
@Data
@Table(name = "trainers")
public class Trainer {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long trainerId;

    private String name;
    private String specialization;
    private int experienceYears;
    private String email;
    private String phone;

@OneToMany(mappedBy = "trainer", cascade = CascadeType.ALL, orphanRemoval = true)
@JsonIgnore
private List<Schedule> schedules;


    // getters and setters
}
