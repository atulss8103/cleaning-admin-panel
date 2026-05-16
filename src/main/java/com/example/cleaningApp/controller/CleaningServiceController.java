package com.example.cleaningApp.controller;

import com.example.cleaningApp.entity.CleaningService;
import com.example.cleaningApp.service.CleaningServiceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/services")
@CrossOrigin("*")
public class CleaningServiceController {

    @Autowired
    private CleaningServiceService service;

    // ADD SERVICE
    @PostMapping
    public CleaningService addService(
            @RequestBody CleaningService cleaningService) {

        return service.addService(cleaningService);
    }

    // GET ALL SERVICES
    @GetMapping
    public List<CleaningService> getAllServices() {

        return service.getAllServices();
    }

    // UPDATE SERVICE
    @PutMapping("/{id}")
    public CleaningService updateService(
            @PathVariable Long id,
            @RequestBody CleaningService cleaningService) {

        return service.updateService(id, cleaningService);
    }

    // DELETE SERVICE
    @DeleteMapping("/{id}")
    public String deleteService(@PathVariable Long id) {

        return service.deleteService(id);
    }
}