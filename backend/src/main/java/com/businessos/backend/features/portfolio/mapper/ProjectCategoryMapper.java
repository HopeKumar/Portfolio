package com.businessos.backend.features.portfolio.mapper;

import com.businessos.backend.features.portfolio.dto.ProjectCategoryRequest;
import com.businessos.backend.features.portfolio.dto.ProjectCategoryResponse;
import com.businessos.backend.features.portfolio.entity.ProjectCategory;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.ReportingPolicy;
import org.mapstruct.factory.Mappers;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface ProjectCategoryMapper {

    ProjectCategoryMapper INSTANCE = Mappers.getMapper(ProjectCategoryMapper.class);

    @Mapping(target = "id", ignore = true)
    ProjectCategory toEntity(ProjectCategoryRequest request);

    ProjectCategoryResponse toResponse(ProjectCategory entity);

    @Mapping(target = "id", ignore = true)
    void updateEntityFromDto(ProjectCategoryRequest request, @MappingTarget ProjectCategory entity);
}
