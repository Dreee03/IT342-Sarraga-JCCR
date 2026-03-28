package edu.cit.sarraga.jccr.config;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import edu.cit.sarraga.jccr.dto.AuthResponse;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<AuthResponse> handleRuntimeException(RuntimeException ex) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(new AuthResponse(false, ex.getMessage()));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<AuthResponse> handleValidationException(MethodArgumentNotValidException ex) {
        FieldError fieldError = ex.getBindingResult().getFieldError();
        String message = fieldError != null && fieldError.getDefaultMessage() != null
                ? fieldError.getDefaultMessage()
                : "Validation failed";

        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(new AuthResponse(false, message));
    }

    @ExceptionHandler(HttpRequestMethodNotSupportedException.class)
    public ResponseEntity<AuthResponse> handleMethodNotSupported(HttpRequestMethodNotSupportedException ex) {
        String[] supportedMethods = ex.getSupportedMethods();
        String supportedMethodsMessage = supportedMethods != null
                ? String.join(", ", supportedMethods)
                : "none";

        return ResponseEntity.status(HttpStatus.METHOD_NOT_ALLOWED)
                .body(new AuthResponse(false, "Method not allowed. Supported methods: " + supportedMethodsMessage));
    }

        @ExceptionHandler(NoResourceFoundException.class)
        public ResponseEntity<AuthResponse> handleNoResourceFound(NoResourceFoundException ex) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                                .body(new AuthResponse(false, "Endpoint not found. Try /api/auth for backend status."));
        }
}