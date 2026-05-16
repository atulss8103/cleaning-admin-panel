package com.example.cleaningApp.repository;

import com.example.cleaningApp.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {

}
