package com.businessos.backend.features.dashboard.controller;

import com.businessos.backend.features.dashboard.dto.SystemHealthResponse;
import com.businessos.backend.features.dashboard.service.SystemHealthService;
import com.businessos.backend.shared.dto.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/admin/system")
@PreAuthorize("hasAnyRole('ROLE_ADMIN', 'ROLE_SUPER_ADMIN')")
public class SystemController {

    private final SystemHealthService healthService;

    public SystemController(SystemHealthService healthService) {
        this.healthService = healthService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<SystemHealthResponse>> getSystemHealth() {
        SystemHealthResponse response = healthService.getHealth();
        return ResponseEntity.ok(ApiResponse.success(response, "System health fetched successfully"));
    }
}
