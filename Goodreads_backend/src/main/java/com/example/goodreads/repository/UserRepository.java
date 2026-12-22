package com.example.goodreads.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.goodreads.entity.AppUser;

@Repository
public interface UserRepository extends JpaRepository<AppUser, Integer> {

    // Spring Data writes the query from the method name
    Optional<AppUser> findByUsername(String username);

}
