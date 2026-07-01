package com.businessos.backend.features.lead.controller;

import com.businessos.backend.features.lead.dto.ContactRequest;
import com.businessos.backend.features.lead.dto.ConsultationRequest;
import com.businessos.backend.features.lead.dto.LeadResponse;
import com.businessos.backend.features.lead.service.LeadService;
import com.businessos.backend.shared.dto.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1")
public class PublicLeadController {

    private final LeadService leadService;

    public PublicLeadController(LeadService leadService) {
        this.leadService = leadService;
    }

    @PostMapping("/contact")
    public ResponseEntity<ApiResponse<LeadResponse>> submitContactForm(@Valid @RequestBody ContactRequest request) {
        LeadResponse response = leadService.createContactLead(request);
        return ResponseEntity.ok(ApiResponse.success(response, "Enquiry received successfully"));
    }

    @PostMapping("/consultations")
    public ResponseEntity<ApiResponse<LeadResponse>> submitConsultationRequest(@Valid @RequestBody ConsultationRequest request) {
        LeadResponse response = leadService.createConsultationLead(request);
        return ResponseEntity.ok(ApiResponse.success(response, "Consultation requested successfully"));
    }
}
