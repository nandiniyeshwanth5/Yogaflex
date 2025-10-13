package com.example.springapp.model;

import jakarta.persistence.*;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonIgnore;
import java.util.List;

@Data
@Entity
@Table(name = "classes")
public class YogaClass {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long classId;

    private String className;
    private String description;
    private int duration;  // in minutes
    private int capacity;
    private Double price;  // class fee in rupees (nullable for backward compatibility)

    // One yoga class can have many schedules
    @OneToMany(mappedBy = "yogaClass", cascade = CascadeType.PERSIST)
    @JsonIgnore
    private List<Schedule> schedules;

    public void setYogaClassId(Long id) {
        this.classId = id;
    }
}
