package com.businessos.backend.features.communication.service;

import com.businessos.backend.features.communication.entity.Notification;
import com.businessos.backend.features.communication.enums.NotificationSeverity;
import com.businessos.backend.features.communication.enums.NotificationType;
import com.businessos.backend.features.communication.repository.NotificationRepository;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotificationService {
    
    private final NotificationRepository notificationRepository;

    public NotificationService(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    @Async
    public void createNotification(String recipient, String title, String message, 
                                   NotificationType type, NotificationSeverity severity,
                                   String relatedEntity, String relatedEntityId) {
        Notification notification = new Notification();
        notification.setRecipient(recipient);
        notification.setTitle(title);
        notification.setMessage(message);
        notification.setType(type);
        notification.setSeverity(severity);
        notification.setRead(false);
        notification.setRelatedEntity(relatedEntity);
        notification.setRelatedEntityId(relatedEntityId);
        
        notificationRepository.save(notification);
    }

    public List<Notification> getUnreadNotifications(String recipient) {
        return notificationRepository.findByRecipientAndReadFalseOrderByCreatedAtDesc(recipient);
    }
    
    public void markAsRead(String notificationId) {
        notificationRepository.findById(notificationId).ifPresent(notification -> {
            notification.setRead(true);
            notificationRepository.save(notification);
        });
    }
}
