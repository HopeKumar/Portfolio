package com.businessos.backend.features.portfolio.mapper;

import com.businessos.backend.features.portfolio.dto.TechnologyRequest;
import com.businessos.backend.features.portfolio.dto.TechnologyResponse;
import com.businessos.backend.features.portfolio.entity.Technology;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.ReportingPolicy;
import org.mapstruct.factory.Mappers;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface TechnologyMapper {

    TechnologyMapper INSTANCE = Mappers.getMapper(TechnologyMapper.class);

    @Mapping(target = "id", ignore = true)
    Technology toEntity(TechnologyRequest request);

    TechnologyResponse toResponse(Technology entity);

    @Mapping(target = "id", ignore = true)
    void updateEntityFromDto(TechnologyRequest request, @MappingTarget Technology entity);
}
