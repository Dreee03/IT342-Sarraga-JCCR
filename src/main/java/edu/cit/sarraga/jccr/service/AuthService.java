package edu.cit.sarraga.jccr.service;

import edu.cit.sarraga.jccr.dto.LoginRequest;
import edu.cit.sarraga.jccr.dto.RegisterRequest;
import edu.cit.sarraga.jccr.entity.User;
import edu.cit.sarraga.jccr.repository.UserRepository;
import java.util.Locale;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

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

        userRepository.save(user);

        return "User registered successfully";
    }

    public String login(LoginRequest request) {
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

        return "Login successful";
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