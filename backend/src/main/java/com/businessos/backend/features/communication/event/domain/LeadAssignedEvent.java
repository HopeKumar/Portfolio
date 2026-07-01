package com.businessos.backend.features.communication.event.domain;

public class LeadAssignedEvent {
    private String leadId;
    private String name;
    private String email;
    private String previousUser;
    private String newUser;
    
    public LeadAssignedEvent() {}
    
    public LeadAssignedEvent(String leadId, String name, String email, String previousUser, String newUser) {
        this.leadId = leadId;
        this.name = name;
        this.email = email;
        this.previousUser = previousUser;
        this.newUser = newUser;
    }
    
    public String getLeadId() { return leadId; }
    public void setLeadId(String leadId) { this.leadId = leadId; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPreviousUser() { return previousUser; }
    public void setPreviousUser(String previousUser) { this.previousUser = previousUser; }
    public String getNewUser() { return newUser; }
    public void setNewUser(String newUser) { this.newUser = newUser; }
}
