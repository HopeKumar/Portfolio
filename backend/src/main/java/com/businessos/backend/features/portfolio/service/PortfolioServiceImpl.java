package com.businessos.backend.features.portfolio.service;

import com.businessos.backend.features.portfolio.dto.*;
import com.businessos.backend.features.portfolio.entity.Project;
import com.businessos.backend.features.portfolio.entity.ProjectCategory;
import com.businessos.backend.features.portfolio.mapper.ProjectMapper;
import com.businessos.backend.features.portfolio.repository.ProjectCategoryRepository;
import com.businessos.backend.features.portfolio.repository.ProjectRepository;
import com.businessos.backend.features.portfolio.repository.TechnologyRepository;
import com.businessos.backend.shared.dto.PagedResponse;
import com.businessos.backend.shared.exception.ResourceNotFoundException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class PortfolioServiceImpl implements PortfolioService {

    private final ProjectRepository projectRepository;
    private final ProjectCategoryRepository categoryRepository;
    private final TechnologyRepository technologyRepository;
    private final ProjectMapper mapper;

    public PortfolioServiceImpl(
            ProjectRepository projectRepository,
            ProjectCategoryRepository categoryRepository,
            TechnologyRepository technologyRepository,
            ProjectMapper mapper) {
        this.projectRepository = projectRepository;
        this.categoryRepository = categoryRepository;
        this.technologyRepository = technologyRepository;
        this.mapper = mapper;
    }

    @Override
    public ProjectResponse createProject(ProjectRequest request) {
        if (projectRepository.existsBySlug(request.getSlug())) {
            throw new IllegalArgumentException("Slug is already in use");
        }
        Project project = mapper.toEntity(request);
        Project saved = projectRepository.save(project);
        return mapper.toResponse(saved);
    }

    @Override
    public ProjectResponse getProjectById(String id) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));
        return mapper.toResponse(project);
    }

    @Override
    public ProjectResponse getProjectBySlug(String slug) {
        Project project = projectRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with slug: " + slug));
        return mapper.toResponse(project);
    }

    @Override
    public ProjectResponse updateProject(String id, ProjectRequest request) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));

        if (!project.getSlug().equals(request.getSlug()) && projectRepository.existsBySlug(request.getSlug())) {
            throw new IllegalArgumentException("Slug is already in use");
        }

        mapper.updateEntityFromDto(request, project);
        Project saved = projectRepository.save(project);
        return mapper.toResponse(saved);
    }

    @Override
    public void deleteProject(String id) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));
        project.setDeleted(true);
        projectRepository.save(project);
    }

    @Override
    public ProjectResponse publishProject(String id) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));
        project.setPublished(true);
        Project saved = projectRepository.save(project);
        return mapper.toResponse(saved);
    }

    @Override
    public ProjectResponse unpublishProject(String id) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));
        project.setPublished(false);
        Project saved = projectRepository.save(project);
        return mapper.toResponse(saved);
    }

    @Override
    public ProjectResponse featureProject(String id) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));
        project.setFeatured(!project.isFeatured());
        Project saved = projectRepository.save(project);
        return mapper.toResponse(saved);
    }

    @Override
    public ProjectResponse duplicateProject(String id) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));
        
        Project copy = mapper.clone(project);
        copy.setSlug(project.getSlug() + "-copy-" + UUID.randomUUID().toString().substring(0, 5));
        copy.setPublished(false);
        copy.setFeatured(false);

        Project saved = projectRepository.save(copy);
        return mapper.toResponse(saved);
    }

    @Override
    public List<ProjectResponse> getFeaturedProjects() {
        return projectRepository.findByFeaturedTrueAndPublishedTrue().stream()
                .map(mapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public PagedResponse<ProjectResponse> searchAndFilterProjects(
            String search,
            String categoryId,
            String technologyId,
            String industry,
            Boolean featured,
            Boolean published,
            Integer year,
            Pageable pageable) {

        Page<Project> page = projectRepository.searchAndFilterProjects(
                search, categoryId, technologyId, industry, featured, published, year, pageable
        );

        List<ProjectResponse> responses = page.getContent().stream()
                .map(mapper::toResponse)
                .collect(Collectors.toList());

        return new PagedResponse<>(
                responses,
                page.getNumber(),
                page.getSize(),
                page.getTotalElements(),
                page.getTotalPages(),
                page.isLast()
        );
    }

    @Override
    public PortfolioStatsResponse getPortfolioStats() {
        PortfolioStatsResponse stats = new PortfolioStatsResponse();

        stats.setTotalProjects(projectRepository.count());
        stats.setPublished(projectRepository.countByPublishedTrue());
        stats.setDrafts(projectRepository.countByPublishedFalse());
        stats.setFeatured(projectRepository.countByFeaturedTrue());
        stats.setTechnologiesUsed(technologyRepository.count());

        // Group counts by Category mapping
        Map<String, Long> categoryCount = new HashMap<>();
        List<ProjectCategory> categories = categoryRepository.findAll();
        for (ProjectCategory cat : categories) {
            long count = projectRepository.searchAndFilterProjects(
                    null, cat.getId(), null, null, null, null, null, Pageable.unpaged()
            ).getTotalElements();
            categoryCount.put(cat.getName(), count);
        }
        stats.setProjectsByCategory(categoryCount);

        // Mock empty or static Industry groupings for catalog counts
        stats.setProjectsByIndustry(Map.of("AI & Automation", stats.getTotalProjects()));

        return stats;
    }
}
