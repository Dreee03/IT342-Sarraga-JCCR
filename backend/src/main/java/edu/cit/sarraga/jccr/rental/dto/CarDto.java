package edu.cit.sarraga.jccr.rental.dto;

import java.math.BigDecimal;

public class CarDto {
    private Long id;
    private String ownerEmail;
    private String makeModel;
    private String description;
    private BigDecimal pricePerDay;
    private Double latitude;
    private Double longitude;

    public CarDto() {}

    public Long getId() { return id; }
    public String getOwnerEmail() { return ownerEmail; }
    public String getMakeModel() { return makeModel; }
    public String getDescription() { return description; }
    public BigDecimal getPricePerDay() { return pricePerDay; }
    public Double getLatitude() { return latitude; }
    public Double getLongitude() { return longitude; }

    public void setId(Long id) { this.id = id; }
    public void setOwnerEmail(String ownerEmail) { this.ownerEmail = ownerEmail; }
    public void setMakeModel(String makeModel) { this.makeModel = makeModel; }
    public void setDescription(String description) { this.description = description; }
    public void setPricePerDay(BigDecimal pricePerDay) { this.pricePerDay = pricePerDay; }
    public void setLatitude(Double latitude) { this.latitude = latitude; }
    public void setLongitude(Double longitude) { this.longitude = longitude; }
}
