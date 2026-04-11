package edu.cit.sarraga.jccr.dto;

import java.time.LocalDateTime;

import edu.cit.sarraga.jccr.entity.CarReport;

public class CarReportResponse {
    private Long id;
    private Long listingId;
    private String listingTitle;
    private Long reporterId;
    private String reporterName;
    private String reason;
    private String description;
    private String status;
    private String adminNotes;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // Constructor from CarReport entity
    public CarReportResponse(CarReport report) {
        this.id = report.getId();
        this.listingId = report.getListing().getId();
        this.listingTitle = report.getListing().getBrand() + " " + report.getListing().getModel();
        this.reporterId = report.getReporter().getId();
        this.reporterName = report.getReporter().getName();
        this.reason = report.getReason();
        this.description = report.getDescription();
        this.status = report.getStatus().name();
        this.adminNotes = report.getAdminNotes();
        this.createdAt = report.getCreatedAt();
        this.updatedAt = report.getUpdatedAt();
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getListingId() {
        return listingId;
    }

    public void setListingId(Long listingId) {
        this.listingId = listingId;
    }

    public String getListingTitle() {
        return listingTitle;
    }

    public void setListingTitle(String listingTitle) {
        this.listingTitle = listingTitle;
    }

    public Long getReporterId() {
        return reporterId;
    }

    public void setReporterId(Long reporterId) {
        this.reporterId = reporterId;
    }

    public String getReporterName() {
        return reporterName;
    }

    public void setReporterName(String reporterName) {
        this.reporterName = reporterName;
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

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getAdminNotes() {
        return adminNotes;
    }

    public void setAdminNotes(String adminNotes) {
        this.adminNotes = adminNotes;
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
