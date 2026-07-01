package com.businessos.backend.features.lead.mapper;

import com.businessos.backend.features.lead.dto.ContactRequest;
import com.businessos.backend.features.lead.dto.ConsultationRequest;
import com.businessos.backend.features.lead.dto.LeadResponse;
import com.businessos.backend.features.lead.dto.LeadUpdateRequest;
import com.businessos.backend.features.lead.entity.Lead;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.ReportingPolicy;
import org.mapstruct.factory.Mappers;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface LeadMapper {

    LeadMapper INSTANCE = Mappers.getMapper(LeadMapper.class);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "source", constant = "CONTACT_FORM")
    @Mapping(target = "status", constant = "NEW")
    @Mapping(target = "priority", constant = "MEDIUM")
    @Mapping(target = "notes", ignore = true)
    @Mapping(target = "activities", ignore = true)
    Lead toEntity(ContactRequest request);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "firstName", source = "name") // split or set name directly
    @Mapping(target = "source", constant = "BOOKING")
    @Mapping(target = "status", constant = "NEW")
    @Mapping(target = "priority", constant = "MEDIUM")
    @Mapping(target = "notes", ignore = true)
    @Mapping(target = "activities", ignore = true)
    Lead toEntity(ConsultationRequest request);

    LeadResponse toResponse(Lead lead);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "notes", ignore = true)
    @Mapping(target = "activities", ignore = true)
    void updateEntityFromDto(LeadUpdateRequest request, @MappingTarget Lead lead);
}
