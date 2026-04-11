package edu.cit.sarraga.jccr.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import edu.cit.sarraga.jccr.dto.BookingRequestResponse;
import edu.cit.sarraga.jccr.service.BookingRequestService;

@RestController
@RequestMapping("/api/bookings")
public class BookingRequestController {

    private final BookingRequestService bookingRequestService;

    public BookingRequestController(BookingRequestService bookingRequestService) {
        this.bookingRequestService = bookingRequestService;
    }

    /**
     * POST /api/bookings - Create a new booking request
     * Only customers can create booking requests
     * Required parameters: listingId, userId (the ID of the authenticated customer)
     */
    @PostMapping
    public ResponseEntity<BookingRequestResponse> createBookingRequest(
            @RequestParam(value = "listingId") Long listingId,
            @RequestParam(value = "userId") Long userId) {
        try {
            BookingRequestResponse bookingRequest = bookingRequestService.createBookingRequest(listingId, userId);
            return ResponseEntity.status(HttpStatus.CREATED).body(bookingRequest);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * GET /api/bookings/{id} - Get a specific booking request
     */
    @GetMapping("/{id}")
    public ResponseEntity<BookingRequestResponse> getBookingRequest(@PathVariable Long id) {
        try {
            BookingRequestResponse bookingRequest = bookingRequestService.getBookingRequest(id);
            return ResponseEntity.ok(bookingRequest);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * GET /api/bookings/customer/{customerId} - Get all booking requests for a customer
     */
    @GetMapping("/customer/{customerId}")
    public ResponseEntity<List<BookingRequestResponse>> getBookingRequestsByCustomer(
            @PathVariable Long customerId) {
        try {
            List<BookingRequestResponse> bookingRequests = bookingRequestService
                    .getBookingRequestsByCustomer(customerId);
            return ResponseEntity.ok(bookingRequests);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * GET /api/bookings/owner/{ownerId} - Get all booking requests for a car owner
     * Car owners can see booking requests for their listings; Admins can see all
     */
    @GetMapping("/owner/{ownerId}")
    public ResponseEntity<List<BookingRequestResponse>> getBookingRequestsForOwner(
            @PathVariable Long ownerId) {
        try {
            List<BookingRequestResponse> bookingRequests = bookingRequestService
                    .getBookingRequestsForOwner(ownerId);
            return ResponseEntity.ok(bookingRequests);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * GET /api/bookings/owner/{ownerId}/pending - Get pending booking requests for a car owner
     */
    @GetMapping("/owner/{ownerId}/pending")
    public ResponseEntity<List<BookingRequestResponse>> getPendingBookingRequestsForOwner(
            @PathVariable Long ownerId) {
        try {
            List<BookingRequestResponse> bookingRequests = bookingRequestService
                    .getPendingBookingRequestsForOwner(ownerId);
            return ResponseEntity.ok(bookingRequests);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * PUT /api/bookings/{id}/approve - Approve a booking request
     * Only the car owner of the listing can approve
     * Required parameter: userId (the ID of the authenticated car owner)
     */
    @PutMapping("/{id}/approve")
    public ResponseEntity<BookingRequestResponse> approveBookingRequest(
            @PathVariable Long id,
            @RequestParam(value = "userId") Long userId) {
        try {
            BookingRequestResponse bookingRequest = bookingRequestService
                    .approveBookingRequest(id, userId);
            return ResponseEntity.ok(bookingRequest);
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
     * PUT /api/bookings/{id}/disapprove - Disapprove a booking request
     * Only the car owner of the listing can disapprove
     * Required parameter: userId (the ID of the authenticated car owner)
     */
    @PutMapping("/{id}/disapprove")
    public ResponseEntity<BookingRequestResponse> disapproveBookingRequest(
            @PathVariable Long id,
            @RequestParam(value = "userId") Long userId) {
        try {
            BookingRequestResponse bookingRequest = bookingRequestService
                    .disapproveBookingRequest(id, userId);
            return ResponseEntity.ok(bookingRequest);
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
     * GET /api/bookings - Get all booking requests (ADMIN only)
     * Required parameter: userId (the ID of the authenticated admin user)
     */
    @GetMapping
    public ResponseEntity<List<BookingRequestResponse>> getAllBookingRequests(
            @RequestParam(value = "userId") Long userId) {
        try {
            List<BookingRequestResponse> bookingRequests = bookingRequestService
                    .getAllBookingRequests(userId);
            return ResponseEntity.ok(bookingRequests);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}
