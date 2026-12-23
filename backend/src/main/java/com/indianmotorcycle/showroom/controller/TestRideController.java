package com.indianmotorcycle.showroom.controller;

import com.indianmotorcycle.showroom.model.Motorcycle;
import com.indianmotorcycle.showroom.model.TestRideBooking;
import com.indianmotorcycle.showroom.repository.MotorcycleRepository;
import com.indianmotorcycle.showroom.repository.TestRideBookingRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;
import java.util.Set;

@RestController
@RequestMapping("/api/test-rides")
public class TestRideController {

    private static final Set<String> ALLOWED_STATUSES = Set.of("PENDING", "CONFIRMED", "COMPLETED", "CANCELLED");

    private final TestRideBookingRepository bookingRepository;
    private final MotorcycleRepository motorcycleRepository;

    public TestRideController(TestRideBookingRepository bookingRepository,
                              MotorcycleRepository motorcycleRepository) {
        this.bookingRepository = bookingRepository;
        this.motorcycleRepository = motorcycleRepository;
    }

    @GetMapping
    public List<TestRideBooking> getAllBookings() {
        return bookingRepository.findAllByOrderByCreatedAtDesc();
    }

    @PostMapping
    public ResponseEntity<TestRideBooking> createBooking(@Valid @RequestBody TestRideBooking booking) {
        Motorcycle bike = motorcycleRepository.findById(booking.getMotorcycleId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Selected motorcycle not found"));

        booking.setId(null);
        booking.setMotorcycleName(bike.getName());
        booking.setStatus("PENDING");
        TestRideBooking saved = bookingRepository.save(booking);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @PatchMapping("/{id}/status")
    public TestRideBooking updateBookingStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        String newStatus = body.get("status");
        if (newStatus == null || !ALLOWED_STATUSES.contains(newStatus.toUpperCase())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid booking status");
        }

        TestRideBooking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Booking not found"));

        booking.setStatus(newStatus.toUpperCase());
        return bookingRepository.save(booking);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBooking(@PathVariable Long id) {
        if (!bookingRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Booking not found");
        }
        bookingRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
