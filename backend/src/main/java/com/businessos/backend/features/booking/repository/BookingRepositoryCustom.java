package com.businessos.backend.features.booking.repository;

import com.businessos.backend.features.booking.entity.Booking;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface BookingRepositoryCustom {
    
    Page<Booking> searchBookings(String keyword, String status, Pageable pageable);
    
}
