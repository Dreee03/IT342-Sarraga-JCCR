package edu.cit.sarraga.jccr.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import edu.cit.sarraga.jccr.dto.BookingRequestResponse;
import edu.cit.sarraga.jccr.entity.BookingRequest;
import edu.cit.sarraga.jccr.entity.BookingStatusState;
import edu.cit.sarraga.jccr.entity.Listing;
import edu.cit.sarraga.jccr.entity.User;
import edu.cit.sarraga.jccr.entity.UserRole;
import edu.cit.sarraga.jccr.repository.BookingRequestRepository;
import edu.cit.sarraga.jccr.repository.ListingRepository;
import edu.cit.sarraga.jccr.repository.UserRepository;

@Service
public class BookingRequestService {

    private final BookingRequestRepository bookingRequestRepository;
    private final ListingRepository listingRepository;
    private final UserRepository userRepository;

    public BookingRequestService(BookingRequestRepository bookingRequestRepository,
                                ListingRepository listingRepository,
                                UserRepository userRepository) {
        this.bookingRequestRepository = bookingRequestRepository;
        this.listingRepository = listingRepository;
        this.userRepository = userRepository;
    }

    // Create a booking request (CUSTOMER only)
    public BookingRequestResponse createBookingRequest(Long listingId, Long customerId) {
        User customer = userRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        if (customer.getRole() != UserRole.CUSTOMER) {
            throw new RuntimeException("Only customers can create booking requests");
        }

        Listing listing = listingRepository.findById(listingId)
                .orElseThrow(() -> new RuntimeException("Listing not found"));

        if (!listing.getAvailable()) {
            throw new RuntimeException("This listing is not available for booking");
        }

        BookingRequest bookingRequest = new BookingRequest(listing, customer);
        BookingRequest savedRequest = bookingRequestRepository.save(bookingRequest);
        return new BookingRequestResponse(savedRequest);
    }

    // Get booking requests for a customer
    public List<BookingRequestResponse> getBookingRequestsByCustomer(Long customerId) {
        User customer = userRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));
        
        return bookingRequestRepository.findByCustomer(customer).stream()
                .map(BookingRequestResponse::new)
                .collect(Collectors.toList());
    }

    // Get booking requests for a car owner (pending bookings on their listings)
    public List<BookingRequestResponse> getBookingRequestsForOwner(Long ownerId) {
        User owner = userRepository.findById(ownerId)
                .orElseThrow(() -> new RuntimeException("Owner not found"));

        if (owner.getRole() != UserRole.CAR_OWNER && owner.getRole() != UserRole.ADMIN) {
            throw new RuntimeException("Only car owners and admins can view booking requests");
        }

        return bookingRequestRepository.findByListingOwner(owner).stream()
                .map(BookingRequestResponse::new)
                .collect(Collectors.toList());
    }

    // Get pending booking requests for a car owner
    public List<BookingRequestResponse> getPendingBookingRequestsForOwner(Long ownerId) {
        User owner = userRepository.findById(ownerId)
                .orElseThrow(() -> new RuntimeException("Owner not found"));

        if (owner.getRole() != UserRole.CAR_OWNER && owner.getRole() != UserRole.ADMIN) {
            throw new RuntimeException("Only car owners and admins can view booking requests");
        }

        // Since the repository doesn't have findByListingOwnerAndStatus for BookingStatusState,
        // we'll get all bookings for the owner's listings
        return bookingRequestRepository.findByListingOwner(owner).stream()
                .filter(b -> b.getBookingStatus() == BookingStatusState.AWAITING_DEPOSIT)
                .map(BookingRequestResponse::new)
                .collect(Collectors.toList());
    }

    // Approve a booking request (car owner only)
    public BookingRequestResponse approveBookingRequest(Long bookingId, Long ownerId) {
        BookingRequest bookingRequest = bookingRequestRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking request not found"));

        User owner = userRepository.findById(ownerId)
                .orElseThrow(() -> new RuntimeException("Owner not found"));

        // Check if owner owns the listing
        if (!bookingRequest.getListing().getOwner().getId().equals(ownerId) && 
            owner.getRole() != UserRole.ADMIN) {
            throw new RuntimeException("Unauthorized: You can only approve bookings for your listings");
        }

        bookingRequest.setBookingStatus(BookingStatusState.RESERVED);
        BookingRequest updatedRequest = bookingRequestRepository.save(bookingRequest);
        return new BookingRequestResponse(updatedRequest);
    }

    // Disapprove a booking request (car owner only)
    public BookingRequestResponse disapproveBookingRequest(Long bookingId, Long ownerId) {
        BookingRequest bookingRequest = bookingRequestRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking request not found"));

        User owner = userRepository.findById(ownerId)
                .orElseThrow(() -> new RuntimeException("Owner not found"));

        // Check if owner owns the listing
        if (!bookingRequest.getListing().getOwner().getId().equals(ownerId) && 
            owner.getRole() != UserRole.ADMIN) {
            throw new RuntimeException("Unauthorized: You can only disapprove bookings for your listings");
        }

        bookingRequest.setBookingStatus(BookingStatusState.CANCELLED);
        BookingRequest updatedRequest = bookingRequestRepository.save(bookingRequest);
        return new BookingRequestResponse(updatedRequest);
    }

    // Get a specific booking request
    public BookingRequestResponse getBookingRequest(Long bookingId) {
        BookingRequest bookingRequest = bookingRequestRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking request not found"));
        return new BookingRequestResponse(bookingRequest);
    }

    // Get all booking requests (ADMIN only)
    public List<BookingRequestResponse> getAllBookingRequests(Long adminId) {
        User admin = userRepository.findById(adminId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (admin.getRole() != UserRole.ADMIN) {
            throw new RuntimeException("Only admins can view all booking requests");
        }

        return bookingRequestRepository.findAll().stream()
                .map(BookingRequestResponse::new)
                .collect(Collectors.toList());
    }
}
