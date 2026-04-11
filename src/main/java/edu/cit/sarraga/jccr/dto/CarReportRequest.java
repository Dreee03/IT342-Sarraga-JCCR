package edu.cit.sarraga.jccr.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class CarReportRequest {
    @NotNull(message = "Listing ID is required")
    private Long listingId;

    @NotBlank(message = "Reason is required")
    private String reason;

    private String description;

    // Constructors
    public CarReportRequest() {
    }

    public CarReportRequest(Long listingId, String reason, String description) {
        this.listingId = listingId;
        this.reason = reason;
        this.description = description;
    }

    // Getters and Setters
    public Long getListingId() {
        return listingId;
    }

    public void setListingId(Long listingId) {
        this.listingId = listingId;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
