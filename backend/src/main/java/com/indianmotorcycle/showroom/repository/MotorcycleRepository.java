package com.indianmotorcycle.showroom.repository;

import com.indianmotorcycle.showroom.model.Motorcycle;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MotorcycleRepository extends JpaRepository<Motorcycle, Long> {
    List<Motorcycle> findByCategoryIgnoreCase(String category);
    List<Motorcycle> findByNameContainingIgnoreCaseOrCategoryContainingIgnoreCase(String name, String category);
    List<Motorcycle> findByFeaturedTrue();
}
