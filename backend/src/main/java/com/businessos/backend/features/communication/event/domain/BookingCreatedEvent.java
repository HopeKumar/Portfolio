package com.businessos.backend.features.communication.event.domain;

import java.time.LocalDateTime;

public class BookingCreatedEvent {
    private String bookingId;
    private String clientName;
    private String clientEmail;
    private LocalDateTime bookingDate;
    
    public BookingCreatedEvent() {}
    
    public BookingCreatedEvent(String bookingId, String clientName, String clientEmail, LocalDateTime bookingDate) {
        this.bookingId = bookingId;
        this.clientName = clientName;
        this.clientEmail = clientEmail;
        this.bookingDate = bookingDate;
    }
    
    public String getBookingId() { return bookingId; }
    public void setBookingId(String bookingId) { this.bookingId = bookingId; }
    public String getClientName() { return clientName; }
    public void setClientName(String clientName) { this.clientName = clientName; }
    public String getClientEmail() { return clientEmail; }
    public void setClientEmail(String clientEmail) { this.clientEmail = clientEmail; }
    public LocalDateTime getBookingDate() { return bookingDate; }
    public void setBookingDate(LocalDateTime bookingDate) { this.bookingDate = bookingDate; }
}
