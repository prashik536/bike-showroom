package com.indianmotorcycle.showroom.repository;

import com.indianmotorcycle.showroom.model.ShowroomInquiry;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ShowroomInquiryRepository extends JpaRepository<ShowroomInquiry, Long> {
    List<ShowroomInquiry> findAllByOrderByCreatedAtDesc();
}
