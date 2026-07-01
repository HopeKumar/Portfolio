package com.businessos.backend.features.portfolio.repository;

import com.businessos.backend.features.portfolio.entity.Project;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.util.Optional;

public interface ProjectRepository extends MongoRepository<Project, String>, ProjectRepositoryCustom {
    Optional<Project> findBySlug(String slug);
    boolean existsBySlug(String slug);
    List<Project> findByFeaturedTrueAndPublishedTrue();
    long countByPublishedTrue();
    long countByPublishedFalse();
    long countByFeaturedTrue();
}
