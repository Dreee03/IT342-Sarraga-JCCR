package edu.cit.sarraga.jccr.rental.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public class BookingResponse {
    private Long bookingId;
    private Long carId;
    private String renterEmail;
    private LocalDate startDate;
    private LocalDate endDate;
    private BigDecimal totalPrice;

    public BookingResponse() {}

    public Long getBookingId() { return bookingId; }
    public Long getCarId() { return carId; }
    public String getRenterEmail() { return renterEmail; }
    public LocalDate getStartDate() { return startDate; }
    public LocalDate getEndDate() { return endDate; }
    public BigDecimal getTotalPrice() { return totalPrice; }

    public void setBookingId(Long bookingId) { this.bookingId = bookingId; }
    public void setCarId(Long carId) { this.carId = carId; }
    public void setRenterEmail(String renterEmail) { this.renterEmail = renterEmail; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }
    public void setEndDate(LocalDate endDate) { this.endDate = endDate; }
    public void setTotalPrice(BigDecimal totalPrice) { this.totalPrice = totalPrice; }
}
