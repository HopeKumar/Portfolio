package com.businessos.backend.features.portfolio.mapper;

import com.businessos.backend.features.portfolio.dto.ProjectRequest;
import com.businessos.backend.features.portfolio.dto.ProjectResponse;
import com.businessos.backend.features.portfolio.entity.Project;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.ReportingPolicy;
import org.mapstruct.factory.Mappers;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface ProjectMapper {

    ProjectMapper INSTANCE = Mappers.getMapper(ProjectMapper.class);

    @Mapping(target = "id", ignore = true)
    Project toEntity(ProjectRequest request);

    ProjectResponse toResponse(Project entity);

    @Mapping(target = "id", ignore = true)
    void updateEntityFromDto(ProjectRequest request, @MappingTarget Project entity);

    @Mapping(target = "id", ignore = true)
    Project clone(Project entity);
}
