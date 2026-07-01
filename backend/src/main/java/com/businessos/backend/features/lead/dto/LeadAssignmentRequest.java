package com.businessos.backend.features.lead.dto;

import jakarta.validation.constraints.NotBlank;

public class LeadAssignmentRequest {

    @NotBlank(message = "Assigned user is required")
    private String assignedUser;

    public String getAssignedUser() {
        return assignedUser;
    }

    public void setAssignedUser(String assignedUser) {
        this.assignedUser = assignedUser;
    }
}
