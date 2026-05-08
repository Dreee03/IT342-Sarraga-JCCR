package edu.cit.sarraga.jccr.rental.domain;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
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

    @Column(nullable = false)
    private BigDecimal pricePerDay; // stored in PHP (peso)

    private Double latitude;
    private Double longitude;

    public Car() {
    }

    public Car(String ownerEmail, String makeModel, String description, BigDecimal pricePerDay, Double latitude, Double longitude) {
        this.ownerEmail = ownerEmail;
        this.makeModel = makeModel;
        this.description = description;
        this.pricePerDay = pricePerDay;
        this.latitude = latitude;
        this.longitude = longitude;
    }

    public Long getId() { return id; }
    public String getOwnerEmail() { return ownerEmail; }
    public String getMakeModel() { return makeModel; }
    public String getDescription() { return description; }
    public BigDecimal getPricePerDay() { return pricePerDay; }
    public Double getLatitude() { return latitude; }
    public Double getLongitude() { return longitude; }

    public void setOwnerEmail(String ownerEmail) { this.ownerEmail = ownerEmail; }
    public void setMakeModel(String makeModel) { this.makeModel = makeModel; }
    public void setDescription(String description) { this.description = description; }
    public void setPricePerDay(BigDecimal pricePerDay) { this.pricePerDay = pricePerDay; }
    public void setLatitude(Double latitude) { this.latitude = latitude; }
    public void setLongitude(Double longitude) { this.longitude = longitude; }
}
