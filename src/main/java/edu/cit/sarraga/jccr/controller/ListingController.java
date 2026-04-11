package edu.cit.sarraga.jccr.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import edu.cit.sarraga.jccr.dto.ListingRequest;
import edu.cit.sarraga.jccr.dto.ListingResponse;
import edu.cit.sarraga.jccr.service.ListingService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/listings")
public class ListingController {

    private final ListingService listingService;

    public ListingController(ListingService listingService) {
        this.listingService = listingService;
    }

    /**
     * GET /api/listings - Get all listings
     */
    @GetMapping
    public ResponseEntity<List<ListingResponse>> getAllListings() {
        try {
            List<ListingResponse> listings = listingService.getAllListings();
            return ResponseEntity.ok(listings);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * GET /api/listings/{id} - Get listing by ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<ListingResponse> getListingById(@PathVariable Long id) {
        try {
            ListingResponse listing = listingService.getListingById(id);
            return ResponseEntity.ok(listing);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(null);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * GET /api/listings/owner/{ownerId} - Get listings by owner
     */
    @GetMapping("/owner/{ownerId}")
    public ResponseEntity<List<ListingResponse>> getListingsByOwner(@PathVariable Long ownerId) {
        try {
            List<ListingResponse> listings = listingService.getListingsByOwner(ownerId);
            return ResponseEntity.ok(listings);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * POST /api/listings - Create a new listing
     * Required header: X-User-Id (the ID of the authenticated user creating the listing)
     */
    @PostMapping
    public ResponseEntity<ListingResponse> createListing(
            @Valid @RequestBody ListingRequest request,
            @RequestParam(value = "userId") Long userId) {
        try {
            ListingResponse listing = listingService.createListing(request, userId);
            return ResponseEntity.status(HttpStatus.CREATED).body(listing);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(null);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * PUT /api/listings/{id} - Update a listing
     * Only car owners (for their own listings) and admins can update listings
     * Required parameter: userId (the ID of the authenticated user)
     */
    @PutMapping("/{id}")
    public ResponseEntity<ListingResponse> updateListing(
            @PathVariable Long id,
            @Valid @RequestBody ListingRequest request,
            @RequestParam(value = "userId") Long userId) {
        try {
            ListingResponse listing = listingService.updateListing(id, request, userId);
            return ResponseEntity.ok(listing);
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
     * DELETE /api/listings/{id} - Delete a listing
     * Only car owners (for their own listings) and admins can delete listings
     * Required parameter: userId (the ID of the authenticated user)
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteListing(
            @PathVariable Long id,
            @RequestParam(value = "userId") Long userId) {
        try {
            listingService.deleteListing(id, userId);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            if (e.getMessage().contains("Unauthorized")) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
            }
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * GET /api/listings/search - Search listings by brand or model
     */
    @GetMapping("/search")
    public ResponseEntity<List<ListingResponse>> searchListings(
            @RequestParam(value = "q") String query) {
        try {
            List<ListingResponse> listings = listingService.searchListings(query);
            return ResponseEntity.ok(listings);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * GET /api/listings/type/{type} - Get listings by type
     */
    @GetMapping("/type/{type}")
    public ResponseEntity<List<ListingResponse>> getListingsByType(@PathVariable String type) {
        try {
            List<ListingResponse> listings = listingService.getListingsByType(type);
            return ResponseEntity.ok(listings);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * GET /api/listings/available - Get only available listings
     */
    @GetMapping("/available")
    public ResponseEntity<List<ListingResponse>> getAvailableListings() {
        try {
            List<ListingResponse> listings = listingService.getAvailableListings();
            return ResponseEntity.ok(listings);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}
