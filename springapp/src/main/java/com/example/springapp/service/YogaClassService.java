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
        repo.deleteById(id);
    }
}
