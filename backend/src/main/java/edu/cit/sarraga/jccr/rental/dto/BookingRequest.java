package edu.cit.sarraga.jccr.rental.dto;

import java.time.LocalDate;

public class BookingRequest {
    private Long carId;
    private String renterEmail;
    private LocalDate startDate;
    private LocalDate endDate;

    public BookingRequest() {}

    public Long getCarId() { return carId; }
    public String getRenterEmail() { return renterEmail; }
    public LocalDate getStartDate() { return startDate; }
    public LocalDate getEndDate() { return endDate; }

    public void setCarId(Long carId) { this.carId = carId; }
    public void setRenterEmail(String renterEmail) { this.renterEmail = renterEmail; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }
    public void setEndDate(LocalDate endDate) { this.endDate = endDate; }
}
