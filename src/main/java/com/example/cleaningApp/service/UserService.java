package com.example.cleaningApp.service;

import com.example.cleaningApp.entity.User;
import com.example.cleaningApp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public User addUser(User user){
        return userRepository.save(user);
    }

    public List<User> getAllUsers(){
        return userRepository.findAll();
    }

    public User updateUser(Long id, User updatedUser){

        User existingUser = userRepository.findById(id).orElse(null);

        if(existingUser != null){
            existingUser.setName(updatedUser.getName());
            existingUser.setEmail(updatedUser.getEmail());
            existingUser.setPhone(updatedUser.getPhone());
            existingUser.setRole(updatedUser.getRole());

            return userRepository.save(existingUser);
        }
        return null;
    }

    public String deleteuserById(Long id){
        userRepository.deleteById(id);
        return "User deleted successfully";
    }
}
