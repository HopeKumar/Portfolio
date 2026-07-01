package com.businessos.backend.features.portfolio.repository;

import com.businessos.backend.features.portfolio.entity.ProjectCategory;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.Optional;

public interface ProjectCategoryRepository extends MongoRepository<ProjectCategory, String> {
    Optional<ProjectCategory> findBySlug(String slug);
    boolean existsBySlug(String slug);
}
