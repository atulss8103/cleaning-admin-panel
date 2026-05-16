package com.example.cleaningApp.repository;

import com.example.cleaningApp.entity.CleaningService;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CleaningServiceRepository extends JpaRepository<CleaningService, Long> {
}
