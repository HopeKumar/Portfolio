package com.businessos.backend.features.booking.repository;

import com.businessos.backend.features.booking.entity.Booking;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class BookingRepositoryCustomImpl implements BookingRepositoryCustom {

    private final MongoTemplate mongoTemplate;

    public BookingRepositoryCustomImpl(MongoTemplate mongoTemplate) {
        this.mongoTemplate = mongoTemplate;
    }

    @Override
    public Page<Booking> searchBookings(String keyword, String status, Pageable pageable) {
        Query query = new Query();

        if (status != null && !status.isEmpty()) {
            query.addCriteria(Criteria.where("status").is(status));
        }

        if (keyword != null && !keyword.isEmpty()) {
            Criteria keywordCriteria = new Criteria().orOperator(
                    Criteria.where("customerName").regex(keyword, "i"),
                    Criteria.where("email").regex(keyword, "i"),
                    Criteria.where("company").regex(keyword, "i"),
                    Criteria.where("bookingNumber").regex(keyword, "i")
            );
            query.addCriteria(keywordCriteria);
        }

        query.addCriteria(Criteria.where("deleted").is(false));

        long count = mongoTemplate.count(query, Booking.class);

        query.with(pageable);
        List<Booking> bookings = mongoTemplate.find(query, Booking.class);

        return new PageImpl<>(bookings, pageable, count);
    }
}
