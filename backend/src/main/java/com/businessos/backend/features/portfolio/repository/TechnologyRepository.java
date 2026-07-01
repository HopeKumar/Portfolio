package com.businessos.backend.features.portfolio.repository;

import com.businessos.backend.features.portfolio.entity.Technology;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface TechnologyRepository extends MongoRepository<Technology, String> {
    boolean existsByName(String name);
}
