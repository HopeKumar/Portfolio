package com.businessos.backend.features.communication.service;

import com.businessos.backend.features.communication.entity.EmailLog;
import com.businessos.backend.features.communication.provider.EmailProvider;
import com.businessos.backend.features.communication.repository.EmailLogRepository;
import com.businessos.backend.features.communication.repository.EmailTemplateRepository;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class EmailService {
    
    private final EmailProvider emailProvider;
    private final TemplateService templateService;
    private final EmailLogRepository emailLogRepository;
    private final EmailTemplateRepository templateRepository;

    public EmailService(EmailProvider emailProvider, TemplateService templateService, EmailLogRepository emailLogRepository, EmailTemplateRepository templateRepository) {
        this.emailProvider = emailProvider;
        this.templateService = templateService;
        this.emailLogRepository = emailLogRepository;
        this.templateRepository = templateRepository;
    }

    @Async
    public void sendTemplatedEmail(String to, String templateName, Map<String, String> variables) {
        try {
            String htmlBody = templateService.renderHtmlContent(templateName, variables);
            
            String subject = templateRepository.findByName(templateName)
                    .map(t -> t.getSubject())
                    .orElse("Notification from BusinessOS");
            
            String providerId = emailProvider.sendEmail(to, subject, htmlBody, null);
            
            EmailLog log = new EmailLog();
            log.setRecipient(to);
            log.setSubject(subject);
            log.setTemplateName(templateName);
            log.setStatus(providerId != null ? "SENT" : "FAILED");
            log.setProviderId(providerId);
            
            emailLogRepository.save(log);
        } catch (Exception e) {
            EmailLog log = new EmailLog();
            log.setRecipient(to);
            log.setTemplateName(templateName);
            log.setStatus("FAILED");
            log.setErrorMessage(e.getMessage());
            emailLogRepository.save(log);
        }
    }
}
