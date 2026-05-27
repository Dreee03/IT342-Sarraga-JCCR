package edu.cit.sarraga.jccr.rental.domain;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface BookingRepository extends JpaRepository<Booking, Long> {
	List<Booking> findByCarOwnerEmailIgnoreCase(String ownerEmail);
	List<Booking> findByStatus(Booking.Status status);
	List<Booking> findByCarOwnerEmailIgnoreCaseAndStatus(String ownerEmail, Booking.Status status);

	// Find bookings for a specific car and status (searches by car.id)
	List<Booking> findByCarIdAndStatus(Long carId, Booking.Status status);
}
