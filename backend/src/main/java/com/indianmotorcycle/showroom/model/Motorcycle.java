package com.indianmotorcycle.showroom.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.Instant;

@Entity
@Table(name = "motorcycles")
public class Motorcycle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Model name is required")
    @Column(nullable = false, length = 120)
    private String name;

    @NotBlank(message = "Category is required")
    @Column(nullable = false, length = 60)
    private String category;

    @NotNull(message = "Engine displacement is required")
    @Min(100)
    @Column(name = "engine_cc", nullable = false)
    private Integer engineCc;

    @NotNull
    @Min(1)
    @Column(nullable = false)
    private Integer horsepower;

    @NotNull
    @Min(1)
    @Column(name = "torque_nm", nullable = false)
    private Integer torqueNm;

    @NotNull(message = "Price is required")
    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal price;

    @NotBlank(message = "Color is required")
    @Column(nullable = false, length = 80)
    private String color;

    @NotNull
    @Min(0)
    @Column(name = "stock_quantity", nullable = false)
    private Integer stockQuantity = 1;

    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @Column(length = 1000)
    private String description;

    @Column(nullable = false)
    private Boolean featured = false;

    @Column(name = "model_year", nullable = false)
    private Integer modelYear = 2026;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = Instant.now();
    }

    public Motorcycle() {
    }

    public Motorcycle(String name, String category, Integer engineCc, Integer horsepower,
                      Integer torqueNm, BigDecimal price, String color, Integer stockQuantity,
                      String imageUrl, String description, Boolean featured, Integer modelYear) {
        this.name = name;
        this.category = category;
        this.engineCc = engineCc;
        this.horsepower = horsepower;
        this.torqueNm = torqueNm;
        this.price = price;
        this.color = color;
        this.stockQuantity = stockQuantity;
        this.imageUrl = imageUrl;
        this.description = description;
        this.featured = featured;
        this.modelYear = modelYear;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public Integer getEngineCc() { return engineCc; }
    public void setEngineCc(Integer engineCc) { this.engineCc = engineCc; }

    public Integer getHorsepower() { return horsepower; }
    public void setHorsepower(Integer horsepower) { this.horsepower = horsepower; }

    public Integer getTorqueNm() { return torqueNm; }
    public void setTorqueNm(Integer torqueNm) { this.torqueNm = torqueNm; }

    public BigDecimal getPrice() { return price; }
    public void setPrice(BigDecimal price) { this.price = price; }

    public String getColor() { return color; }
    public void setColor(String color) { this.color = color; }

    public Integer getStockQuantity() { return stockQuantity; }
    public void setStockQuantity(Integer stockQuantity) { this.stockQuantity = stockQuantity; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Boolean getFeatured() { return featured; }
    public void setFeatured(Boolean featured) { this.featured = featured; }

    public Integer getModelYear() { return modelYear; }
    public void setModelYear(Integer modelYear) { this.modelYear = modelYear; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}
