package edu.cit.sarraga.jccr.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import edu.cit.sarraga.jccr.auth.domain.Role;
import edu.cit.sarraga.jccr.auth.domain.User;
import edu.cit.sarraga.jccr.auth.domain.UserRepository;

@Component
public class DemoDataLoader implements CommandLineRunner {

    private static final String DEMO_PASSWORD = "Password123!";

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DemoDataLoader(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        ensureUser("JCCR Rentals", "owner@jccr.local", Role.CAR_OWNER);
        ensureUser("JCCR Guest", "renter@jccr.local", Role.CUSTOMER);
        ensureUser("JCCR Admin", "admin@jccr.local", Role.ADMINISTRATOR);
    }

    private User ensureUser(String name, String email, Role role) {
        return userRepository.findByEmailIgnoreCase(email)
                .map(existing -> {
                    if (existing.getRole() != role) {
                        existing.setRole(role);
                        userRepository.save(existing);
                    }
                    return existing;
                })
                .orElseGet(() -> {
                    User user = new User(name, email, passwordEncoder.encode(DEMO_PASSWORD));
                    user.setRole(role);
                    return userRepository.save(user);
                });
    }
}