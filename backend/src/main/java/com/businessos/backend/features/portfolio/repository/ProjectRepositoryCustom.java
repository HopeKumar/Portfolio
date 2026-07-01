package com.businessos.backend.features.portfolio.repository;

import com.businessos.backend.features.portfolio.entity.Project;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ProjectRepositoryCustom {
    Page<Project> searchAndFilterProjects(
            String search,
            String categoryId,
            String technologyId,
            String industry,
            Boolean featured,
            Boolean published,
            Integer year,
            Pageable pageable
    );
}
