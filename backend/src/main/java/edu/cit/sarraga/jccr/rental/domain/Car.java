package edu.cit.sarraga.jccr.rental.domain;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;

@Entity
@Table(name = "cars")
public class Car {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String ownerEmail;

    @Column(nullable = false)
    private String makeModel;

    private String description;

    @Lob
    private String imageDataUrl;

    @Column(nullable = false)
    private BigDecimal pricePerDay; // stored in PHP (peso)

    private Double latitude;
    private Double longitude;
    @Column
    private String vehicleType;

    @Column
    private Integer seaters;

    @Column
    private String transmission;

    public Car() {
    }

    public Car(String ownerEmail, String makeModel, String description, String imageDataUrl, BigDecimal pricePerDay, Double latitude, Double longitude) {
        this.ownerEmail = ownerEmail;
        this.makeModel = makeModel;
        this.description = description;
        this.imageDataUrl = imageDataUrl;
        this.pricePerDay = pricePerDay;
        this.latitude = latitude;
        this.longitude = longitude;
    }

    public String getVehicleType() { return vehicleType; }
    public Integer getSeaters() { return seaters; }
    public String getTransmission() { return transmission; }

    public void setVehicleType(String vehicleType) { this.vehicleType = vehicleType; }
    public void setSeaters(Integer seaters) { this.seaters = seaters; }
    public void setTransmission(String transmission) { this.transmission = transmission; }

    public Long getId() { return id; }
    public String getOwnerEmail() { return ownerEmail; }
    public String getMakeModel() { return makeModel; }
    public String getDescription() { return description; }
    public String getImageDataUrl() { return imageDataUrl; }
    public BigDecimal getPricePerDay() { return pricePerDay; }
    public Double getLatitude() { return latitude; }
    public Double getLongitude() { return longitude; }

    public void setOwnerEmail(String ownerEmail) { this.ownerEmail = ownerEmail; }
    public void setMakeModel(String makeModel) { this.makeModel = makeModel; }
    public void setDescription(String description) { this.description = description; }
    public void setImageDataUrl(String imageDataUrl) { this.imageDataUrl = imageDataUrl; }
    public void setPricePerDay(BigDecimal pricePerDay) { this.pricePerDay = pricePerDay; }
    public void setLatitude(Double latitude) { this.latitude = latitude; }
    public void setLongitude(Double longitude) { this.longitude = longitude; }
}
