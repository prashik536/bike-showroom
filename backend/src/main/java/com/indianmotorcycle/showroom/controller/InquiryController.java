package com.indianmotorcycle.showroom.controller;

import com.indianmotorcycle.showroom.model.ShowroomInquiry;
import com.indianmotorcycle.showroom.repository.ShowroomInquiryRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inquiries")
public class InquiryController {

    private final ShowroomInquiryRepository inquiryRepository;

    public InquiryController(ShowroomInquiryRepository inquiryRepository) {
        this.inquiryRepository = inquiryRepository;
    }

    @GetMapping
    public List<ShowroomInquiry> getAllInquiries() {
        return inquiryRepository.findAllByOrderByCreatedAtDesc();
    }

    @PostMapping
    public ResponseEntity<ShowroomInquiry> createInquiry(@Valid @RequestBody ShowroomInquiry inquiry) {
        inquiry.setId(null);
        ShowroomInquiry saved = inquiryRepository.save(inquiry);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }
}
