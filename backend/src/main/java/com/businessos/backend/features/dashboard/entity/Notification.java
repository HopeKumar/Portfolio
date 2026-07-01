package com.businessos.backend.features.dashboard.entity;

import com.businessos.backend.shared.entity.BaseEntity;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "notifications")
public class Notification extends BaseEntity {

    private String title;
    private String message;
    private String type; // e.g. "NEW_LEAD", "SYSTEM_ALERT"
    private String severity = "INFO"; // INFO, WARNING, CRITICAL
    private boolean read = false;
    
    private String relatedEntity;
    private String relatedEntityId;
    private String createdBy = "system";

    public Notification() {}

    public Notification(String title, String message, String type, String severity) {
        this.title = title;
        this.message = message;
        this.type = type;
        this.severity = severity;
    }

    // Getters and Setters
    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getSeverity() {
        return severity;
    }

    public void setSeverity(String severity) {
        this.severity = severity;
    }

    public boolean isRead() {
        return read;
    }

    public void setRead(boolean read) {
        this.read = read;
    }

    public String getRelatedEntity() {
        return relatedEntity;
    }

    public void setRelatedEntity(String relatedEntity) {
        this.relatedEntity = relatedEntity;
    }

    public String getRelatedEntityId() {
        return relatedEntityId;
    }

    public void setRelatedEntityId(String relatedEntityId) {
        this.relatedEntityId = relatedEntityId;
    }

    public String getCreatedBy() {
        return createdBy;
    }

    public void setCreatedBy(String createdBy) {
        this.createdBy = createdBy;
    }
}
