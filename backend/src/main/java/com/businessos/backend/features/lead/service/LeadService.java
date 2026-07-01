package com.businessos.backend.features.lead.service;

import com.businessos.backend.features.lead.dto.*;
import com.businessos.backend.features.lead.enums.LeadPriority;
import com.businessos.backend.features.lead.enums.LeadStatus;
import com.businessos.backend.shared.dto.PagedResponse;
import org.springframework.data.domain.Pageable;

import java.time.Instant;
import java.util.List;

public interface LeadService {
    LeadResponse createContactLead(ContactRequest request);
    LeadResponse createConsultationLead(ConsultationRequest request);
    
    LeadResponse getLeadById(String id);
    LeadResponse updateLead(String id, LeadUpdateRequest request);
    void deleteLead(String id);
    
    LeadResponse archiveLead(String id);
    LeadResponse restoreLead(String id);
    
    LeadResponse assignLead(String id, String assignedUser, String assignedBy);
    LeadResponse changeStatus(String id, LeadStatus status, String performedBy);
    LeadResponse changePriority(String id, LeadPriority priority, String performedBy);
    
    LeadResponse addNote(String id, String noteMessage, String author);
    
    PagedResponse<LeadResponse> searchAndFilterLeads(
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

    CrmStatsResponse getDashboardStats();
}
