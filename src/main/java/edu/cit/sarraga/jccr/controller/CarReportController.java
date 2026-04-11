package edu.cit.sarraga.jccr.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import edu.cit.sarraga.jccr.dto.CarReportRequest;
import edu.cit.sarraga.jccr.dto.CarReportResponse;
import edu.cit.sarraga.jccr.service.CarReportService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/reports")
public class CarReportController {

    private final CarReportService carReportService;

    public CarReportController(CarReportService carReportService) {
        this.carReportService = carReportService;
    }

    /**
     * POST /api/reports - Create a new car report
     * Required parameter: userId (the ID of the authenticated user reporting the car)
     */
    @PostMapping
    public ResponseEntity<CarReportResponse> createReport(
            @Valid @RequestBody CarReportRequest request,
            @RequestParam(value = "userId") Long userId) {
        try {
            CarReportResponse report = carReportService.createReport(request, userId);
            return ResponseEntity.status(HttpStatus.CREATED).body(report);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * GET /api/reports/{id} - Get report by ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<CarReportResponse> getReport(@PathVariable Long id) {
        try {
            CarReportResponse report = carReportService.getReport(id);
            return ResponseEntity.ok(report);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * GET /api/reports/listing/{listingId} - Get all reports for a listing
     */
    @GetMapping("/listing/{listingId}")
    public ResponseEntity<List<CarReportResponse>> getReportsByListing(@PathVariable Long listingId) {
        try {
            List<CarReportResponse> reports = carReportService.getReportsByListing(listingId);
            return ResponseEntity.ok(reports);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * GET /api/reports/pending - Get all pending reports (admin only)
     * Required parameter: userId (the ID of the authenticated admin)
     */
    @GetMapping("/pending")
    public ResponseEntity<List<CarReportResponse>> getPendingReports(
            @RequestParam(value = "userId") Long userId) {
        try {
            List<CarReportResponse> reports = carReportService.getPendingReports(userId);
            return ResponseEntity.ok(reports);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * GET /api/reports/owner/{ownerId} - Get all reports for an owner's listings
     */
    @GetMapping("/owner/{ownerId}")
    public ResponseEntity<List<CarReportResponse>> getReportsForOwner(@PathVariable Long ownerId) {
        try {
            List<CarReportResponse> reports = carReportService.getReportsForOwner(ownerId);
            return ResponseEntity.ok(reports);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * PUT /api/reports/{id}/resolve - Resolve a report (admin only)
     * Required parameter: userId (the ID of the authenticated admin)
     */
    @PutMapping("/{id}/resolve")
    public ResponseEntity<CarReportResponse> resolveReport(
            @PathVariable Long id,
            @RequestParam(value = "adminNotes", required = false, defaultValue = "") String adminNotes,
            @RequestParam(value = "userId") Long userId) {
        try {
            CarReportResponse report = carReportService.resolveReport(id, adminNotes, userId);
            return ResponseEntity.ok(report);
        } catch (RuntimeException e) {
            if (e.getMessage().contains("unauthorized") || e.getMessage().contains("Unauthorized")) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
            }
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * PUT /api/reports/{id}/dismiss - Dismiss a report (admin only)
     * Required parameter: userId (the ID of the authenticated admin)
     */
    @PutMapping("/{id}/dismiss")
    public ResponseEntity<CarReportResponse> dismissReport(
            @PathVariable Long id,
            @RequestParam(value = "adminNotes", required = false, defaultValue = "") String adminNotes,
            @RequestParam(value = "userId") Long userId) {
        try {
            CarReportResponse report = carReportService.dismissReport(id, adminNotes, userId);
            return ResponseEntity.ok(report);
        } catch (RuntimeException e) {
            if (e.getMessage().contains("unauthorized") || e.getMessage().contains("Unauthorized")) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
            }
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * PUT /api/reports/{id}/mark-reviewed - Mark report as reviewed (admin only)
     * Required parameter: userId (the ID of the authenticated admin)
     */
    @PutMapping("/{id}/mark-reviewed")
    public ResponseEntity<CarReportResponse> markAsReviewed(
            @PathVariable Long id,
            @RequestParam(value = "userId") Long userId) {
        try {
            CarReportResponse report = carReportService.markAsReviewed(id, userId);
            return ResponseEntity.ok(report);
        } catch (RuntimeException e) {
            if (e.getMessage().contains("unauthorized") || e.getMessage().contains("Unauthorized")) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
            }
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}
