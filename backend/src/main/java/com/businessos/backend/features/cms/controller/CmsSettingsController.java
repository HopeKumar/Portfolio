package com.businessos.backend.features.cms.controller;

import com.businessos.backend.features.cms.entity.CmsSettings;
import com.businessos.backend.features.cms.service.CmsSettingsService;
import com.businessos.backend.shared.dto.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1")
public class CmsSettingsController {

    private final CmsSettingsService service;

    public CmsSettingsController(CmsSettingsService service) {
        this.service = service;
    }

    @GetMapping("/public/cms/{key}")
    public ResponseEntity<ApiResponse<CmsSettings>> getSettings(@PathVariable String key) {
        CmsSettings response = service.getSettings(key);
        return ResponseEntity.ok(ApiResponse.success(response, "CMS Settings fetched successfully"));
    }

    @PutMapping("/cms/{key}")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ResponseEntity<ApiResponse<CmsSettings>> updateSettings(
            @PathVariable String key,
            @RequestBody Map<String, Object> data) {
        CmsSettings response = service.updateSettings(key, data);
        return ResponseEntity.ok(ApiResponse.success(response, "CMS Settings updated successfully"));
    }
}
