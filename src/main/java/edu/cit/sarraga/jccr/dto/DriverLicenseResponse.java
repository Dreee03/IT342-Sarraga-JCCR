package edu.cit.sarraga.jccr.dto;

import java.time.LocalDateTime;

import edu.cit.sarraga.jccr.entity.DriverLicense;

public class DriverLicenseResponse {
    private Long id;
    private Long userId;
    private String licenseNumber;
    private String documentUrl;
    private Boolean verified;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // Constructor from DriverLicense entity
    public DriverLicenseResponse(DriverLicense license) {
        this.id = license.getId();
        this.userId = license.getUser().getId();
        this.licenseNumber = license.getLicenseNumber();
        this.documentUrl = license.getDocumentUrl();
        this.verified = license.getVerified();
        this.createdAt = license.getCreatedAt();
        this.updatedAt = license.getUpdatedAt();
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getLicenseNumber() {
        return licenseNumber;
    }

    public void setLicenseNumber(String licenseNumber) {
        this.licenseNumber = licenseNumber;
    }

    public String getDocumentUrl() {
        return documentUrl;
    }

    public void setDocumentUrl(String documentUrl) {
        this.documentUrl = documentUrl;
    }

    public Boolean getVerified() {
        return verified;
    }

    public void setVerified(Boolean verified) {
        this.verified = verified;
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
