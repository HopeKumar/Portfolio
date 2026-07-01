package com.businessos.backend.features.communication.controller;

import com.businessos.backend.features.communication.dto.EmailTemplateRequest;
import com.businessos.backend.features.communication.dto.EmailTemplateResponse;
import com.businessos.backend.features.communication.entity.EmailTemplate;
import com.businessos.backend.features.communication.mapper.CommunicationMapper;
import com.businessos.backend.features.communication.service.EmailService;
import com.businessos.backend.features.communication.service.TemplateService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/v1/admin/communication")
@Tag(name = "Admin Communication", description = "Admin APIs for managing emails and templates")
@PreAuthorize("hasRole('ADMIN')")
public class AdminCommunicationController {

    private final TemplateService templateService;
    private final EmailService emailService;
    private final CommunicationMapper communicationMapper;

    public AdminCommunicationController(TemplateService templateService, EmailService emailService, CommunicationMapper communicationMapper) {
        this.templateService = templateService;
        this.emailService = emailService;
        this.communicationMapper = communicationMapper;
    }

    @Operation(summary = "Create an email template")
    @PostMapping("/templates")
    public ResponseEntity<EmailTemplateResponse> createTemplate(@Valid @RequestBody EmailTemplateRequest request) {
        EmailTemplate template = templateService.createTemplate(request);
        return ResponseEntity.ok(communicationMapper.toResponse(template));
    }

    @Operation(summary = "Get all email templates")
    @GetMapping("/templates")
    public ResponseEntity<List<EmailTemplateResponse>> getAllTemplates() {
        List<EmailTemplateResponse> responses = templateService.getAllTemplates().stream()
                .map(communicationMapper::toResponse)
                .collect(Collectors.toList());
        return ResponseEntity.ok(responses);
    }
    
    @Operation(summary = "Send a test email")
    @PostMapping("/test-email")
    public ResponseEntity<Void> sendTestEmail(@RequestParam String email, @RequestParam String templateName) {
        emailService.sendTemplatedEmail(email, templateName, Map.of("name", "Test User"));
        return ResponseEntity.ok().build();
    }
}
