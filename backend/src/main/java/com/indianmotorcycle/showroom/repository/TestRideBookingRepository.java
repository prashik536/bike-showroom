package com.indianmotorcycle.showroom.repository;

import com.indianmotorcycle.showroom.model.TestRideBooking;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TestRideBookingRepository extends JpaRepository<TestRideBooking, Long> {
    List<TestRideBooking> findAllByOrderByCreatedAtDesc();
}
