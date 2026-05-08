package edu.cit.sarraga.jccr.auth.api;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import edu.cit.sarraga.jccr.auth.application.AuthService;
import edu.cit.sarraga.jccr.auth.dto.AuthResponse;
import edu.cit.sarraga.jccr.auth.dto.LoginRequest;
import edu.cit.sarraga.jccr.auth.dto.RegisterRequest;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @GetMapping
    public ResponseEntity<AuthResponse> authInfo() {
        return ResponseEntity.ok(
                new AuthResponse(true, "Auth API is running. Use POST /api/auth/register or POST /api/auth/login.")
        );
    }

    @GetMapping("/register")
    public ResponseEntity<AuthResponse> registerInfo() {
        return ResponseEntity.ok(
                new AuthResponse(false, "Use POST /api/auth/register with name, email, and password in the request body.")
        );
    }

    @GetMapping("/login")
    public ResponseEntity<AuthResponse> loginInfo() {
        return ResponseEntity.ok(
                new AuthResponse(false, "Use POST /api/auth/login with email and password in the request body.")
        );
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        String message = authService.register(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new AuthResponse(true, message));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }
}