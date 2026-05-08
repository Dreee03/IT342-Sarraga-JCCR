package edu.cit.sarraga.jccr.admin.application;

import java.util.List;

import org.springframework.stereotype.Service;

import edu.cit.sarraga.jccr.admin.dto.AdminDashboardResponse;
import edu.cit.sarraga.jccr.admin.dto.AdminDashboardUserItem;
import edu.cit.sarraga.jccr.auth.domain.Role;
import edu.cit.sarraga.jccr.auth.domain.User;
import edu.cit.sarraga.jccr.auth.domain.UserRepository;
import edu.cit.sarraga.jccr.rental.domain.BookingRepository;
import edu.cit.sarraga.jccr.rental.domain.CarRepository;

@Service
public class AdminService {

    private final UserRepository userRepository;
    private final CarRepository carRepository;
    private final BookingRepository bookingRepository;

    public AdminService(
            UserRepository userRepository,
            CarRepository carRepository,
            BookingRepository bookingRepository
    ) {
        this.userRepository = userRepository;
        this.carRepository = carRepository;
        this.bookingRepository = bookingRepository;
    }

    public AdminDashboardResponse getDashboard(String requesterEmail) {
        String normalizedEmail = requesterEmail == null ? "" : requesterEmail.trim().toLowerCase();
        if (normalizedEmail.isBlank()) {
            throw new RuntimeException("Requester email is required");
        }

        User requester = userRepository.findByEmailIgnoreCase(normalizedEmail)
                .orElseThrow(() -> new RuntimeException("Requester account not found"));

        if (requester.getRole() != Role.ADMINISTRATOR) {
            throw new RuntimeException("Admin access is required");
        }

        List<AdminDashboardUserItem> recentUsers = userRepository.findTop5ByOrderByCreatedAtDesc()
                .stream()
                .map(user -> new AdminDashboardUserItem(
                        user.getName(),
                        user.getEmail(),
                        user.getRole().name(),
                        user.getCreatedAt()
                ))
                .toList();

        return new AdminDashboardResponse(
                userRepository.count(),
                carRepository.count(),
                bookingRepository.count(),
                recentUsers
        );
    }
}