package com.example.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.springapp.model.YogaClass;
import com.example.springapp.repository.YogaClassRepository;

@Service
public class YogaClassService {

    private final YogaClassRepository repo;

    public YogaClassService(YogaClassRepository repo) {
        this.repo = repo;
    }

    public List<YogaClass> getAllYogaClasses() {
        return repo.findAll();
    }

    public Optional<YogaClass> getYogaClassById(Long id) {
        return repo.findById(id);
    }

    public YogaClass createYogaClass(YogaClass yogaClass) {
        return repo.save(yogaClass);
    }

    public YogaClass updateYogaClass(YogaClass yogaClass) {
        return repo.save(yogaClass);
    }

    public void deleteYogaClass(Long id) {
        // First check if the class exists
        Optional<YogaClass> yogaClassOpt = repo.findById(id);
        if (yogaClassOpt.isEmpty()) {
            throw new RuntimeException("Yoga class not found with id: " + id);
        }
        
        YogaClass yogaClass = yogaClassOpt.get();
        
        // Check if class has any schedules (which would have bookings)
        if (yogaClass.getSchedules() != null && !yogaClass.getSchedules().isEmpty()) {
            throw new RuntimeException("Cannot delete yoga class with existing schedules and bookings. Please delete all schedules first.");
        }
        
        // If no schedules, safe to delete
        repo.deleteById(id);
    }
}
