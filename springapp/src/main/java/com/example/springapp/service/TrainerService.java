package com.example.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.springapp.model.Trainer;
import com.example.springapp.repository.TrainerRepository;

@Service
public class TrainerService {

    private final TrainerRepository repo;

    public TrainerService(TrainerRepository repo) {
        this.repo = repo;
    }

    public List<Trainer> getAllTrainers() {
        return repo.findAll();
    }

    public Optional<Trainer> getTrainerById(Long id) {
        return repo.findById(id);
    }

    public Trainer createTrainer(Trainer trainer) {
        return repo.save(trainer);
    }

    public Trainer updateTrainer(Trainer trainer) {
        return repo.save(trainer);
    }

    public void deleteTrainer(Long id) {
        repo.deleteById(id);
    }
}
