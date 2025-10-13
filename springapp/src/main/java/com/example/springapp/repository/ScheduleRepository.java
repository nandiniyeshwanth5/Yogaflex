package com.example.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import com.example.springapp.model.Schedule;
import java.util.List;

@Repository
public interface ScheduleRepository extends JpaRepository<Schedule, Long> {

    // Fetch schedules for a specific trainer
    @Query("SELECT s FROM Schedule s WHERE s.trainer.trainerId = :trainerId")
    List<Schedule> findByTrainerId(@Param("trainerId") Long trainerId);

    // Fetch schedules for a specific yoga class
    @Query("SELECT s FROM Schedule s WHERE s.yogaClass.classId = :classId")
    List<Schedule> findByYogaClassId(@Param("classId") Long classId);

    // Fetch all schedules with yoga class and trainer details
    @Query("SELECT s FROM Schedule s JOIN FETCH s.yogaClass y JOIN FETCH s.trainer t")
    List<Schedule> findAllWithYogaClassAndTrainer();
}
