package edu.cit.sarraga.jccr.auth.api;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import edu.cit.sarraga.jccr.auth.dto.AuthResponse;

@RestController
public class RootController {

    @GetMapping({"/", "/."})
    public ResponseEntity<AuthResponse> rootInfo() {
        return ResponseEntity.ok(new AuthResponse(true,
                "JCCR backend is running. Use /api/auth, /api/auth/register, and /api/auth/login."));
    }
}