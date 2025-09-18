package com.example.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.springapp.model.Schedule;
import com.example.springapp.repository.ScheduleRepository;

@Service
public class ScheduleService {
    private final ScheduleRepository repo;

     public ScheduleService(ScheduleRepository repo) {
        this.repo = repo;
    }
public List<Schedule> getAllSchedule() {
        return repo.findAll();
    }
public Optional<Schedule> getScheduleById(Long id) {
        return repo.findById(id);
    }
  public Schedule createSchedule(Schedule schedule) {
        return repo.save(schedule);
    }
public Schedule updateSchedule(Schedule schedule) {
        return repo.save(schedule);
    }

 public void deleteSchedule(Long id){
    repo.deleteById(id);
 }
    
}
