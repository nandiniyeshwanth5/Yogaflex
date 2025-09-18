package com.example.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.springapp.model.Trainer;

@Repository
public interface TrainerRepository extends JpaRepository<Trainer ,Long> {
    @Query("SELECT t FROM Trainer t JOIN FETCH t.schedules WHERE t.trainerId = :trainerId")
    Trainer findTrainerWithSchedules(@Param("trainerId") Long trainerId);
}
    
