package edu.cit.sarraga.jccr.controller;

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

import edu.cit.sarraga.jccr.dto.DriverLicenseRequest;
import edu.cit.sarraga.jccr.dto.DriverLicenseResponse;
import edu.cit.sarraga.jccr.service.DriverLicenseService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/driver-licenses")
public class DriverLicenseController {

    private final DriverLicenseService driverLicenseService;

    public DriverLicenseController(DriverLicenseService driverLicenseService) {
        this.driverLicenseService = driverLicenseService;
    }

    /**
     * POST /api/driver-licenses - Upload driver license
     * Required parameter: userId (the ID of the authenticated user)
     */
    @PostMapping
    public ResponseEntity<DriverLicenseResponse> uploadLicense(
            @Valid @RequestBody DriverLicenseRequest request,
            @RequestParam(value = "userId") Long userId) {
        try {
            DriverLicenseResponse license = driverLicenseService.uploadLicense(request, userId);
            return ResponseEntity.status(HttpStatus.CREATED).body(license);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * GET /api/driver-licenses/{id} - Get driver license by ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<DriverLicenseResponse> getDriverLicense(@PathVariable Long id) {
        try {
            DriverLicenseResponse license = driverLicenseService.getDriverLicense(id);
            return ResponseEntity.ok(license);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * GET /api/driver-licenses/user/{userId} - Get driver license by user ID
     */
    @GetMapping("/user/{userId}")
    public ResponseEntity<DriverLicenseResponse> getDriverLicenseByUser(@PathVariable Long userId) {
        try {
            DriverLicenseResponse license = driverLicenseService.getDriverLicenseByUser(userId);
            return ResponseEntity.ok(license);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * PUT /api/driver-licenses/{id} - Update driver license document
     * Required parameter: userId (the ID of the authenticated user)
     */
    @PutMapping("/{id}")
    public ResponseEntity<DriverLicenseResponse> updateLicense(
            @PathVariable Long id,
            @RequestParam(value = "documentUrl") String documentUrl,
            @RequestParam(value = "userId") Long userId) {
        try {
            DriverLicenseResponse license = driverLicenseService.updateLicense(id, documentUrl, userId);
            return ResponseEntity.ok(license);
        } catch (RuntimeException e) {
            if (e.getMessage().contains("Unauthorized")) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
            }
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * PUT /api/driver-licenses/{id}/verify - Verify driver license (admin only)
     */
    @PutMapping("/{id}/verify")
    public ResponseEntity<DriverLicenseResponse> verifyLicense(
            @PathVariable Long id,
            @RequestParam(value = "adminId") Long adminId) {
        try {
            DriverLicenseResponse license = driverLicenseService.verifyLicense(id);
            return ResponseEntity.ok(license);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}
