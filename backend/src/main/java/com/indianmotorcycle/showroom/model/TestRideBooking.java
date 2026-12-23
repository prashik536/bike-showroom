package com.indianmotorcycle.showroom.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.Instant;
import java.time.LocalDate;

@Entity
@Table(name = "test_ride_bookings")
public class TestRideBooking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull(message = "Motorcycle ID is required")
    @Column(name = "motorcycle_id", nullable = false)
    private Long motorcycleId;

    @Column(name = "motorcycle_name", nullable = false, length = 120)
    private String motorcycleName;

    @NotBlank(message = "Customer name is required")
    @Column(name = "customer_name", nullable = false, length = 100)
    private String customerName;

    @NotBlank(message = "Email is required")
    @Email(message = "Valid email is required")
    @Column(name = "customer_email", nullable = false, length = 120)
    private String customerEmail;

    @NotBlank(message = "Phone number is required")
    @Column(name = "customer_phone", nullable = false, length = 30)
    private String customerPhone;

    @NotNull(message = "Preferred date is required")
    @Column(name = "preferred_date", nullable = false)
    private LocalDate preferredDate;

    @NotBlank(message = "Preferred time slot is required")
    @Column(name = "preferred_time", nullable = false, length = 30)
    private String preferredTime;

    @NotBlank(message = "Showroom location is required")
    @Column(name = "showroom_location", nullable = false, length = 120)
    private String showroomLocation;

    @Column(nullable = false, length = 30)
    private String status = "PENDING";

    @Column(length = 500)
    private String notes;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = Instant.now();
        if (this.status == null || this.status.isBlank()) {
            this.status = "PENDING";
        }
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getMotorcycleId() { return motorcycleId; }
    public void setMotorcycleId(Long motorcycleId) { this.motorcycleId = motorcycleId; }

    public String getMotorcycleName() { return motorcycleName; }
    public void setMotorcycleName(String motorcycleName) { this.motorcycleName = motorcycleName; }

    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }

    public String getCustomerEmail() { return customerEmail; }
    public void setCustomerEmail(String customerEmail) { this.customerEmail = customerEmail; }

    public String getCustomerPhone() { return customerPhone; }
    public void setCustomerPhone(String customerPhone) { this.customerPhone = customerPhone; }

    public LocalDate getPreferredDate() { return preferredDate; }
    public void setPreferredDate(LocalDate preferredDate) { this.preferredDate = preferredDate; }

    public String getPreferredTime() { return preferredTime; }
    public void setPreferredTime(String preferredTime) { this.preferredTime = preferredTime; }

    public String getShowroomLocation() { return showroomLocation; }
    public void setShowroomLocation(String showroomLocation) { this.showroomLocation = showroomLocation; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}
