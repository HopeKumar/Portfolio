package com.businessos.backend.features.portfolio.controller;

import com.businessos.backend.features.portfolio.dto.*;
import com.businessos.backend.features.portfolio.service.PortfolioService;
import com.businessos.backend.features.portfolio.service.ProjectCategoryService;
import com.businessos.backend.features.portfolio.service.TechnologyService;
import com.businessos.backend.shared.dto.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admin/projects")
@PreAuthorize("hasAnyRole('ROLE_ADMIN', 'ROLE_SUPER_ADMIN')")
public class AdminPortfolioController {

    private final PortfolioService portfolioService;
    private final ProjectCategoryService categoryService;
    private final TechnologyService technologyService;

    public AdminPortfolioController(
            PortfolioService portfolioService,
            ProjectCategoryService categoryService,
            TechnologyService technologyService) {
        this.portfolioService = portfolioService;
        this.categoryService = categoryService;
        this.technologyService = technologyService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<ProjectResponse>> createProject(@Valid @RequestBody ProjectRequest request) {
        ProjectResponse response = portfolioService.createProject(request);
        return ResponseEntity.ok(ApiResponse.success(response, "Project created successfully"));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<ProjectResponse>> updateProject(
            @PathVariable String id,
            @Valid @RequestBody ProjectRequest request) {
        ProjectResponse response = portfolioService.updateProject(id, request);
        return ResponseEntity.ok(ApiResponse.success(response, "Project updated successfully"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteProject(@PathVariable String id) {
        portfolioService.deleteProject(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Project soft-deleted successfully"));
    }

    @PutMapping("/{id}/publish")
    public ResponseEntity<ApiResponse<ProjectResponse>> publishProject(@PathVariable String id) {
        ProjectResponse response = portfolioService.publishProject(id);
        return ResponseEntity.ok(ApiResponse.success(response, "Project published successfully"));
    }

    @PutMapping("/{id}/unpublish")
    public ResponseEntity<ApiResponse<ProjectResponse>> unpublishProject(@PathVariable String id) {
        ProjectResponse response = portfolioService.unpublishProject(id);
        return ResponseEntity.ok(ApiResponse.success(response, "Project unpublished successfully"));
    }

    @PutMapping("/{id}/feature")
    public ResponseEntity<ApiResponse<ProjectResponse>> featureProject(@PathVariable String id) {
        ProjectResponse response = portfolioService.featureProject(id);
        return ResponseEntity.ok(ApiResponse.success(response, "Project featured toggled"));
    }

    @PostMapping("/{id}/duplicate")
    public ResponseEntity<ApiResponse<ProjectResponse>> duplicateProject(@PathVariable String id) {
        ProjectResponse response = portfolioService.duplicateProject(id);
        return ResponseEntity.ok(ApiResponse.success(response, "Project duplicated successfully"));
    }

    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<PortfolioStatsResponse>> getStats() {
        PortfolioStatsResponse stats = portfolioService.getPortfolioStats();
        return ResponseEntity.ok(ApiResponse.success(stats, "Portfolio metrics loaded"));
    }

    // Categories management
    @PostMapping("/categories")
    public ResponseEntity<ApiResponse<ProjectCategoryResponse>> createCategory(
            @Valid @RequestBody ProjectCategoryRequest request) {
        ProjectCategoryResponse response = categoryService.createCategory(request);
        return ResponseEntity.ok(ApiResponse.success(response, "Category created successfully"));
    }

    @PutMapping("/categories/{id}")
    public ResponseEntity<ApiResponse<ProjectCategoryResponse>> updateCategory(
            @PathVariable String id,
            @Valid @RequestBody ProjectCategoryRequest request) {
        ProjectCategoryResponse response = categoryService.updateCategory(id, request);
        return ResponseEntity.ok(ApiResponse.success(response, "Category updated successfully"));
    }

    @DeleteMapping("/categories/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteCategory(@PathVariable String id) {
        categoryService.deleteCategory(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Category deleted successfully"));
    }

    // Technologies management
    @PostMapping("/technologies")
    public ResponseEntity<ApiResponse<TechnologyResponse>> createTechnology(
            @Valid @RequestBody TechnologyRequest request) {
        TechnologyResponse response = technologyService.createTechnology(request);
        return ResponseEntity.ok(ApiResponse.success(response, "Technology added successfully"));
    }

    @PutMapping("/technologies/{id}")
    public ResponseEntity<ApiResponse<TechnologyResponse>> updateTechnology(
            @PathVariable String id,
            @Valid @RequestBody TechnologyRequest request) {
        TechnologyResponse response = technologyService.updateTechnology(id, request);
        return ResponseEntity.ok(ApiResponse.success(response, "Technology updated successfully"));
    }

    @DeleteMapping("/technologies/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteTechnology(@PathVariable String id) {
        technologyService.deleteTechnology(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Technology deleted successfully"));
    }
}
