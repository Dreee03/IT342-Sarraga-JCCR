package edu.cit.sarraga.jccr.rental.application;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import edu.cit.sarraga.jccr.auth.domain.Role;
import edu.cit.sarraga.jccr.auth.domain.User;
import edu.cit.sarraga.jccr.auth.domain.UserRepository;
import edu.cit.sarraga.jccr.rental.domain.Booking;
import edu.cit.sarraga.jccr.rental.domain.BookingRepository;
import edu.cit.sarraga.jccr.rental.domain.Car;
import edu.cit.sarraga.jccr.rental.domain.CarRepository;
import edu.cit.sarraga.jccr.rental.dto.BookingRequest;
import edu.cit.sarraga.jccr.rental.dto.BookingResponse;
import edu.cit.sarraga.jccr.rental.dto.CarDto;

@Service
public class RentalService {

    private final CarRepository carRepository;
    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;

    public RentalService(CarRepository carRepository, BookingRepository bookingRepository, UserRepository userRepository) {
        this.carRepository = carRepository;
        this.bookingRepository = bookingRepository;
        this.userRepository = userRepository;
    }

    public List<CarDto> listCars() {
        return carRepository.findAll().stream().map(car -> {
            CarDto d = new CarDto();
            d.setId(car.getId());
            d.setOwnerEmail(car.getOwnerEmail());
            d.setMakeModel(car.getMakeModel());
            d.setDescription(car.getDescription());
            d.setPricePerDay(car.getPricePerDay());
            d.setLatitude(car.getLatitude());
            d.setLongitude(car.getLongitude());
            return d;
        }).collect(Collectors.toList());
    }

    public CarDto createCar(CarDto dto) {
        // check owner exists and is CAR_OWNER
        User owner = userRepository.findByEmailIgnoreCase(dto.getOwnerEmail()).orElseThrow(() -> new RuntimeException("Owner not found"));
        if (owner.getRole() != Role.CAR_OWNER) {
            throw new RuntimeException("User is not registered as Car Owner");
        }

        Car car = new Car(dto.getOwnerEmail(), dto.getMakeModel(), dto.getDescription(), dto.getPricePerDay(), dto.getLatitude(), dto.getLongitude());
        carRepository.save(car);
        dto.setId(car.getId());
        return dto;
    }

    public BookingResponse createBooking(BookingRequest request) {
        Car car = carRepository.findById(request.getCarId()).orElseThrow(() -> new RuntimeException("Car not found"));

        // Ensure renter exists
        userRepository.findByEmailIgnoreCase(request.getRenterEmail()).orElseThrow(() -> new RuntimeException("Renter not found"));

        LocalDate start = request.getStartDate();
        LocalDate end = request.getEndDate();
        if (start == null || end == null || end.isBefore(start)) {
            throw new RuntimeException("Invalid booking dates");
        }

        long days = ChronoUnit.DAYS.between(start, end) + 1; // inclusive
        BigDecimal total = car.getPricePerDay().multiply(BigDecimal.valueOf(days));

        Booking booking = new Booking(car, request.getRenterEmail(), start, end, total);
        bookingRepository.save(booking);

        BookingResponse resp = new BookingResponse();
        resp.setBookingId(booking.getId());
        resp.setCarId(car.getId());
        resp.setRenterEmail(booking.getRenterEmail());
        resp.setStartDate(booking.getStartDate());
        resp.setEndDate(booking.getEndDate());
        resp.setTotalPrice(booking.getTotalPrice());

        return resp;
    }
}
