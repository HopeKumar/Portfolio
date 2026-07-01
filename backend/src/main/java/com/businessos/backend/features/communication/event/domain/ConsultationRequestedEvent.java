package com.businessos.backend.features.communication.event.domain;

public class ConsultationRequestedEvent {
    private String leadId;
    private String name;
    private String email;
    
    public ConsultationRequestedEvent() {}
    
    public ConsultationRequestedEvent(String leadId, String name, String email) {
        this.leadId = leadId;
        this.name = name;
        this.email = email;
    }
    
    public String getLeadId() { return leadId; }
    public void setLeadId(String leadId) { this.leadId = leadId; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
}
