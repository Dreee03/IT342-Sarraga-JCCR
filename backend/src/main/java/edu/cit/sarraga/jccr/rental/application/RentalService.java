package edu.cit.sarraga.jccr.rental.application;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.temporal.ChronoUnit;
import java.util.Objects;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import edu.cit.sarraga.jccr.auth.domain.Role;
import edu.cit.sarraga.jccr.auth.domain.User;
import edu.cit.sarraga.jccr.auth.domain.UserRepository;
import edu.cit.sarraga.jccr.rental.domain.Booking;
import edu.cit.sarraga.jccr.rental.domain.Booking.Status;
import edu.cit.sarraga.jccr.rental.domain.BookingRepository;
import edu.cit.sarraga.jccr.rental.domain.Car;
import edu.cit.sarraga.jccr.rental.domain.CarRepository;
import edu.cit.sarraga.jccr.rental.dto.BookingRequest;
import edu.cit.sarraga.jccr.rental.dto.BookingResponse;
import edu.cit.sarraga.jccr.rental.dto.CarDto;
import edu.cit.sarraga.jccr.rental.dto.DestinationDto;

@Service
public class RentalService {

    private final CarRepository carRepository;
    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;
    private final BookingNotificationService bookingNotificationService;

    public RentalService(CarRepository carRepository, BookingRepository bookingRepository, UserRepository userRepository, BookingNotificationService bookingNotificationService) {
        this.carRepository = carRepository;
        this.bookingRepository = bookingRepository;
        this.userRepository = userRepository;
        this.bookingNotificationService = bookingNotificationService;
    }

    public List<CarDto> listCars() {
        return carRepository.findAll().stream().map(car -> {
            CarDto d = new CarDto();
            d.setId(car.getId());
            d.setOwnerEmail(car.getOwnerEmail());
            d.setMakeModel(car.getMakeModel());
            d.setDescription(car.getDescription());
            d.setImageDataUrl(car.getImageDataUrl());
            d.setPricePerDay(car.getPricePerDay());
            d.setLatitude(car.getLatitude());
            d.setLongitude(car.getLongitude());
            d.setVehicleType(car.getVehicleType());
            d.setSeaters(car.getSeaters());
            d.setTransmission(car.getTransmission());
            return d;
        }).collect(Collectors.toList());
    }

    public List<DestinationDto> listDestinations() {
        // For now return a small static list to mirror the web's destinations
        DestinationDto d1 = new DestinationDto();
        d1.setId(1L);
        d1.setTitle("City Center");
        d1.setDescription("Popular downtown area with shops and nightlife.");

        DestinationDto d2 = new DestinationDto();
        d2.setId(2L);
        d2.setTitle("Airport");
        d2.setDescription("Direct rides to and from the airport.");

        DestinationDto d3 = new DestinationDto();
        d3.setId(3L);
        d3.setTitle("Beachfront");
        d3.setDescription("Relaxing seaside destination perfect for day trips.");

        return List.of(d1, d2, d3);
    }

    public CarDto createCar(CarDto dto) {
        // check owner exists and is CAR_OWNER
        User owner = userRepository.findByEmailIgnoreCase(dto.getOwnerEmail()).orElseThrow(() -> new RuntimeException("Owner not found"));
        if (owner.getRole() != Role.CAR_OWNER) {
            throw new RuntimeException("User is not registered as Car Owner");
        }

        Car car = new Car(dto.getOwnerEmail(), dto.getMakeModel(), dto.getDescription(), dto.getImageDataUrl(), dto.getPricePerDay(), dto.getLatitude(), dto.getLongitude());
        car.setVehicleType(dto.getVehicleType());
        car.setSeaters(dto.getSeaters());
        car.setTransmission(dto.getTransmission());
        carRepository.save(car);
        dto.setId(car.getId());
        return dto;
    }

    public CarDto updateCar(Long carId, CarDto dto) {
        Car car = requireCar(carId);

        // check owner exists and is CAR_OWNER
        User owner = userRepository.findByEmailIgnoreCase(dto.getOwnerEmail()).orElseThrow(() -> new RuntimeException("Owner not found"));
        if (owner.getRole() != Role.CAR_OWNER) {
            throw new RuntimeException("User is not registered as Car Owner");
        }

        car.setOwnerEmail(dto.getOwnerEmail());
        car.setMakeModel(dto.getMakeModel());
        car.setDescription(dto.getDescription());
        car.setImageDataUrl(dto.getImageDataUrl());
        car.setVehicleType(dto.getVehicleType());
        car.setSeaters(dto.getSeaters());
        car.setTransmission(dto.getTransmission());
        car.setPricePerDay(dto.getPricePerDay());
        car.setLatitude(dto.getLatitude());
        car.setLongitude(dto.getLongitude());
        carRepository.save(car);

        CarDto out = new CarDto();
        out.setId(car.getId());
        out.setOwnerEmail(car.getOwnerEmail());
        out.setMakeModel(car.getMakeModel());
        out.setDescription(car.getDescription());
        out.setImageDataUrl(car.getImageDataUrl());
        out.setVehicleType(car.getVehicleType());
        out.setSeaters(car.getSeaters());
        out.setTransmission(car.getTransmission());
        out.setPricePerDay(car.getPricePerDay());
        out.setLatitude(car.getLatitude());
        out.setLongitude(car.getLongitude());
        return out;
    }

    public void deleteCar(Long carId) {
        Car car = requireCar(carId);
        carRepository.delete(Objects.requireNonNull(car));
    }

    public BookingResponse createBooking(BookingRequest request) {
        Long carId = request.getCarId();
        if (carId == null) {
            throw new RuntimeException("Car not found");
        }

        Car car = requireCar(carId);

        // Ensure renter exists and is a customer account
        User renter = userRepository.findByEmailIgnoreCase(request.getRenterEmail()).orElseThrow(() -> new RuntimeException("Renter not found"));
        if (renter.getRole() != Role.CUSTOMER) {
            throw new RuntimeException("Bookings can only be created by customer accounts");
        }

        LocalDate start = request.getStartDate();
        LocalDate end = request.getEndDate();
        if (start == null || end == null || end.isBefore(start)) {
            throw new RuntimeException("Invalid booking dates");
        }

        LocalTime startTime = request.getStartTime() != null ? request.getStartTime() : LocalTime.of(9, 0);
        LocalTime endTime = request.getEndTime() != null ? request.getEndTime() : LocalTime.of(17, 0);
        LocalDateTime requestedStart = LocalDateTime.of(start, startTime);
        LocalDateTime requestedEnd = LocalDateTime.of(end, endTime);
        if (requestedEnd.isBefore(requestedStart)) {
            throw new RuntimeException("Invalid booking time range");
        }

        long days = ChronoUnit.DAYS.between(start, end) + 1; // inclusive
        BigDecimal rentalTotal = car.getPricePerDay().multiply(BigDecimal.valueOf(days));
        BigDecimal securityDeposit = car.getPricePerDay().multiply(BigDecimal.valueOf(0.2)).max(BigDecimal.valueOf(1000));
        BigDecimal total = "BOOK_NOW".equalsIgnoreCase(request.getBookingMode()) ? rentalTotal.add(securityDeposit) : securityDeposit;

        // Prevent conflicts with existing approved OR pending bookings for the same car
        List<Booking> carBookings = bookingRepository.findAll().stream()
            .filter(booking -> booking.getCar() != null && Objects.equals(booking.getCar().getId(), carId))
            .collect(Collectors.toList());
        List<Booking> approved = carBookings.stream()
            .filter(booking -> booking.getStatus() == Status.APPROVED)
            .collect(Collectors.toList());
        List<Booking> pending = carBookings.stream()
            .filter(booking -> booking.getStatus() == Status.PENDING)
            .collect(Collectors.toList());

        for (Booking b : approved) {
            LocalDateTime aStart = LocalDateTime.of(b.getStartDate(), b.getStartTime() != null ? b.getStartTime() : LocalTime.of(9, 0));
            LocalDateTime aEnd = LocalDateTime.of(b.getEndDate(), b.getEndTime() != null ? b.getEndTime() : LocalTime.of(17, 0));
            if (!(requestedEnd.isBefore(aStart) || requestedStart.isAfter(aEnd))) {
                throw new RuntimeException("Requested dates conflict with an existing booking (approved)");
            }
        }

        for (Booking b : pending) {
            LocalDateTime aStart = LocalDateTime.of(b.getStartDate(), b.getStartTime() != null ? b.getStartTime() : LocalTime.of(9, 0));
            LocalDateTime aEnd = LocalDateTime.of(b.getEndDate(), b.getEndTime() != null ? b.getEndTime() : LocalTime.of(17, 0));
            if (!(requestedEnd.isBefore(aStart) || requestedStart.isAfter(aEnd))) {
                throw new RuntimeException("Requested dates conflict with an existing booking (pending)");
            }
        }

        Booking booking = new Booking(car, request.getRenterEmail(), start, end, total);
        booking.setStartTime(startTime);
        booking.setEndTime(endTime);
        booking.setBookingMode(request.getBookingMode());
        booking.setMobileNumber(request.getMobileNumber());
        booking.setIdentityType(request.getIdentityType());
        booking.setIdentityFileName(request.getIdentityFileName());
        booking.setPaymentMethod(request.getPaymentMethod());
        booking.setPaymentPlan(request.getPaymentPlan());
        bookingRepository.save(booking);

        bookingNotificationService.sendBookingCreatedNotification(booking);

        BookingResponse resp = new BookingResponse();
        resp.setBookingId(booking.getId());
        resp.setCarId(car.getId());
        resp.setRenterEmail(booking.getRenterEmail());
        resp.setStartDate(booking.getStartDate());
        resp.setEndDate(booking.getEndDate());
        resp.setStartTime(booking.getStartTime());
        resp.setEndTime(booking.getEndTime());
        resp.setTotalPrice(booking.getTotalPrice());
        resp.setStatus(booking.getStatus().name());
        resp.setBookingMode(booking.getBookingMode());
        resp.setMobileNumber(booking.getMobileNumber());
        resp.setIdentityType(booking.getIdentityType());
        resp.setIdentityFileName(booking.getIdentityFileName());
        resp.setPaymentMethod(booking.getPaymentMethod());
        resp.setPaymentPlan(booking.getPaymentPlan());

        return resp;
    }

    public List<BookingResponse> listBookings(String ownerEmail, boolean pendingOnly) {
        List<Booking> bookings;

        boolean hasOwner = ownerEmail != null && !ownerEmail.isBlank();
        if (hasOwner) {
            bookings = bookingRepository.findAll().stream()
                    .filter(booking -> booking.getCar() != null)
                    .filter(booking -> booking.getCar().getOwnerEmail() != null && booking.getCar().getOwnerEmail().equalsIgnoreCase(ownerEmail))
                    .filter(booking -> !pendingOnly || booking.getStatus() == Status.PENDING)
                    .collect(Collectors.toList());
        } else {
            bookings = bookingRepository.findAll().stream()
                    .filter(booking -> !pendingOnly || booking.getStatus() == Status.PENDING)
                    .collect(Collectors.toList());
        }

        return bookings.stream().map(this::toResponse).collect(Collectors.toList());
    }

    public BookingResponse approveBooking(Long bookingId) {
        return updateBookingStatus(bookingId, Status.APPROVED);
    }

    public BookingResponse rejectBooking(Long bookingId) {
        return updateBookingStatus(bookingId, Status.REJECTED);
    }

    private BookingResponse updateBookingStatus(Long bookingId, Status status) {
        if (bookingId == null) {
            throw new RuntimeException("Booking not found");
        }

        Booking booking = bookingRepository.findById(bookingId).orElseThrow(() -> new RuntimeException("Booking not found"));
        booking.setStatus(status);
        bookingRepository.save(booking);

        bookingNotificationService.sendBookingStatusNotification(booking);
        return toResponse(booking);
    }

    private BookingResponse toResponse(Booking booking) {
        BookingResponse resp = new BookingResponse();
        resp.setBookingId(booking.getId());
        resp.setCarId(booking.getCar().getId());
        resp.setRenterEmail(booking.getRenterEmail());
        resp.setStartDate(booking.getStartDate());
        resp.setEndDate(booking.getEndDate());
        resp.setStartTime(booking.getStartTime());
        resp.setEndTime(booking.getEndTime());
        resp.setTotalPrice(booking.getTotalPrice());
        resp.setStatus(booking.getStatus().name());
        resp.setBookingMode(booking.getBookingMode());
        resp.setMobileNumber(booking.getMobileNumber());
        resp.setIdentityType(booking.getIdentityType());
        resp.setIdentityFileName(booking.getIdentityFileName());
        resp.setPaymentMethod(booking.getPaymentMethod());
        resp.setPaymentPlan(booking.getPaymentPlan());
        return resp;
    }

    private Car requireCar(Long carId) {
        if (carId == null) {
            throw new RuntimeException("Car not found");
        }

        return carRepository.findAll().stream()
                .filter(car -> car.getId() != null && car.getId().equals(carId))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Car not found"));
    }
}
