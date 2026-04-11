package edu.cit.sarraga.jccr.entity;

public enum BookingStatusState {
    AWAITING_DEPOSIT,    // Customer created booking, waiting for deposit
    RESERVED,            // Deposit validated, booking confirmed
    PENDING_CASH,        // Cash payment method selected, awaiting confirmation
    CANCELLED,           // Booking cancelled
    COMPLETED            // Rental completed
}
