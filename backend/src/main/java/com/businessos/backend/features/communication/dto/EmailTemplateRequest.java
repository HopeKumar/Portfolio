package com.businessos.backend.features.communication.dto;

import jakarta.validation.constraints.NotBlank;
import java.util.List;

public class EmailTemplateRequest {
    @NotBlank(message = "Name is required")
    private String name;
    
    @NotBlank(message = "Subject is required")
    private String subject;
    
    @NotBlank(message = "HTML content is required")
    private String htmlContent;
    
    private String textContent;
    private List<String> requiredVariables;
    
    public EmailTemplateRequest() {}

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
}
