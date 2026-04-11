package edu.cit.sarraga.jccr.service;

import org.springframework.stereotype.Service;

import edu.cit.sarraga.jccr.dto.DriverLicenseRequest;
import edu.cit.sarraga.jccr.dto.DriverLicenseResponse;
import edu.cit.sarraga.jccr.entity.DriverLicense;
import edu.cit.sarraga.jccr.entity.User;
import edu.cit.sarraga.jccr.repository.DriverLicenseRepository;
import edu.cit.sarraga.jccr.repository.UserRepository;

@Service
public class DriverLicenseService {

    private final DriverLicenseRepository driverLicenseRepository;
    private final UserRepository userRepository;

    public DriverLicenseService(DriverLicenseRepository driverLicenseRepository,
                               UserRepository userRepository) {
        this.driverLicenseRepository = driverLicenseRepository;
        this.userRepository = userRepository;
    }

    // Upload driver license
    public DriverLicenseResponse uploadLicense(DriverLicenseRequest request, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Check if license already exists for this user
        if (driverLicenseRepository.findByUser(user).isPresent()) {
            throw new RuntimeException("Driver license already exists for this user");
        }

        // Check for duplicate license number
        if (driverLicenseRepository.findByLicenseNumber(request.getLicenseNumber()).isPresent()) {
            throw new RuntimeException("This license number is already registered");
        }

        DriverLicense license = new DriverLicense(
                user,
                request.getLicenseNumber(),
                request.getDocumentUrl()
        );

        DriverLicense savedLicense = driverLicenseRepository.save(license);
        return new DriverLicenseResponse(savedLicense);
    }

    // Get driver license by user ID
    public DriverLicenseResponse getDriverLicenseByUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        DriverLicense license = driverLicenseRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Driver license not found for this user"));

        return new DriverLicenseResponse(license);
    }

    // Get driver license by ID
    public DriverLicenseResponse getDriverLicense(Long licenseId) {
        DriverLicense license = driverLicenseRepository.findById(licenseId)
                .orElseThrow(() -> new RuntimeException("Driver license not found"));
        return new DriverLicenseResponse(license);
    }

    // Verify driver license (admin only)
    public DriverLicenseResponse verifyLicense(Long licenseId) {
        DriverLicense license = driverLicenseRepository.findById(licenseId)
                .orElseThrow(() -> new RuntimeException("Driver license not found"));

        license.setVerified(true);
        DriverLicense verifiedLicense = driverLicenseRepository.save(license);
        return new DriverLicenseResponse(verifiedLicense);
    }

    // Update driver license document
    public DriverLicenseResponse updateLicense(Long licenseId, String documentUrl, Long userId) {
        DriverLicense license = driverLicenseRepository.findById(licenseId)
                .orElseThrow(() -> new RuntimeException("Driver license not found"));

        if (!license.getUser().getId().equals(userId)) {
            throw new RuntimeException("Unauthorized: You can only update your own license");
        }

        license.setDocumentUrl(documentUrl);
        DriverLicense updatedLicense = driverLicenseRepository.save(license);
        return new DriverLicenseResponse(updatedLicense);
    }
}
