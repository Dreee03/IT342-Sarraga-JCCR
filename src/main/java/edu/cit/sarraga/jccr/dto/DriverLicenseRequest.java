package edu.cit.sarraga.jccr.dto;

import jakarta.validation.constraints.NotBlank;

public class DriverLicenseRequest {
    @NotBlank(message = "License number is required")
    private String licenseNumber;

    @NotBlank(message = "Document URL is required")
    private String documentUrl;

    // Constructors
    public DriverLicenseRequest() {
    }

    public DriverLicenseRequest(String licenseNumber, String documentUrl) {
        this.licenseNumber = licenseNumber;
        this.documentUrl = documentUrl;
    }

    // Getters and Setters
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
}
