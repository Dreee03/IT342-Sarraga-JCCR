package edu.cit.sarraga.jccr.rental.application;

import java.time.format.DateTimeFormatter;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import edu.cit.sarraga.jccr.rental.domain.Booking;

@Service
public class BookingNotificationService {

    private static final Logger log = LoggerFactory.getLogger(BookingNotificationService.class);
    private static final DateTimeFormatter DATE_FORMAT = DateTimeFormatter.ofPattern("MMM d, uuuu");
    private static final DateTimeFormatter TIME_FORMAT = DateTimeFormatter.ofPattern("h:mm a");

    private final ObjectProvider<JavaMailSender> mailSenderProvider;

    public BookingNotificationService(ObjectProvider<JavaMailSender> mailSenderProvider) {
        this.mailSenderProvider = mailSenderProvider;
    }

    public void sendBookingCreatedNotification(Booking booking) {
        sendNotification(
            booking,
            "Your JCCR booking is pending approval",
            buildCreatedBody(booking)
        );
    }

    public void sendBookingStatusNotification(Booking booking) {
        String statusText = booking.getStatus() == null ? "updated" : booking.getStatus().name().toLowerCase();
        sendNotification(
            booking,
            "Your JCCR booking was " + statusText,
            buildStatusBody(booking)
        );
    }

    private void sendNotification(Booking booking, String subject, String body) {
        JavaMailSender mailSender = mailSenderProvider.getIfAvailable();
        if (mailSender == null) {
            log.info("Mail sender not configured; skipping booking notification for booking {}", booking != null ? booking.getId() : null);
            return;
        }

        String recipient = booking != null ? booking.getRenterEmail() : null;
        if (recipient == null || recipient.isBlank()) {
            return;
        }

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(recipient.trim());
        message.setSubject(subject);
        message.setText(body);

        try {
            mailSender.send(message);
        } catch (Exception ex) {
            log.warn("Unable to send booking notification for booking {}: {}", booking != null ? booking.getId() : null, ex.getMessage());
        }
    }

    private String buildCreatedBody(Booking booking) {
        return "Hello,\n\n"
            + "Your booking request has been received and is currently pending approval.\n\n"
            + summaryLines(booking)
            + "You will receive another email once the booking is approved or declined.\n\n"
            + "Thank you for using JCCR.";
    }

    private String buildStatusBody(Booking booking) {
        String status = booking.getStatus() == null ? "updated" : booking.getStatus().name();
        return "Hello,\n\n"
            + "Your booking has been " + status.toLowerCase() + ".\n\n"
            + summaryLines(booking)
            + "Thank you for using JCCR.";
    }

    private String summaryLines(Booking booking) {
        if (booking == null) {
            return "";
        }

        String startDate = booking.getStartDate() != null ? booking.getStartDate().format(DATE_FORMAT) : "N/A";
        String endDate = booking.getEndDate() != null ? booking.getEndDate().format(DATE_FORMAT) : "N/A";
        String startTime = booking.getStartTime() != null ? booking.getStartTime().format(TIME_FORMAT) : "09:00 AM";
        String endTime = booking.getEndTime() != null ? booking.getEndTime().format(TIME_FORMAT) : "05:00 PM";
        String vehicle = booking.getCar() != null ? booking.getCar().getMakeModel() : "Selected vehicle";

        return "Booking ID: " + booking.getId() + "\n"
            + "Vehicle: " + vehicle + "\n"
            + "Trip: " + startDate + " " + startTime + " to " + endDate + " " + endTime + "\n"
            + "Status: " + (booking.getStatus() != null ? booking.getStatus().name() : "PENDING") + "\n"
            + "Total: PHP " + (booking.getTotalPrice() != null ? booking.getTotalPrice() : 0) + "\n\n";
    }
}