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

import edu.cit.sarraga.jccr.dto.PaymentRequest;
import edu.cit.sarraga.jccr.dto.PaymentResponse;
import edu.cit.sarraga.jccr.service.PaymentService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    /**
     * POST /api/payments - Create a new payment record
     * Required parameter: userId (the ID of the authenticated customer)
     */
    @PostMapping
    public ResponseEntity<PaymentResponse> createPayment(
            @Valid @RequestBody PaymentRequest request,
            @RequestParam(value = "userId") Long userId) {
        try {
            PaymentResponse payment = paymentService.createPayment(request, userId);
            return ResponseEntity.status(HttpStatus.CREATED).body(payment);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * GET /api/payments/{id} - Get payment by ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<PaymentResponse> getPayment(@PathVariable Long id) {
        try {
            PaymentResponse payment = paymentService.getPayment(id);
            return ResponseEntity.ok(payment);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * GET /api/payments/booking/{bookingId} - Get payment by booking ID
     */
    @GetMapping("/booking/{bookingId}")
    public ResponseEntity<PaymentResponse> getPaymentByBooking(@PathVariable Long bookingId) {
        try {
            PaymentResponse payment = paymentService.getPaymentByBooking(bookingId);
            return ResponseEntity.ok(payment);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * PUT /api/payments/{id}/upload-proof - Upload payment proof
     * Required parameter: userId (the ID of the authenticated customer)
     */
    @PutMapping("/{id}/upload-proof")
    public ResponseEntity<PaymentResponse> uploadPaymentProof(
            @PathVariable Long id,
            @RequestParam(value = "proofUrl") String proofUrl,
            @RequestParam(value = "userId") Long userId) {
        try {
            PaymentResponse payment = paymentService.uploadPaymentProof(id, proofUrl, userId);
            return ResponseEntity.ok(payment);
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
     * PUT /api/payments/{id}/validate - Validate payment (car owner or admin only)
     * Required parameter: userId (the ID of the authenticated car owner/admin)
     */
    @PutMapping("/{id}/validate")
    public ResponseEntity<PaymentResponse> validatePayment(
            @PathVariable Long id,
            @RequestParam(value = "userId") Long userId) {
        try {
            PaymentResponse payment = paymentService.validatePayment(id, userId);
            return ResponseEntity.ok(payment);
        } catch (RuntimeException e) {
            if (e.getMessage().contains("Unauthorized")) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
            }
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}
