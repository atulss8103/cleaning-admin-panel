package com.example.cleaningApp.service;

import com.example.cleaningApp.entity.CleaningService;
import com.example.cleaningApp.repository.CleaningServiceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CleaningServiceService {

    @Autowired
    private CleaningServiceRepository repository;

    // ADD SERVICE
    public CleaningService addService(CleaningService service) {

        return repository.save(service);
    }

    // GET ALL SERVICES
    public List<CleaningService> getAllServices() {

        return repository.findAll();
    }

    // UPDATE SERVICE
    public CleaningService updateService(Long id,
                                         CleaningService updatedService) {

        CleaningService existingService =
                repository.findById(id).orElse(null);

        if (existingService != null) {

            existingService.setServiceName(
                    updatedService.getServiceName());

            existingService.setDescription(
                    updatedService.getDescription());

            existingService.setPrice(
                    updatedService.getPrice());

            return repository.save(existingService);
        }

        return null;
    }

    // DELETE SERVICE
    public String deleteService(Long id) {

        repository.deleteById(id);

        return "Service deleted successfully";
    }
}