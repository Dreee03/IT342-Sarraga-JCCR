package edu.cit.sarraga.jccr.admin.dto;

import java.time.LocalDateTime;

public class AdminDashboardUserItem {
    private String name;
    private String email;
    private String role;
    private LocalDateTime createdAt;

    public AdminDashboardUserItem(String name, String email, String role, LocalDateTime createdAt) {
        this.name = name;
        this.email = email;
        this.role = role;
        this.createdAt = createdAt;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public String getRole() {
        return role;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}