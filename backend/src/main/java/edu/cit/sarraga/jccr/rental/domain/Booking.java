package edu.cit.sarraga.jccr.rental.domain;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;

@Entity
@Table(name = "bookings", indexes = {
    @Index(name = "idx_bookings_car_id", columnList = "car_id"),
    @Index(name = "idx_bookings_status", columnList = "status"),
    @Index(name = "idx_bookings_renter_email", columnList = "renter_email")
})
public class Booking {
    public enum Status {
        PENDING,
        APPROVED,
        REJECTED
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Car car;

    @Column(name = "renter_email", nullable = false)
    private String renterEmail;

    private LocalDate startDate;
    private LocalDate endDate;
    private LocalTime startTime;
    private LocalTime endTime;

    @Column(nullable = false)
    private BigDecimal totalPrice; // in PHP

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private Status status;

    private LocalDateTime createdAt;

    private String bookingMode;
    private String mobileNumber;
    private String identityType;
    private String identityFileName;
    private String paymentMethod;
    private String paymentPlan;

    public Booking() {}

    public Booking(Car car, String renterEmail, LocalDate startDate, LocalDate endDate, BigDecimal totalPrice) {
        this.car = car;
        this.renterEmail = renterEmail;
        this.startDate = startDate;
        this.endDate = endDate;
        this.startTime = LocalTime.of(9, 0);
        this.endTime = LocalTime.of(17, 0);
        this.totalPrice = totalPrice;
        this.status = Status.PENDING;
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
    public LocalTime getStartTime() { return startTime; }
    public LocalTime getEndTime() { return endTime; }
    public BigDecimal getTotalPrice() { return totalPrice; }
    public Status getStatus() { return status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public String getBookingMode() { return bookingMode; }
    public String getMobileNumber() { return mobileNumber; }
    public String getIdentityType() { return identityType; }
    public String getIdentityFileName() { return identityFileName; }
    public String getPaymentMethod() { return paymentMethod; }
    public String getPaymentPlan() { return paymentPlan; }

    public void setStatus(Status status) { this.status = status; }
    public void setStartTime(LocalTime startTime) { this.startTime = startTime; }
    public void setEndTime(LocalTime endTime) { this.endTime = endTime; }
    public void setBookingMode(String bookingMode) { this.bookingMode = bookingMode; }
    public void setMobileNumber(String mobileNumber) { this.mobileNumber = mobileNumber; }
    public void setIdentityType(String identityType) { this.identityType = identityType; }
    public void setIdentityFileName(String identityFileName) { this.identityFileName = identityFileName; }
    public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }
    public void setPaymentPlan(String paymentPlan) { this.paymentPlan = paymentPlan; }
}
