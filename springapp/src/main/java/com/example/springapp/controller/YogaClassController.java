package com.example.springapp.controller;

import com.example.springapp.model.YogaClass;
import com.example.springapp.service.YogaClassService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/classes")
@CrossOrigin(originPatterns = {"http://localhost:*", "http://127.0.0.1:*"}, allowCredentials = "true")
public class YogaClassController {

    private final YogaClassService service;

    public YogaClassController(YogaClassService service) {
        this.service = service;
    }

    // Get all yoga classes
    @GetMapping
    public List<YogaClass> getAllYogaClasses() {
        return service.getAllYogaClasses();
    }

    // Get yoga class by ID
    @GetMapping("/{id}")
    public ResponseEntity<YogaClass> getYogaClassById(@PathVariable Long id) {
        return service.getYogaClassById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Create yoga class
    @PostMapping
    public YogaClass createYogaClass(@RequestBody YogaClass yogaClass) {
        return service.createYogaClass(yogaClass);
    }

    // Update yoga class
    @PutMapping("/{id}")
    public ResponseEntity<YogaClass> updateYogaClass(@PathVariable Long id, @RequestBody YogaClass yogaClass) {
        yogaClass.setYogaClassId(id); // make sure the id is set
        return ResponseEntity.ok(service.updateYogaClass(yogaClass));
    }

    // Delete yoga class
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteYogaClass(@PathVariable Long id) {
        service.deleteYogaClass(id);
        return ResponseEntity.noContent().build();
    }
}
