package com.businessos.backend.features.communication.mapper;

import com.businessos.backend.features.communication.dto.EmailTemplateResponse;
import com.businessos.backend.features.communication.dto.NotificationResponse;
import com.businessos.backend.features.communication.entity.EmailTemplate;
import com.businessos.backend.features.communication.entity.Notification;
import org.mapstruct.Mapper;
import org.mapstruct.MappingConstants;

@Mapper(componentModel = MappingConstants.ComponentModel.SPRING)
public interface CommunicationMapper {
    NotificationResponse toResponse(Notification notification);
    EmailTemplateResponse toResponse(EmailTemplate template);
}
