package edu.cit.sarraga.jccr.tools;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

import edu.cit.sarraga.jccr.rental.domain.BookingRepository;
import edu.cit.sarraga.jccr.rental.domain.CarRepository;

@Component
@Profile("cleardb")
public class ClearDatabaseRunner implements CommandLineRunner {
    private static final Logger log = LoggerFactory.getLogger(ClearDatabaseRunner.class);

    @Autowired
    private CarRepository carRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @Override
    public void run(String... args) throws Exception {
        long bookings = bookingRepository.count();
        long cars = carRepository.count();

        bookingRepository.deleteAll();
        carRepository.deleteAll();

        log.info("ClearDatabaseRunner: deletedBookings={} deletedCars={}", bookings, cars);
        System.out.println("ClearDatabaseRunner: deletedBookings=" + bookings + " deletedCars=" + cars);

        // exit the JVM so the spring-boot:run invocation ends after cleanup
        System.exit(0);
    }
}
