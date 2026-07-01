package com.businessos.backend.features.dashboard.controller;

import com.businessos.backend.features.dashboard.dto.GlobalSearchResult;
import com.businessos.backend.features.dashboard.service.GlobalSearchService;
import com.businessos.backend.shared.dto.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/admin/search")
@PreAuthorize("hasAnyRole('ROLE_ADMIN', 'ROLE_SUPER_ADMIN')")
public class GlobalSearchController {

    private final GlobalSearchService searchService;

    public GlobalSearchController(GlobalSearchService searchService) {
        this.searchService = searchService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<GlobalSearchResult>> search(@RequestParam String query) {
        GlobalSearchResult result = searchService.search(query);
        return ResponseEntity.ok(ApiResponse.success(result, "Global search completed"));
    }
}
