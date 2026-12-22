package com.example.goodreads.repository;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.example.goodreads.entity.Book;
import com.example.goodreads.entity.Publisher;

@Repository
public interface BookRepository extends JpaRepository<Book, Integer> {

    List<Book> findByPublisher(Publisher publisher);

    // LOWER() on both sides makes the search ignore upper/lower case:
    // "harry", "HARRY" and "Harry" all find "Harry Potter"
    @Query("SELECT b FROM Book b WHERE LOWER(b.name) LIKE LOWER(CONCAT('%', :searchQuery, '%'))")
    Page<Book> getBooksBySearchQuery(String searchQuery, Pageable pageable);

    // findAll(Pageable pageable) is inherited from JpaRepository

}
