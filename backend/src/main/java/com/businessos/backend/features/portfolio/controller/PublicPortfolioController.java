package com.businessos.backend.features.portfolio.controller;

import com.businessos.backend.features.portfolio.dto.ProjectCategoryResponse;
import com.businessos.backend.features.portfolio.dto.ProjectResponse;
import com.businessos.backend.features.portfolio.dto.TechnologyResponse;
import com.businessos.backend.features.portfolio.service.PortfolioService;
import com.businessos.backend.features.portfolio.service.ProjectCategoryService;
import com.businessos.backend.features.portfolio.service.TechnologyService;
import com.businessos.backend.shared.dto.ApiResponse;
import com.businessos.backend.shared.dto.PagedResponse;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/projects")
public class PublicPortfolioController {

    private final PortfolioService portfolioService;
    private final ProjectCategoryService categoryService;
    private final TechnologyService technologyService;

    public PublicPortfolioController(
            PortfolioService portfolioService,
            ProjectCategoryService categoryService,
            TechnologyService technologyService) {
        this.portfolioService = portfolioService;
        this.categoryService = categoryService;
        this.technologyService = technologyService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<ProjectResponse>>> getProjects(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String categoryId,
            @RequestParam(required = false) String technologyId,
            @RequestParam(required = false) String industry,
            @RequestParam(required = false) Boolean featured,
            @RequestParam(required = false) Integer year,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "year") String sortBy,
            @RequestParam(defaultValue = "DESC") String direction) {

        Sort sort = Sort.by(Sort.Direction.fromString(direction), sortBy);
        Pageable pageable = PageRequest.of(page, size, sort);

        PagedResponse<ProjectResponse> response = portfolioService.searchAndFilterProjects(
                search, categoryId, technologyId, industry, featured, true, year, pageable
        );
        return ResponseEntity.ok(ApiResponse.success(response, "Projects loaded successfully"));
    }

    @GetMapping("/slug/{slug}")
    public ResponseEntity<ApiResponse<ProjectResponse>> getProjectBySlug(@PathVariable String slug) {
        ProjectResponse response = portfolioService.getProjectBySlug(slug);
        return ResponseEntity.ok(ApiResponse.success(response, "Project loaded successfully"));
    }

    @GetMapping("/featured")
    public ResponseEntity<ApiResponse<List<ProjectResponse>>> getFeatured() {
        List<ProjectResponse> response = portfolioService.getFeaturedProjects();
        return ResponseEntity.ok(ApiResponse.success(response, "Featured projects loaded"));
    }

    @GetMapping("/categories")
    public ResponseEntity<ApiResponse<List<ProjectCategoryResponse>>> getCategories() {
        List<ProjectCategoryResponse> response = categoryService.getAllCategories();
        return ResponseEntity.ok(ApiResponse.success(response, "Categories loaded"));
    }

    @GetMapping("/technologies")
    public ResponseEntity<ApiResponse<List<TechnologyResponse>>> getTechnologies() {
        List<TechnologyResponse> response = technologyService.getAllTechnologies();
        return ResponseEntity.ok(ApiResponse.success(response, "Technologies loaded"));
    }
}
