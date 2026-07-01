package com.businessos.backend.features.lead.repository;

import com.businessos.backend.features.lead.entity.Lead;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.time.Instant;
import java.util.List;

public interface LeadRepositoryCustom {
    Page<Lead> searchAndFilterLeads(
            String search,
            List<String> statuses,
            List<String> priorities,
            List<String> sources,
            String assignedUser,
            String country,
            String projectType,
            Instant startDate,
            Instant endDate,
            Pageable pageable
    );
}
