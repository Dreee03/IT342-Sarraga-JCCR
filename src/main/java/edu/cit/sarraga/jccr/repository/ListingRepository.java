package edu.cit.sarraga.jccr.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import edu.cit.sarraga.jccr.entity.Listing;
import edu.cit.sarraga.jccr.entity.User;

@Repository
public interface ListingRepository extends JpaRepository<Listing, Long> {
    List<Listing> findByOwner(User owner);

    List<Listing> findByType(String type);

    List<Listing> findByAvailable(Boolean available);

    List<Listing> findByBrandContainingIgnoreCaseOrModelContainingIgnoreCase(String brand, String model);
}
