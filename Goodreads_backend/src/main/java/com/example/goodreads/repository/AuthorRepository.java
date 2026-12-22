package com.example.goodreads.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.goodreads.entity.Author;

@Repository
public interface AuthorRepository extends JpaRepository<Author, Integer> {

}
