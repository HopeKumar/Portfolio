package com.businessos.backend.features.lead.dto;

import jakarta.validation.constraints.NotBlank;

public class LeadNoteRequest {

    @NotBlank(message = "Note message is required")
    private String message;

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
