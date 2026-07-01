package com.businessos.backend.features.dashboard.controller;

import com.businessos.backend.features.dashboard.dto.BulkActionRequest;
import com.businessos.backend.features.dashboard.dto.DashboardSummaryResponse;
import com.businessos.backend.features.dashboard.service.DashboardService;
import com.businessos.backend.features.lead.enums.LeadStatus;
import com.businessos.backend.shared.dto.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admin/dashboard")
@PreAuthorize("hasAnyRole('ROLE_ADMIN', 'ROLE_SUPER_ADMIN')")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<DashboardSummaryResponse>> getSummary() {
        DashboardSummaryResponse summary = dashboardService.getDashboardSummary();
        return ResponseEntity.ok(ApiResponse.success(summary, "Dashboard statistics loaded successfully"));
    }

    @PostMapping("/bulk-assign")
    public ResponseEntity<ApiResponse<Void>> bulkAssign(@Valid @RequestBody BulkActionRequest request) {
        String adminUser = SecurityContextHolder.getContext().getAuthentication().getName();
        dashboardService.bulkAssign(request.getIds(), request.getValue(), adminUser);
        return ResponseEntity.ok(ApiResponse.success(null, "Bulk assignment completed"));
    }

    @PostMapping("/bulk-status")
    public ResponseEntity<ApiResponse<Void>> bulkStatusUpdate(@Valid @RequestBody BulkActionRequest request) {
        String adminUser = SecurityContextHolder.getContext().getAuthentication().getName();
        LeadStatus status = LeadStatus.valueOf(request.getValue());
        dashboardService.bulkStatusUpdate(request.getIds(), status, adminUser);
        return ResponseEntity.ok(ApiResponse.success(null, "Bulk status updates completed"));
    }

    @PostMapping("/bulk-delete")
    public ResponseEntity<ApiResponse<Void>> bulkDelete(@Valid @RequestBody BulkActionRequest request) {
        String adminUser = SecurityContextHolder.getContext().getAuthentication().getName();
        dashboardService.bulkDelete(request.getIds(), adminUser);
        return ResponseEntity.ok(ApiResponse.success(null, "Bulk soft-deletes completed"));
    }

    @PostMapping("/archive-old")
    public ResponseEntity<ApiResponse<Long>> archiveOldLeads() {
        String adminUser = SecurityContextHolder.getContext().getAuthentication().getName();
        long count = dashboardService.archiveOldLeads(adminUser);
        return ResponseEntity.ok(ApiResponse.success(count, "Archived " + count + " stale leads"));
    }
}
