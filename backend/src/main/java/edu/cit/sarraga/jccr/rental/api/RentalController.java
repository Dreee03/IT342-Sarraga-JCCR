package edu.cit.sarraga.jccr.rental.api;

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

import edu.cit.sarraga.jccr.rental.application.RentalService;
import edu.cit.sarraga.jccr.rental.dto.BookingRequest;
import edu.cit.sarraga.jccr.rental.dto.BookingResponse;
import edu.cit.sarraga.jccr.rental.dto.CarDto;

@RestController
@RequestMapping("/api/rental")
public class RentalController {

    private final RentalService rentalService;

    public RentalController(RentalService rentalService) {
        this.rentalService = rentalService;
    }

    @GetMapping("/cars")
    public ResponseEntity<List<CarDto>> listCars() {
        return ResponseEntity.ok(rentalService.listCars());
    }

    @GetMapping("/destinations")
    public ResponseEntity<List<edu.cit.sarraga.jccr.rental.dto.DestinationDto>> listDestinations() {
        return ResponseEntity.ok(rentalService.listDestinations());
    }

    @PostMapping("/cars")
    public ResponseEntity<CarDto> createCar(@RequestBody CarDto car) {
        CarDto created = rentalService.createCar(car);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/cars/{carId}")
    public ResponseEntity<CarDto> updateCar(@PathVariable Long carId, @RequestBody CarDto car) {
        CarDto updated = rentalService.updateCar(carId, car);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/cars/{carId}")
    public ResponseEntity<Void> deleteCar(@PathVariable Long carId) {
        rentalService.deleteCar(carId);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/bookings")
    public ResponseEntity<BookingResponse> createBooking(@RequestBody BookingRequest request) {
        BookingResponse resp = rentalService.createBooking(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(resp);
    }

    @GetMapping("/bookings")
    public ResponseEntity<List<BookingResponse>> listBookings(
            @RequestParam(required = false) String ownerEmail,
            @RequestParam(defaultValue = "false") boolean pendingOnly) {
        return ResponseEntity.ok(rentalService.listBookings(ownerEmail, pendingOnly));
    }

    @PostMapping("/bookings/{bookingId}/approve")
    public ResponseEntity<BookingResponse> approveBooking(@PathVariable Long bookingId) {
        return ResponseEntity.ok(rentalService.approveBooking(bookingId));
    }

    @PostMapping("/bookings/{bookingId}/reject")
    public ResponseEntity<BookingResponse> rejectBooking(@PathVariable Long bookingId) {
        return ResponseEntity.ok(rentalService.rejectBooking(bookingId));
    }
}
