package com.businessos.backend.features.portfolio.service;

import com.businessos.backend.features.portfolio.dto.*;
import com.businessos.backend.shared.dto.PagedResponse;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface PortfolioService {
    ProjectResponse createProject(ProjectRequest request);
    ProjectResponse getProjectById(String id);
    ProjectResponse getProjectBySlug(String slug);
    
    ProjectResponse updateProject(String id, ProjectRequest request);
    void deleteProject(String id);

    ProjectResponse publishProject(String id);
    ProjectResponse unpublishProject(String id);
    ProjectResponse featureProject(String id);
    ProjectResponse duplicateProject(String id);

    List<ProjectResponse> getFeaturedProjects();

    PagedResponse<ProjectResponse> searchAndFilterProjects(
            String search,
            String categoryId,
            String technologyId,
            String industry,
            Boolean featured,
            Boolean published,
            Integer year,
            Pageable pageable
    );

    PortfolioStatsResponse getPortfolioStats();
}
