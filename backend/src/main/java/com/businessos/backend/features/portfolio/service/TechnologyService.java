package com.businessos.backend.features.portfolio.service;

import com.businessos.backend.features.portfolio.dto.TechnologyRequest;
import com.businessos.backend.features.portfolio.dto.TechnologyResponse;

import java.util.List;

public interface TechnologyService {
    TechnologyResponse createTechnology(TechnologyRequest request);
    List<TechnologyResponse> getAllTechnologies();
    TechnologyResponse getTechnologyById(String id);
    TechnologyResponse updateTechnology(String id, TechnologyRequest request);
    void deleteTechnology(String id);
}
