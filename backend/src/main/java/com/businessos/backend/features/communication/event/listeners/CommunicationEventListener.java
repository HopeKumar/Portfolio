package com.businessos.backend.features.communication.event.listeners;

import com.businessos.backend.features.communication.event.domain.BookingCreatedEvent;
import com.businessos.backend.features.communication.event.domain.LeadCreatedEvent;
import com.businessos.backend.features.communication.event.domain.ConsultationRequestedEvent;
import com.businessos.backend.features.communication.event.domain.LeadAssignedEvent;
import com.businessos.backend.features.communication.service.EmailService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;

import java.util.Map;

@Component
public class CommunicationEventListener {

    private static final Logger log = LoggerFactory.getLogger(CommunicationEventListener.class);
    private final EmailService emailService;

    public CommunicationEventListener(EmailService emailService) {
        this.emailService = emailService;
    }

    @Async
    @EventListener
    public void handleLeadCreatedEvent(LeadCreatedEvent event) {
        log.info("Received LeadCreatedEvent for lead: {}", event.getLeadId());
        emailService.sendTemplatedEmail(
            event.getEmail(), 
            "New Lead Welcome", 
            Map.of("name", event.getName())
        );
    }

    @Async
    @EventListener
    public void handleConsultationRequestedEvent(ConsultationRequestedEvent event) {
        log.info("Received ConsultationRequestedEvent for lead: {}", event.getLeadId());
        emailService.sendTemplatedEmail(
            event.getEmail(), 
            "Consultation Requested", 
            Map.of("name", event.getName())
        );
    }

    @Async
    @EventListener
    public void handleLeadAssignedEvent(LeadAssignedEvent event) {
        log.info("Received LeadAssignedEvent for lead: {} assigned to {}", event.getLeadId(), event.getNewUser());
        // Could notify the new user, or just log. We'll simulate sending an email to the new user or the lead.
        // Assuming we notify the lead that they have been assigned an agent.
        emailService.sendTemplatedEmail(
            event.getEmail(), 
            "Lead Assigned", 
            Map.of(
                "name", event.getName(),
                "assignedUser", event.getNewUser(),
                "previousUser", event.getPreviousUser() != null ? event.getPreviousUser() : "Unassigned"
            )
        );
    }

    @Async
    @EventListener
    public void handleBookingCreatedEvent(BookingCreatedEvent event) {
        log.info("Received BookingCreatedEvent for booking: {}", event.getBookingId());
        emailService.sendTemplatedEmail(
            event.getClientEmail(), 
            "Booking Reminder", 
            Map.of("name", event.getClientName(), "bookingDate", event.getBookingDate().toString())
        );
    }
}
