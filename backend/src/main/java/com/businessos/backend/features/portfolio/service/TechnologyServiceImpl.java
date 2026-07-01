package com.businessos.backend.features.portfolio.service;

import com.businessos.backend.features.portfolio.dto.TechnologyRequest;
import com.businessos.backend.features.portfolio.dto.TechnologyResponse;
import com.businessos.backend.features.portfolio.entity.Technology;
import com.businessos.backend.features.portfolio.mapper.TechnologyMapper;
import com.businessos.backend.features.portfolio.repository.TechnologyRepository;
import com.businessos.backend.shared.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class TechnologyServiceImpl implements TechnologyService {

    private final TechnologyRepository repository;
    private final TechnologyMapper mapper;

    public TechnologyServiceImpl(TechnologyRepository repository, TechnologyMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    @Override
    public TechnologyResponse createTechnology(TechnologyRequest request) {
        if (repository.existsByName(request.getName())) {
            throw new IllegalArgumentException("Technology name already registered");
        }
        Technology entity = mapper.toEntity(request);
        Technology saved = repository.save(entity);
        return mapper.toResponse(saved);
    }

    @Override
    public List<TechnologyResponse> getAllTechnologies() {
        return repository.findAll().stream()
                .map(mapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public TechnologyResponse getTechnologyById(String id) {
        Technology entity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Technology not found"));
        return mapper.toResponse(entity);
    }

    @Override
    public TechnologyResponse updateTechnology(String id, TechnologyRequest request) {
        Technology entity = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Technology not found"));

        if (!entity.getName().equalsIgnoreCase(request.getName()) && repository.existsByName(request.getName())) {
            throw new IllegalArgumentException("Technology name already registered");
        }

        mapper.updateEntityFromDto(request, entity);
        Technology saved = repository.save(entity);
        return mapper.toResponse(saved);
    }

    @Override
    public void deleteTechnology(String id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Technology not found");
        }
        repository.deleteById(id);
    }
}
