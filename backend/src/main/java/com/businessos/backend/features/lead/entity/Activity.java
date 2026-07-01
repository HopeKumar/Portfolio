package com.businessos.backend.features.lead.entity;

import java.time.Instant;

public class Activity {

    private String type; // e.g. "LEAD_CREATED", "STATUS_CHANGED", "NOTE_ADDED", "ASSIGNED"
    private String description;
    private String performedBy;
    private Instant timestamp = Instant.now();

    public Activity() {}

    public Activity(String type, String description, String performedBy) {
        this.type = type;
        this.description = description;
        this.performedBy = performedBy;
    }

    // Getters and Setters
    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getPerformedBy() {
        return performedBy;
    }

    public void setPerformedBy(String performedBy) {
        this.performedBy = performedBy;
    }

    public Instant getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(Instant timestamp) {
        this.timestamp = timestamp;
    }
}
