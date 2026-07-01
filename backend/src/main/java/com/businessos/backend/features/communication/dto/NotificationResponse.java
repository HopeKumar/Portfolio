package com.businessos.backend.features.communication.dto;

import com.businessos.backend.features.communication.enums.NotificationSeverity;
import com.businessos.backend.features.communication.enums.NotificationType;
import java.time.LocalDateTime;

public class NotificationResponse {
    private String id;
    private String title;
    private String message;
    private NotificationType type;
    private NotificationSeverity severity;
    private boolean read;
    private LocalDateTime createdAt;
    private String relatedEntity;
    private String relatedEntityId;
    
    public NotificationResponse() {}
    
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    public NotificationType getType() { return type; }
    public void setType(NotificationType type) { this.type = type; }
    public NotificationSeverity getSeverity() { return severity; }
    public void setSeverity(NotificationSeverity severity) { this.severity = severity; }
    public boolean isRead() { return read; }
    public void setRead(boolean read) { this.read = read; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public String getRelatedEntity() { return relatedEntity; }
    public void setRelatedEntity(String relatedEntity) { this.relatedEntity = relatedEntity; }
    public String getRelatedEntityId() { return relatedEntityId; }
    public void setRelatedEntityId(String relatedEntityId) { this.relatedEntityId = relatedEntityId; }
}
