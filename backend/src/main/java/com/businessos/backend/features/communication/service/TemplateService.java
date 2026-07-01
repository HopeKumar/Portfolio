package com.businessos.backend.features.communication.service;

import com.businessos.backend.features.communication.dto.EmailTemplateRequest;
import com.businessos.backend.features.communication.entity.EmailTemplate;
import com.businessos.backend.features.communication.repository.EmailTemplateRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class TemplateService {

    private final EmailTemplateRepository templateRepository;

    public TemplateService(EmailTemplateRepository templateRepository) {
        this.templateRepository = templateRepository;
    }

    public EmailTemplate createTemplate(EmailTemplateRequest request) {
        EmailTemplate template = new EmailTemplate();
        template.setName(request.getName());
        template.setSubject(request.getSubject());
        template.setHtmlContent(request.getHtmlContent());
        template.setTextContent(request.getTextContent());
        template.setRequiredVariables(request.getRequiredVariables());
        return templateRepository.save(template);
    }

    public String renderHtmlContent(String templateName, Map<String, String> variables) {
        EmailTemplate template = templateRepository.findByName(templateName)
                .orElseThrow(() -> new IllegalArgumentException("Template not found: " + templateName));
        
        String content = template.getHtmlContent();
        if (variables != null) {
            for (Map.Entry<String, String> entry : variables.entrySet()) {
                content = content.replace("{{" + entry.getKey() + "}}", entry.getValue());
            }
        }
        return content;
    }

    public List<EmailTemplate> getAllTemplates() {
        return templateRepository.findAll();
    }
}
