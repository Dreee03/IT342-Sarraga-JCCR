package edu.cit.sarraga.jccr.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import edu.cit.sarraga.jccr.entity.BookingRequest;
import edu.cit.sarraga.jccr.entity.Listing;
import edu.cit.sarraga.jccr.entity.User;

@Repository
public interface BookingRequestRepository extends JpaRepository<BookingRequest, Long> {
    List<BookingRequest> findByCustomer(User customer);

    List<BookingRequest> findByListing(Listing listing);

    List<BookingRequest> findByListingOwner(User owner);
}
