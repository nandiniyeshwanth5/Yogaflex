package com.example.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.springapp.model.Schedule;
import com.example.springapp.model.YogaClass;
import com.example.springapp.model.Trainer;
import com.example.springapp.repository.ScheduleRepository;
import com.example.springapp.repository.YogaClassRepository;
import com.example.springapp.repository.TrainerRepository;

@Service
public class ScheduleService {
    private final ScheduleRepository scheduleRepo;
    private final YogaClassRepository yogaClassRepo;
    private final TrainerRepository trainerRepo;

    public ScheduleService(ScheduleRepository scheduleRepo, YogaClassRepository yogaClassRepo, TrainerRepository trainerRepo) {
        this.scheduleRepo = scheduleRepo;
        this.yogaClassRepo = yogaClassRepo;
        this.trainerRepo = trainerRepo;
    }
    public List<Schedule> getAllSchedule() {
        return scheduleRepo.findAll();
    }

    public List<Schedule> getAllSchedulesWithDetails() {
        return scheduleRepo.findAllWithYogaClassAndTrainer();
    }
    
    public Optional<Schedule> getScheduleById(Long id) {
        return scheduleRepo.findById(id);
    }
    
    public Schedule createSchedule(Schedule schedule) {
        // If the schedule has nested objects, we need to fetch the actual entities
        if (schedule.getYogaClass() != null && schedule.getYogaClass().getClassId() != null) {
            YogaClass yogaClass = yogaClassRepo.findById(schedule.getYogaClass().getClassId())
                .orElseThrow(() -> new RuntimeException("YogaClass not found with id " + schedule.getYogaClass().getClassId()));
            schedule.setYogaClass(yogaClass);
        }
        
        if (schedule.getTrainer() != null && schedule.getTrainer().getTrainerId() != null) {
            Trainer trainer = trainerRepo.findById(schedule.getTrainer().getTrainerId())
                .orElseThrow(() -> new RuntimeException("Trainer not found with id " + schedule.getTrainer().getTrainerId()));
            schedule.setTrainer(trainer);
        }
        
        return scheduleRepo.save(schedule);
    }
    
    public Schedule updateSchedule(Schedule schedule) {
        return scheduleRepo.save(schedule);
    }

    public void deleteSchedule(Long id){
        scheduleRepo.deleteById(id);
    }
    
}
