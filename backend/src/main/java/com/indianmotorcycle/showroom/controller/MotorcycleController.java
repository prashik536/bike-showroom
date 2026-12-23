package com.indianmotorcycle.showroom.controller;

import com.indianmotorcycle.showroom.model.Motorcycle;
import com.indianmotorcycle.showroom.repository.MotorcycleRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/motorcycles")
public class MotorcycleController {

    private final MotorcycleRepository motorcycleRepository;

    public MotorcycleController(MotorcycleRepository motorcycleRepository) {
        this.motorcycleRepository = motorcycleRepository;
    }

    @GetMapping
    public List<Motorcycle> getAllMotorcycles(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String search) {
        if (search != null && !search.isBlank()) {
            String query = search.trim();
            return motorcycleRepository.findByNameContainingIgnoreCaseOrCategoryContainingIgnoreCase(query, query);
        }
        if (category != null && !category.isBlank() && !category.equalsIgnoreCase("All")) {
            return motorcycleRepository.findByCategoryIgnoreCase(category.trim());
        }
        return motorcycleRepository.findAll();
    }

    @GetMapping("/{id}")
    public Motorcycle getMotorcycleById(@PathVariable Long id) {
        return motorcycleRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Motorcycle not found"));
    }

    @PostMapping
    public ResponseEntity<Motorcycle> createMotorcycle(@Valid @RequestBody Motorcycle motorcycle) {
        motorcycle.setId(null);
        Motorcycle saved = motorcycleRepository.save(motorcycle);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @PutMapping("/{id}")
    public Motorcycle updateMotorcycle(@PathVariable Long id, @Valid @RequestBody Motorcycle payload) {
        Motorcycle existing = motorcycleRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Motorcycle not found"));

        existing.setName(payload.getName());
        existing.setCategory(payload.getCategory());
        existing.setEngineCc(payload.getEngineCc());
        existing.setHorsepower(payload.getHorsepower());
        existing.setTorqueNm(payload.getTorqueNm());
        existing.setPrice(payload.getPrice());
        existing.setColor(payload.getColor());
        existing.setStockQuantity(payload.getStockQuantity());
        existing.setImageUrl(payload.getImageUrl());
        existing.setDescription(payload.getDescription());
        existing.setFeatured(payload.getFeatured() != null ? payload.getFeatured() : existing.getFeatured());
        existing.setModelYear(payload.getModelYear() != null ? payload.getModelYear() : existing.getModelYear());

        return motorcycleRepository.save(existing);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMotorcycle(@PathVariable Long id) {
        if (!motorcycleRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Motorcycle not found");
        }
        motorcycleRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
