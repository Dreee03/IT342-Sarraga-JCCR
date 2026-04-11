package edu.cit.sarraga.jccr.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import edu.cit.sarraga.jccr.dto.ListingRequest;
import edu.cit.sarraga.jccr.dto.ListingResponse;
import edu.cit.sarraga.jccr.entity.Listing;
import edu.cit.sarraga.jccr.entity.User;
import edu.cit.sarraga.jccr.entity.UserRole;
import edu.cit.sarraga.jccr.repository.ListingRepository;
import edu.cit.sarraga.jccr.repository.UserRepository;

@Service
public class ListingService {

    private final ListingRepository listingRepository;
    private final UserRepository userRepository;

    public ListingService(ListingRepository listingRepository, UserRepository userRepository) {
        this.listingRepository = listingRepository;
        this.userRepository = userRepository;
    }

    // Get all listings (public)
    public List<ListingResponse> getAllListings() {
        return listingRepository.findAll().stream()
                .map(ListingResponse::new)
                .collect(Collectors.toList());
    }

    // Get a specific listing by ID
    public ListingResponse getListingById(Long id) {
        Listing listing = listingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Listing not found"));
        return new ListingResponse(listing);
    }

    // Get listings by owner (for car owners to manage their listings)
    public List<ListingResponse> getListingsByOwner(Long ownerId) {
        User owner = userRepository.findById(ownerId)
                .orElseThrow(() -> new RuntimeException("Owner not found"));
        return listingRepository.findByOwner(owner).stream()
                .map(ListingResponse::new)
                .collect(Collectors.toList());
    }

    // Create a new listing (CAR_OWNER and ADMIN only)
    public ListingResponse createListing(ListingRequest request, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (user.getRole() != UserRole.CAR_OWNER && user.getRole() != UserRole.ADMIN) {
            throw new RuntimeException("Only car owners and admins can create listings");
        }

        Listing listing = new Listing(
                request.getBrand(),
                request.getModel(),
                request.getType(),
                request.getTransmission(),
                request.getFuel(),
                request.getSeats(),
                request.getPricePerDay(),
                request.getLocation(),
                request.getImage(),
                user
        );

        Listing savedListing = listingRepository.save(listing);
        return new ListingResponse(savedListing);
    }

    // Update a listing (owner can update own, admin can update any)
    public ListingResponse updateListing(Long id, ListingRequest request, Long userId) {
        Listing listing = listingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Listing not found"));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Check authorization: owner can update own listing, admin can update any
        if (!listing.getOwner().getId().equals(userId) && user.getRole() != UserRole.ADMIN) {
            throw new RuntimeException("Unauthorized: You can only edit your own listings");
        }

        listing.setBrand(request.getBrand());
        listing.setModel(request.getModel());
        listing.setType(request.getType());
        listing.setTransmission(request.getTransmission());
        listing.setFuel(request.getFuel());
        listing.setSeats(request.getSeats());
        listing.setPricePerDay(request.getPricePerDay());
        listing.setLocation(request.getLocation());
        listing.setImage(request.getImage());
        if (request.getAvailable() != null) {
            listing.setAvailable(request.getAvailable());
        }
        if (request.getRating() != null) {
            listing.setRating(request.getRating());
        }
        listing.onUpdate();

        Listing updatedListing = listingRepository.save(listing);
        return new ListingResponse(updatedListing);
    }

    // Delete a listing (owner can delete own, admin can delete any)
    public void deleteListing(Long id, Long userId) {
        Listing listing = listingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Listing not found"));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Check authorization: owner can delete own listing, admin can delete any
        if (!listing.getOwner().getId().equals(userId) && user.getRole() != UserRole.ADMIN) {
            throw new RuntimeException("Unauthorized: You can only delete your own listings");
        }

        listingRepository.delete(listing);
    }

    // Search listings by brand or model
    public List<ListingResponse> searchListings(String query) {
        return listingRepository.findByBrandContainingIgnoreCaseOrModelContainingIgnoreCase(query, query)
                .stream()
                .map(ListingResponse::new)
                .collect(Collectors.toList());
    }

    // Get listings by type
    public List<ListingResponse> getListingsByType(String type) {
        return listingRepository.findByType(type).stream()
                .map(ListingResponse::new)
                .collect(Collectors.toList());
    }

    // Get available listings
    public List<ListingResponse> getAvailableListings() {
        return listingRepository.findByAvailable(true).stream()
                .map(ListingResponse::new)
                .collect(Collectors.toList());
    }
}
