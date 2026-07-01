package com.businessos.backend.features.lead.repository;

import com.businessos.backend.features.lead.entity.Lead;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface LeadRepository extends MongoRepository<Lead, String>, LeadRepositoryCustom {
    long countByStatus(com.businessos.backend.features.lead.enums.LeadStatus status);
    long countBySource(com.businessos.backend.features.lead.enums.LeadSource source);
}
