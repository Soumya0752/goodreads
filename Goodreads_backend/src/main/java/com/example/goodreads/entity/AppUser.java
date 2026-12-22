package com.example.goodreads.entity;

import jakarta.persistence.*;

// Named AppUser / app_user because USER is a reserved word in H2
@Entity
@Table(name = "app_user")
public class AppUser {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String username;

    private String password;   // holds only the BCrypt hash

    @Enumerated(EnumType.STRING)   // stored as text: ADMIN / USER
    private Role role;

    public AppUser() {}

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }
}
