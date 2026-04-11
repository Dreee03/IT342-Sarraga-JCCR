package edu.cit.sarraga.jccr.service;

import org.springframework.stereotype.Service;

import edu.cit.sarraga.jccr.dto.PaymentRequest;
import edu.cit.sarraga.jccr.dto.PaymentResponse;
import edu.cit.sarraga.jccr.entity.BookingRequest;
import edu.cit.sarraga.jccr.entity.BookingStatusState;
import edu.cit.sarraga.jccr.entity.Payment;
import edu.cit.sarraga.jccr.entity.PaymentMethod;
import edu.cit.sarraga.jccr.entity.User;
import edu.cit.sarraga.jccr.entity.UserRole;
import edu.cit.sarraga.jccr.repository.BookingRequestRepository;
import edu.cit.sarraga.jccr.repository.PaymentRepository;
import edu.cit.sarraga.jccr.repository.UserRepository;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final BookingRequestRepository bookingRequestRepository;
    private final UserRepository userRepository;

    public PaymentService(PaymentRepository paymentRepository,
                        BookingRequestRepository bookingRequestRepository,
                        UserRepository userRepository) {
        this.paymentRepository = paymentRepository;
        this.bookingRequestRepository = bookingRequestRepository;
        this.userRepository = userRepository;
    }

    // Create a payment record
    public PaymentResponse createPayment(PaymentRequest request, Long customerId) {
        User customer = userRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        if (customer.getRole() != UserRole.CUSTOMER) {
            throw new RuntimeException("Only customers can create payments");
        }

        BookingRequest booking = bookingRequestRepository.findById(request.getBookingId())
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if (!booking.getCustomer().getId().equals(customerId)) {
            throw new RuntimeException("Unauthorized: You can only pay for your own bookings");
        }

        PaymentMethod method = PaymentMethod.valueOf(request.getPaymentMethod().toUpperCase());

        Payment payment = new Payment(booking, request.getAmount(), method);
        
        // If additional proof URL is provided, set it
        if (request.getProofUrl() != null && !request.getProofUrl().isEmpty()) {
            payment.setProofUrl(request.getProofUrl());
        }

        Payment savedPayment = paymentRepository.save(payment);
        return new PaymentResponse(savedPayment);
    }

    // Upload payment proof
    public PaymentResponse uploadPaymentProof(Long paymentId, String proofUrl, Long customerId) {
        User customer = userRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        Payment payment = paymentRepository.findById(paymentId)
                .orElseThrow(() -> new RuntimeException("Payment not found"));

        if (!payment.getBooking().getCustomer().getId().equals(customerId)) {
            throw new RuntimeException("Unauthorized: You can only upload proof for your own payments");
        }

        payment.setProofUrl(proofUrl);
        Payment updatedPayment = paymentRepository.save(payment);
        return new PaymentResponse(updatedPayment);
    }

    // Validate payment (car owner or admin only)
    public PaymentResponse validatePayment(Long paymentId, Long ownerId) {
        User owner = userRepository.findById(ownerId)
                .orElseThrow(() -> new RuntimeException("Owner not found"));

        Payment payment = paymentRepository.findById(paymentId)
                .orElseThrow(() -> new RuntimeException("Payment not found"));

        // Check if owner owns the listing
        if (!payment.getBooking().getListing().getOwner().getId().equals(ownerId) && 
            owner.getRole() != UserRole.ADMIN) {
            throw new RuntimeException("Unauthorized: You can only validate payments for your listings");
        }

        payment.setValidated(true);
        
        // Update booking status to RESERVED
        BookingRequest booking = payment.getBooking();
        booking.setBookingStatus(BookingStatusState.RESERVED);
        bookingRequestRepository.save(booking);

        Payment validatedPayment = paymentRepository.save(payment);
        return new PaymentResponse(validatedPayment);
    }

    // Get payment by ID
    public PaymentResponse getPayment(Long paymentId) {
        Payment payment = paymentRepository.findById(paymentId)
                .orElseThrow(() -> new RuntimeException("Payment not found"));
        return new PaymentResponse(payment);
    }

    // Get payment by booking ID
    public PaymentResponse getPaymentByBooking(Long bookingId) {
        Payment payment = paymentRepository.findByBookingId(bookingId)
                .orElseThrow(() -> new RuntimeException("Payment not found for this booking"));
        return new PaymentResponse(payment);
    }
}
