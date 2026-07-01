package com.businessos.backend.features.portfolio.service;

import com.businessos.backend.features.portfolio.dto.ProjectCategoryRequest;
import com.businessos.backend.features.portfolio.dto.ProjectCategoryResponse;
import com.businessos.backend.features.portfolio.entity.ProjectCategory;
import com.businessos.backend.features.portfolio.mapper.ProjectCategoryMapper;
import com.businessos.backend.features.portfolio.repository.ProjectCategoryRepository;
import com.businessos.backend.shared.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProjectCategoryServiceImpl implements ProjectCategoryService {

    private final ProjectCategoryRepository repository;
    private final ProjectCategoryMapper mapper;

    public ProjectCategoryServiceImpl(ProjectCategoryRepository repository, ProjectCategoryMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    @Override
    public ProjectCategoryResponse createCategory(ProjectCategoryRequest request) {
        if (repository.existsBySlug(request.getSlug())) {
            throw new IllegalArgumentException("Slug is already in use");
        }
        ProjectCategory entity = mapper.toEntity(request);
        ProjectCategory saved = repository.save(entity);
        return mapper.toResponse(saved);
    }

    @Override
    public List<ProjectCategoryResponse> getAllCategories() {
        return repository.findAll().stream()
                .map(mapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public ProjectCategoryResponse getCategoryById(String id) {
        ProjectCategory entity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found"));
        return mapper.toResponse(entity);
    }

    @Override
    public ProjectCategoryResponse updateCategory(String id, ProjectCategoryRequest request) {
        ProjectCategory entity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found"));
        
        if (!entity.getSlug().equals(request.getSlug()) && repository.existsBySlug(request.getSlug())) {
            throw new IllegalArgumentException("Slug is already in use");
        }

        mapper.updateEntityFromDto(request, entity);
        ProjectCategory saved = repository.save(entity);
        return mapper.toResponse(saved);
    }

    @Override
    public void deleteCategory(String id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Category not found");
        }
        repository.deleteById(id);
    }
}
