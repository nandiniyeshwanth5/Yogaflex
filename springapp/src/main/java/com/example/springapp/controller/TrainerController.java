package com.example.springapp.controller;

import com.example.springapp.model.Trainer;
import com.example.springapp.service.TrainerService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/trainers")
@CrossOrigin(originPatterns = {"http://localhost:*", "http://127.0.0.1:*"}, allowCredentials = "true")
public class TrainerController {

    private final TrainerService service;

    public TrainerController(TrainerService service) {
        this.service = service;
    }

    // Get all trainers
    @GetMapping
    public List<Trainer> getAllTrainers() {
        return service.getAllTrainers();
    }

    // Get trainer by ID
    @GetMapping("/{id}")
    public ResponseEntity<Trainer> getTrainerById(@PathVariable Long id) {
        return service.getTrainerById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Create new trainer
    @PostMapping
    public Trainer createTrainer(@RequestBody Trainer trainer) {
        return service.createTrainer(trainer);
    }

    // Update trainer
    @PutMapping("/{id}")
    public ResponseEntity<Trainer> updateTrainer(@PathVariable Long id, @RequestBody Trainer trainer) {
        trainer.setTrainerId(id); // make sure ID is set before saving
        return ResponseEntity.ok(service.updateTrainer(trainer));
    }

    // Delete trainer
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTrainer(@PathVariable Long id) {
        service.deleteTrainer(id);
        return ResponseEntity.noContent().build();
    }
}
