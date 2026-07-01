package com.businessos.backend.features.booking.repository;

import com.businessos.backend.features.booking.entity.Booking;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface BookingRepository extends MongoRepository<Booking, String>, BookingRepositoryCustom {
    
    Optional<Booking> findByBookingNumber(String bookingNumber);
    
    List<Booking> findByLeadId(String leadId);
    
    List<Booking> findByPreferredDate(LocalDate preferredDate);
    
    boolean existsByBookingNumber(String bookingNumber);
}
