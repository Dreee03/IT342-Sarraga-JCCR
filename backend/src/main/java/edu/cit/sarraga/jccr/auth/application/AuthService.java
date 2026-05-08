package edu.cit.sarraga.jccr.auth.application;

import java.util.Locale;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import edu.cit.sarraga.jccr.auth.domain.Role;
import edu.cit.sarraga.jccr.auth.domain.User;
import edu.cit.sarraga.jccr.auth.domain.UserRepository;
import edu.cit.sarraga.jccr.auth.dto.AuthResponse;
import edu.cit.sarraga.jccr.auth.dto.LoginRequest;
import edu.cit.sarraga.jccr.auth.dto.RegisterRequest;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public String register(RegisterRequest request) {
        String normalizedName = normalizeName(request.getName());
        String normalizedEmail = normalizeEmail(request.getEmail());

        if (userRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new RuntimeException("Email is already registered");
        }

        User user = new User(
                normalizedName,
                normalizedEmail,
                passwordEncoder.encode(request.getPassword())
        );

        // Role can only be chosen during registration; default is CUSTOMER.
        String roleStr = request.getRole();
        Role role = Role.CUSTOMER;
        if (roleStr != null && !roleStr.isBlank()) {
            String normalizedRole = roleStr.trim().toUpperCase(Locale.ROOT);
            if ("ADMIN".equals(normalizedRole)) {
                normalizedRole = "ADMINISTRATOR";
            } else if ("OWNER".equals(normalizedRole)) {
                normalizedRole = "CAR_OWNER";
            } else if ("RENTER".equals(normalizedRole)) {
                normalizedRole = "CUSTOMER";
            }

            try {
                role = Role.valueOf(normalizedRole);
            } catch (IllegalArgumentException e) {
                throw new RuntimeException("Invalid role. Use ADMINISTRATOR, CAR_OWNER, or CUSTOMER.");
            }
        }
        user.setRole(role);

        userRepository.save(user);

        return "User registered successfully";
    }

    public AuthResponse login(LoginRequest request) {
        String normalizedEmail = normalizeEmail(request.getEmail());

        User user = userRepository.findByEmailIgnoreCase(normalizedEmail)
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        boolean passwordMatches = passwordEncoder.matches(
                request.getPassword(),
                user.getPassword()
        );

        if (!passwordMatches) {
            throw new RuntimeException("Invalid email or password");
        }

        return new AuthResponse(true, "Login successful", user.getRole().name());
    }

    private String normalizeName(String name) {
        String normalizedName = name == null ? "" : name.trim().replaceAll("\\s+", " ");

        if (normalizedName.isBlank()) {
            throw new RuntimeException("Name is required");
        }

        return normalizedName;
    }

    private String normalizeEmail(String email) {
        String normalizedEmail = email == null ? "" : email.trim().toLowerCase(Locale.ROOT);

        if (normalizedEmail.isBlank()) {
            throw new RuntimeException("Email is required");
        }

        return normalizedEmail;
    }
}