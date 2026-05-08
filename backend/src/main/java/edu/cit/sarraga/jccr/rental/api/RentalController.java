package edu.cit.sarraga.jccr.rental.api;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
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

    @PostMapping("/cars")
    public ResponseEntity<CarDto> createCar(@RequestBody CarDto car) {
        CarDto created = rentalService.createCar(car);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PostMapping("/bookings")
    public ResponseEntity<BookingResponse> createBooking(@RequestBody BookingRequest request) {
        BookingResponse resp = rentalService.createBooking(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(resp);
    }
}
