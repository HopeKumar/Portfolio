package com.businessos.backend.features.dashboard.repository;

import com.businessos.backend.features.dashboard.entity.Notification;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface NotificationRepository extends MongoRepository<Notification, String> {
    List<Notification> findByReadFalse();
    long countByReadFalse();
}
