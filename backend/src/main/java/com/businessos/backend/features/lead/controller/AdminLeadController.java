package com.businessos.backend.features.lead.controller;

import com.businessos.backend.features.lead.dto.*;
import com.businessos.backend.features.lead.enums.LeadPriority;
import com.businessos.backend.features.lead.enums.LeadStatus;
import com.businessos.backend.features.lead.service.LeadService;
import com.businessos.backend.shared.dto.ApiResponse;
import com.businessos.backend.shared.dto.PagedResponse;
import jakarta.validation.Valid;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.List;

@RestController
@RequestMapping("/api/v1/leads")
@PreAuthorize("hasAnyRole('ROLE_ADMIN', 'ROLE_SUPER_ADMIN')")
public class AdminLeadController {

    private final LeadService leadService;

    public AdminLeadController(LeadService leadService) {
        this.leadService = leadService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<LeadResponse>>> getLeads(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) List<String> status,
            @RequestParam(required = false) List<String> priority,
            @RequestParam(required = false) List<String> source,
            @RequestParam(required = false) String assignedUser,
            @RequestParam(required = false) String country,
            @RequestParam(required = false) String projectType,
            @RequestParam(required = false) Instant startDate,
            @RequestParam(required = false) Instant endDate,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "DESC") String direction) {

        Sort sort = Sort.by(Sort.Direction.fromString(direction), sortBy);
        Pageable pageable = PageRequest.of(page, size, sort);

        PagedResponse<LeadResponse> response = leadService.searchAndFilterLeads(
                search, status, priority, source, assignedUser, country, projectType, startDate, endDate, pageable
        );
        return ResponseEntity.ok(ApiResponse.success(response, "Leads fetched successfully"));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<LeadResponse>> getLeadById(@PathVariable String id) {
        LeadResponse response = leadService.getLeadById(id);
        return ResponseEntity.ok(ApiResponse.success(response, "Lead details fetched"));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<LeadResponse>> updateLead(
            @PathVariable String id,
            @Valid @RequestBody LeadUpdateRequest request) {
        LeadResponse response = leadService.updateLead(id, request);
        return ResponseEntity.ok(ApiResponse.success(response, "Lead updated successfully"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteLead(@PathVariable String id) {
        leadService.deleteLead(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Lead deleted successfully"));
    }

    @PutMapping("/{id}/assign")
    public ResponseEntity<ApiResponse<LeadResponse>> assignLead(
            @PathVariable String id,
            @Valid @RequestBody LeadAssignmentRequest request) {
        String adminUser = SecurityContextHolder.getContext().getAuthentication().getName();
        LeadResponse response = leadService.assignLead(id, request.getAssignedUser(), adminUser);
        return ResponseEntity.ok(ApiResponse.success(response, "Lead assignment updated"));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<ApiResponse<LeadResponse>> changeStatus(
            @PathVariable String id,
            @RequestParam LeadStatus status) {
        String performer = SecurityContextHolder.getContext().getAuthentication().getName();
        LeadResponse response = leadService.changeStatus(id, status, performer);
        return ResponseEntity.ok(ApiResponse.success(response, "Status updated successfully"));
    }

    @PutMapping("/{id}/priority")
    public ResponseEntity<ApiResponse<LeadResponse>> changePriority(
            @PathVariable String id,
            @RequestParam LeadPriority priority) {
        String performer = SecurityContextHolder.getContext().getAuthentication().getName();
        LeadResponse response = leadService.changePriority(id, priority, performer);
        return ResponseEntity.ok(ApiResponse.success(response, "Priority updated successfully"));
    }

    @PostMapping("/{id}/notes")
    public ResponseEntity<ApiResponse<LeadResponse>> addNote(
            @PathVariable String id,
            @Valid @RequestBody LeadNoteRequest request) {
        String author = SecurityContextHolder.getContext().getAuthentication().getName();
        LeadResponse response = leadService.addNote(id, request.getMessage(), author);
        return ResponseEntity.ok(ApiResponse.success(response, "Note added successfully"));
    }

    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<CrmStatsResponse>> getStats() {
        CrmStatsResponse stats = leadService.getDashboardStats();
        return ResponseEntity.ok(ApiResponse.success(stats, "Dashboard statistics fetched"));
    }
}
