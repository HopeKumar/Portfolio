package com.businessos.backend.features.communication.repository;

import com.businessos.backend.features.communication.entity.Notification;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface NotificationRepository extends MongoRepository<Notification, String> {
    List<Notification> findByRecipientOrderByCreatedAtDesc(String recipient);
    List<Notification> findByRecipientAndReadFalseOrderByCreatedAtDesc(String recipient);
    void deleteByExpiresAtBefore(LocalDateTime date);
}
