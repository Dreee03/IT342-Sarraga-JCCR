package edu.cit.sarraga.jccr.rental.domain;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;

@Entity
@Table(name = "bookings")
public class Booking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Car car;

    @Column(nullable = false)
    private String renterEmail;

    private LocalDate startDate;
    private LocalDate endDate;

    @Column(nullable = false)
    private BigDecimal totalPrice; // in PHP

    private LocalDateTime createdAt;

    public Booking() {}

    public Booking(Car car, String renterEmail, LocalDate startDate, LocalDate endDate, BigDecimal totalPrice) {
        this.car = car;
        this.renterEmail = renterEmail;
        this.startDate = startDate;
        this.endDate = endDate;
        this.totalPrice = totalPrice;
        this.createdAt = LocalDateTime.now();
    }

    @PrePersist
    public void prePersist() {
        if (createdAt == null) createdAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public Car getCar() { return car; }
    public String getRenterEmail() { return renterEmail; }
    public LocalDate getStartDate() { return startDate; }
    public LocalDate getEndDate() { return endDate; }
    public BigDecimal getTotalPrice() { return totalPrice; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
