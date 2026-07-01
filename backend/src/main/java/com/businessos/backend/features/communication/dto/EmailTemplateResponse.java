package com.businessos.backend.features.communication.dto;

import java.time.LocalDateTime;
import java.util.List;

public class EmailTemplateResponse {
    private String id;
    private String name;
    private String subject;
    private String htmlContent;
    private String textContent;
    private List<String> requiredVariables;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    public EmailTemplateResponse() {}
    
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }
    public String getHtmlContent() { return htmlContent; }
    public void setHtmlContent(String htmlContent) { this.htmlContent = htmlContent; }
    public String getTextContent() { return textContent; }
    public void setTextContent(String textContent) { this.textContent = textContent; }
    public List<String> getRequiredVariables() { return requiredVariables; }
    public void setRequiredVariables(List<String> requiredVariables) { this.requiredVariables = requiredVariables; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
