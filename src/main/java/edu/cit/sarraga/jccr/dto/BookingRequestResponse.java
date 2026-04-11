package edu.cit.sarraga.jccr.dto;

import java.time.LocalDateTime;

import edu.cit.sarraga.jccr.entity.BookingRequest;

public class BookingRequestResponse {
    private Long id;
    private ListingResponse listing;
    private Long customerId;
    private String customerName;
    private LocalDateTime startDate;
    private LocalDateTime endDate;
    private Double totalAmount;
    private Double depositAmount;
    private String bookingStatus;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // Constructor from BookingRequest entity
    public BookingRequestResponse(BookingRequest bookingRequest) {
        this.id = bookingRequest.getId();
        this.listing = new ListingResponse(bookingRequest.getListing());
        this.customerId = bookingRequest.getCustomer().getId();
        this.customerName = bookingRequest.getCustomer().getName();
        this.startDate = bookingRequest.getStartDate();
        this.endDate = bookingRequest.getEndDate();
        this.totalAmount = bookingRequest.getTotalAmount();
        this.depositAmount = bookingRequest.getDepositAmount();
        this.bookingStatus = bookingRequest.getBookingStatus().name();
        this.createdAt = bookingRequest.getCreatedAt();
        this.updatedAt = bookingRequest.getUpdatedAt();
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public ListingResponse getListing() {
        return listing;
    }

    public void setListing(ListingResponse listing) {
        this.listing = listing;
    }

    public Long getCustomerId() {
        return customerId;
    }

    public void setCustomerId(Long customerId) {
        this.customerId = customerId;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public LocalDateTime getStartDate() {
        return startDate;
    }

    public void setStartDate(LocalDateTime startDate) {
        this.startDate = startDate;
    }

    public LocalDateTime getEndDate() {
        return endDate;
    }

    public void setEndDate(LocalDateTime endDate) {
        this.endDate = endDate;
    }

    public Double getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(Double totalAmount) {
        this.totalAmount = totalAmount;
    }

    public Double getDepositAmount() {
        return depositAmount;
    }

    public void setDepositAmount(Double depositAmount) {
        this.depositAmount = depositAmount;
    }

    public String getBookingStatus() {
        return bookingStatus;
    }

    public void setBookingStatus(String bookingStatus) {
        this.bookingStatus = bookingStatus;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
