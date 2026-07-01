package com.businessos.backend.features.booking.dto;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

public class AvailableSlotResponse {
    
    private LocalDate date;
    private List<LocalTime> availableTimes;

    public AvailableSlotResponse(LocalDate date, List<LocalTime> availableTimes) {
        this.date = date;
        this.availableTimes = availableTimes;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public List<LocalTime> getAvailableTimes() {
        return availableTimes;
    }

    public void setAvailableTimes(List<LocalTime> availableTimes) {
        this.availableTimes = availableTimes;
    }
}
