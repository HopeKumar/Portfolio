package com.businessos.backend.features.portfolio.service;

import com.businessos.backend.features.portfolio.dto.ProjectCategoryRequest;
import com.businessos.backend.features.portfolio.dto.ProjectCategoryResponse;

import java.util.List;

public interface ProjectCategoryService {
    ProjectCategoryResponse createCategory(ProjectCategoryRequest request);
    List<ProjectCategoryResponse> getAllCategories();
    ProjectCategoryResponse getCategoryById(String id);
    ProjectCategoryResponse updateCategory(String id, ProjectCategoryRequest request);
    void deleteCategory(String id);
}
