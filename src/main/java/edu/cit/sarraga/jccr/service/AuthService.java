package edu.cit.sarraga.jccr.service;

import java.util.Locale;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import edu.cit.sarraga.jccr.dto.LoginRequest;
import edu.cit.sarraga.jccr.dto.RegisterRequest;
import edu.cit.sarraga.jccr.entity.User;
import edu.cit.sarraga.jccr.entity.UserRole;
import edu.cit.sarraga.jccr.repository.UserRepository;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public User register(RegisterRequest request) {
        String normalizedName = normalizeName(request.getName());
        String normalizedEmail = normalizeEmail(request.getEmail());
        UserRole normalizedRole = normalizeRole(request.getRole());

        if (userRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new RuntimeException("Email is already registered");
        }

        User user = new User(
                normalizedName,
                normalizedEmail,
                passwordEncoder.encode(request.getPassword()),
                normalizedRole
        );

        return userRepository.save(user);
    }

    public User login(LoginRequest request) {
        String normalizedEmail = normalizeEmail(request.getEmail());
        UserRole normalizedRole = normalizeRole(request.getRole());

        User user = userRepository.findByEmailIgnoreCase(normalizedEmail)
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        UserRole effectiveRole = user.getRole() == null ? UserRole.CUSTOMER : user.getRole();

        if (effectiveRole != normalizedRole) {
            throw new RuntimeException("Role does not match this account");
        }

        boolean passwordMatches = passwordEncoder.matches(
                request.getPassword(),
                user.getPassword()
        );

        if (!passwordMatches) {
            throw new RuntimeException("Invalid email or password");
        }

        return user;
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

    private UserRole normalizeRole(String role) {
        String normalizedRole = role == null
                ? ""
                : role.trim().toUpperCase(Locale.ROOT).replaceAll("[\\s-]+", "_");

        if (normalizedRole.isBlank()) {
            throw new RuntimeException("Role is required");
        }

        try {
            return UserRole.valueOf(normalizedRole);
        } catch (IllegalArgumentException ex) {
            throw new RuntimeException("Role must be CUSTOMER, CAR_OWNER, or ADMIN");
        }
    }
}