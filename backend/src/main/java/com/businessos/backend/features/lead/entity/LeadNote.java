package com.businessos.backend.features.lead.entity;

import java.time.Instant;

public class LeadNote {

    private String author;
    private String message;
    private Instant createdAt = Instant.now();
    private Instant updatedAt = Instant.now();

    public LeadNote() {}

    public LeadNote(String author, String message) {
        this.author = author;
        this.message = message;
    }

    // Getters and Setters
    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(Instant updatedAt) {
        this.updatedAt = updatedAt;
    }
}
