package edu.cit.sarraga.jccr.rental.dto;

import java.math.BigDecimal;

public class CarDto {
    private Long id;
    private String ownerEmail;
    private String makeModel;
    private String description;
    private String imageDataUrl;
    private BigDecimal pricePerDay;
    private Double latitude;
    private Double longitude;
    private String vehicleType;
    private Integer seaters;
    private String transmission;

    public CarDto() {}

    public Long getId() { return id; }
    public String getOwnerEmail() { return ownerEmail; }
    public String getMakeModel() { return makeModel; }
    public String getDescription() { return description; }
    public String getImageDataUrl() { return imageDataUrl; }
    public BigDecimal getPricePerDay() { return pricePerDay; }
    public Double getLatitude() { return latitude; }
    public Double getLongitude() { return longitude; }
    public String getVehicleType() { return vehicleType; }
    public Integer getSeaters() { return seaters; }
    public String getTransmission() { return transmission; }

    public void setId(Long id) { this.id = id; }
    public void setOwnerEmail(String ownerEmail) { this.ownerEmail = ownerEmail; }
    public void setMakeModel(String makeModel) { this.makeModel = makeModel; }
    public void setDescription(String description) { this.description = description; }
    public void setImageDataUrl(String imageDataUrl) { this.imageDataUrl = imageDataUrl; }
    public void setPricePerDay(BigDecimal pricePerDay) { this.pricePerDay = pricePerDay; }
    public void setLatitude(Double latitude) { this.latitude = latitude; }
    public void setLongitude(Double longitude) { this.longitude = longitude; }
    public void setVehicleType(String vehicleType) { this.vehicleType = vehicleType; }
    public void setSeaters(Integer seaters) { this.seaters = seaters; }
    public void setTransmission(String transmission) { this.transmission = transmission; }
}
