package edu.cit.sarraga.jccr.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class ListingRequest {
    @NotBlank(message = "Brand is required")
    private String brand;

    @NotBlank(message = "Model is required")
    private String model;

    @NotBlank(message = "Type is required")
    private String type;

    @NotBlank(message = "Transmission is required")
    private String transmission;

    @NotBlank(message = "Fuel is required")
    private String fuel;

    @NotNull(message = "Seats is required")
    private Integer seats;

    @NotNull(message = "Price per day is required")
    @Min(value = 0, message = "Price must be greater than 0")
    private Double pricePerDay;

    @NotBlank(message = "Location is required")
    private String location;

    private String image;

    private Boolean available = true;

    private Double rating = 5.0;

    // Constructors
    public ListingRequest() {
    }

    public ListingRequest(String brand, String model, String type, String transmission, 
                         String fuel, Integer seats, Double pricePerDay, String location, String image) {
        this.brand = brand;
        this.model = model;
        this.type = type;
        this.transmission = transmission;
        this.fuel = fuel;
        this.seats = seats;
        this.pricePerDay = pricePerDay;
        this.location = location;
        this.image = image;
    }

    // Getters and Setters
    public String getBrand() {
        return brand;
    }

    public void setBrand(String brand) {
        this.brand = brand;
    }

    public String getModel() {
        return model;
    }

    public void setModel(String model) {
        this.model = model;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getTransmission() {
        return transmission;
    }

    public void setTransmission(String transmission) {
        this.transmission = transmission;
    }

    public String getFuel() {
        return fuel;
    }

    public void setFuel(String fuel) {
        this.fuel = fuel;
    }

    public Integer getSeats() {
        return seats;
    }

    public void setSeats(Integer seats) {
        this.seats = seats;
    }

    public Double getPricePerDay() {
        return pricePerDay;
    }

    public void setPricePerDay(Double pricePerDay) {
        this.pricePerDay = pricePerDay;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public Boolean getAvailable() {
        return available;
    }

    public void setAvailable(Boolean available) {
        this.available = available;
    }

    public Double getRating() {
        return rating;
    }

    public void setRating(Double rating) {
        this.rating = rating;
    }
}
