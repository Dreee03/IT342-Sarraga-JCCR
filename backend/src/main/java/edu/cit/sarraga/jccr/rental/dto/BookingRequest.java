package edu.cit.sarraga.jccr.rental.dto;

import java.time.LocalDate;
import java.time.LocalTime;

public class BookingRequest {
    private Long carId;
    private String renterEmail;
    private LocalDate startDate;
    private LocalDate endDate;
    private LocalTime startTime;
    private LocalTime endTime;
    private String ownerEmail;
    private String bookingMode;
    private String mobileNumber;
    private String identityType;
    private String identityFileName;
    private String paymentMethod;
    private String paymentPlan;

    public BookingRequest() {}

    public Long getCarId() { return carId; }
    public String getRenterEmail() { return renterEmail; }
    public LocalDate getStartDate() { return startDate; }
    public LocalDate getEndDate() { return endDate; }
    public LocalTime getStartTime() { return startTime; }
    public LocalTime getEndTime() { return endTime; }
    public String getOwnerEmail() { return ownerEmail; }
    public String getBookingMode() { return bookingMode; }
    public String getMobileNumber() { return mobileNumber; }
    public String getIdentityType() { return identityType; }
    public String getIdentityFileName() { return identityFileName; }
    public String getPaymentMethod() { return paymentMethod; }
    public String getPaymentPlan() { return paymentPlan; }

    public void setCarId(Long carId) { this.carId = carId; }
    public void setRenterEmail(String renterEmail) { this.renterEmail = renterEmail; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }
    public void setEndDate(LocalDate endDate) { this.endDate = endDate; }
    public void setStartTime(LocalTime startTime) { this.startTime = startTime; }
    public void setEndTime(LocalTime endTime) { this.endTime = endTime; }
    public void setOwnerEmail(String ownerEmail) { this.ownerEmail = ownerEmail; }
    public void setBookingMode(String bookingMode) { this.bookingMode = bookingMode; }
    public void setMobileNumber(String mobileNumber) { this.mobileNumber = mobileNumber; }
    public void setIdentityType(String identityType) { this.identityType = identityType; }
    public void setIdentityFileName(String identityFileName) { this.identityFileName = identityFileName; }
    public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }
    public void setPaymentPlan(String paymentPlan) { this.paymentPlan = paymentPlan; }
}
