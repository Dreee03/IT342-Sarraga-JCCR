package edu.cit.sarraga.jccr.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import edu.cit.sarraga.jccr.dto.CarReportRequest;
import edu.cit.sarraga.jccr.dto.CarReportResponse;
import edu.cit.sarraga.jccr.entity.CarReport;
import edu.cit.sarraga.jccr.entity.Listing;
import edu.cit.sarraga.jccr.entity.ReportStatus;
import edu.cit.sarraga.jccr.entity.User;
import edu.cit.sarraga.jccr.entity.UserRole;
import edu.cit.sarraga.jccr.repository.CarReportRepository;
import edu.cit.sarraga.jccr.repository.ListingRepository;
import edu.cit.sarraga.jccr.repository.UserRepository;

@Service
public class CarReportService {

    private final CarReportRepository carReportRepository;
    private final ListingRepository listingRepository;
    private final UserRepository userRepository;

    public CarReportService(CarReportRepository carReportRepository,
                          ListingRepository listingRepository,
                          UserRepository userRepository) {
        this.carReportRepository = carReportRepository;
        this.listingRepository = listingRepository;
        this.userRepository = userRepository;
    }

    // Create a car report
    public CarReportResponse createReport(CarReportRequest request, Long reporterId) {
        User reporter = userRepository.findById(reporterId)
                .orElseThrow(() -> new RuntimeException("Reporter not found"));

        Listing listing = listingRepository.findById(request.getListingId())
                .orElseThrow(() -> new RuntimeException("Listing not found"));

        // Prevent owner from reporting own listing
        if (listing.getOwner().getId().equals(reporterId)) {
            throw new RuntimeException("You cannot report your own listing");
        }

        CarReport report = new CarReport(
                listing,
                reporter,
                request.getReason(),
                request.getDescription()
        );

        CarReport savedReport = carReportRepository.save(report);
        return new CarReportResponse(savedReport);
    }

    // Get report by ID
    public CarReportResponse getReport(Long reportId) {
        CarReport report = carReportRepository.findById(reportId)
                .orElseThrow(() -> new RuntimeException("Report not found"));
        return new CarReportResponse(report);
    }

    // Get all reports for a listing
    public List<CarReportResponse> getReportsByListing(Long listingId) {
        return carReportRepository.findByListingId(listingId).stream()
                .map(CarReportResponse::new)
                .collect(Collectors.toList());
    }

    // Get all pending reports (admin only)
    public List<CarReportResponse> getPendingReports(Long adminId) {
        User admin = userRepository.findById(adminId)
                .orElseThrow(() -> new RuntimeException("Admin not found"));

        if (admin.getRole() != UserRole.ADMIN) {
            throw new RuntimeException("Only admins can view pending reports");
        }

        return carReportRepository.findByStatus(ReportStatus.PENDING).stream()
                .map(CarReportResponse::new)
                .collect(Collectors.toList());
    }

    // Get all reports for a user's listings
    public List<CarReportResponse> getReportsForOwner(Long ownerId) {
        User owner = userRepository.findById(ownerId)
                .orElseThrow(() -> new RuntimeException("Owner not found"));

        if (owner.getRole() != UserRole.CAR_OWNER && owner.getRole() != UserRole.ADMIN) {
            throw new RuntimeException("Only car owners and admins can view reports");
        }

        // For now, get all reports (in production, filter by owner's listings)
        return carReportRepository.findAll().stream()
                .map(CarReportResponse::new)
                .collect(Collectors.toList());
    }

    // Resolve report (admin only)
    public CarReportResponse resolveReport(Long reportId, String adminNotes, Long adminId) {
        User admin = userRepository.findById(adminId)
                .orElseThrow(() -> new RuntimeException("Admin not found"));

        if (admin.getRole() != UserRole.ADMIN) {
            throw new RuntimeException("Only admins can resolve reports");
        }

        CarReport report = carReportRepository.findById(reportId)
                .orElseThrow(() -> new RuntimeException("Report not found"));

        report.setStatus(ReportStatus.RESOLVED);
        report.setAdminNotes(adminNotes);

        CarReport resolvedReport = carReportRepository.save(report);
        return new CarReportResponse(resolvedReport);
    }

    // Dismiss report (admin only)
    public CarReportResponse dismissReport(Long reportId, String adminNotes, Long adminId) {
        User admin = userRepository.findById(adminId)
                .orElseThrow(() -> new RuntimeException("Admin not found"));

        if (admin.getRole() != UserRole.ADMIN) {
            throw new RuntimeException("Only admins can dismiss reports");
        }

        CarReport report = carReportRepository.findById(reportId)
                .orElseThrow(() -> new RuntimeException("Report not found"));

        report.setStatus(ReportStatus.DISMISSED);
        report.setAdminNotes(adminNotes);

        CarReport dismissedReport = carReportRepository.save(report);
        return new CarReportResponse(dismissedReport);
    }

    // Mark report as reviewed (admin only)
    public CarReportResponse markAsReviewed(Long reportId, Long adminId) {
        User admin = userRepository.findById(adminId)
                .orElseThrow(() -> new RuntimeException("Admin not found"));

        if (admin.getRole() != UserRole.ADMIN) {
            throw new RuntimeException("Only admins can review reports");
        }

        CarReport report = carReportRepository.findById(reportId)
                .orElseThrow(() -> new RuntimeException("Report not found"));

        report.setStatus(ReportStatus.REVIEWED);

        CarReport reviewedReport = carReportRepository.save(report);
        return new CarReportResponse(reviewedReport);
    }
}
