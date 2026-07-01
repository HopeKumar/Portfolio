package com.businessos.backend.features.lead.service;

import com.businessos.backend.features.lead.dto.*;
import com.businessos.backend.features.lead.entity.Activity;
import com.businessos.backend.features.lead.entity.Lead;
import com.businessos.backend.features.lead.entity.LeadNote;
import com.businessos.backend.features.lead.enums.LeadPriority;
import com.businessos.backend.features.lead.enums.LeadSource;
import com.businessos.backend.features.lead.enums.LeadStatus;
import com.businessos.backend.features.lead.mapper.LeadMapper;
import com.businessos.backend.features.lead.repository.LeadRepository;
import com.businessos.backend.features.communication.event.EventPublisher;
import com.businessos.backend.features.communication.event.domain.LeadCreatedEvent;
import com.businessos.backend.features.communication.event.domain.ConsultationRequestedEvent;
import com.businessos.backend.features.communication.event.domain.LeadAssignedEvent;
import com.businessos.backend.shared.dto.PagedResponse;
import com.businessos.backend.shared.exception.ResourceNotFoundException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class LeadServiceImpl implements LeadService {

    private final LeadRepository leadRepository;
    private final LeadMapper leadMapper;
    private final EventPublisher eventPublisher;

    public LeadServiceImpl(LeadRepository leadRepository, LeadMapper leadMapper, EventPublisher eventPublisher) {
        this.leadRepository = leadRepository;
        this.leadMapper = leadMapper;
        this.eventPublisher = eventPublisher;
    }

    @Override
    public LeadResponse createContactLead(ContactRequest request) {
        Lead lead = leadMapper.toEntity(request);
        lead.getActivities().add(new Activity("LEAD_CREATED", "Lead registered via contact form", "system"));
        Lead saved = leadRepository.save(lead);
        String fullName = (saved.getFirstName() != null ? saved.getFirstName() : "") + " " + (saved.getLastName() != null ? saved.getLastName() : "");
        eventPublisher.publishEvent(new LeadCreatedEvent(saved.getId(), fullName.trim(), saved.getEmail()));
        return leadMapper.toResponse(saved);
    }

    @Override
    public LeadResponse createConsultationLead(ConsultationRequest request) {
        Lead lead = leadMapper.toEntity(request);
        lead.getActivities().add(new Activity("LEAD_CREATED", "Lead registered via consultation request", "system"));
        
        // Add consultation details to message
        String details = String.format("Consultation requested. Preferred Date: %s, Time: %s (%s). Message: %s",
                request.getPreferredDate(), request.getPreferredTime(), request.getTimezone(), request.getMessage());
        lead.setMessage(details);
        
        Lead saved = leadRepository.save(lead);
        String fullName = (saved.getFirstName() != null ? saved.getFirstName() : "") + " " + (saved.getLastName() != null ? saved.getLastName() : "");
        eventPublisher.publishEvent(new ConsultationRequestedEvent(saved.getId(), fullName.trim(), saved.getEmail()));
        return leadMapper.toResponse(saved);
    }

    @Override
    public LeadResponse getLeadById(String id) {
        Lead lead = leadRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead not found with ID: " + id));
        return leadMapper.toResponse(lead);
    }

    @Override
    public LeadResponse updateLead(String id, LeadUpdateRequest request) {
        Lead lead = leadRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead not found with ID: " + id));

        leadMapper.updateEntityFromDto(request, lead);
        lead.getActivities().add(new Activity("LEAD_UPDATED", "Lead details updated", "manager"));
        Lead saved = leadRepository.save(lead);
        return leadMapper.toResponse(saved);
    }

    @Override
    public void deleteLead(String id) {
        Lead lead = leadRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead not found with ID: " + id));
        lead.setDeleted(true);
        lead.getActivities().add(new Activity("LEAD_DELETED", "Lead soft-deleted", "manager"));
        leadRepository.save(lead);
    }

    @Override
    public LeadResponse archiveLead(String id) {
        return changeStatus(id, LeadStatus.ARCHIVED, "manager");
    }

    @Override
    public LeadResponse restoreLead(String id) {
        return changeStatus(id, LeadStatus.NEW, "manager");
    }

    @Override
    public LeadResponse assignLead(String id, String assignedUser, String assignedBy) {
        Lead lead = leadRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead not found with ID: " + id));

        String previousUser = lead.getAssignedUser();
        lead.setAssignedUser(assignedUser);
        lead.setAssignedBy(assignedBy);
        lead.setAssignedDate(Instant.now());

        lead.getActivities().add(new Activity(
                "LEAD_ASSIGNED",
                "Assigned to " + assignedUser + " by " + assignedBy,
                assignedBy
        ));

        Lead saved = leadRepository.save(lead);
        String fullName = (saved.getFirstName() != null ? saved.getFirstName() : "") + " " + (saved.getLastName() != null ? saved.getLastName() : "");
        eventPublisher.publishEvent(new LeadAssignedEvent(saved.getId(), fullName.trim(), saved.getEmail(), previousUser, assignedUser));
        return leadMapper.toResponse(saved);
    }

    @Override
    public LeadResponse changeStatus(String id, LeadStatus status, String performedBy) {
        Lead lead = leadRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead not found with ID: " + id));

        // Enforce basic pipeline rule: Won/Lost leads are terminal, but allow reset to NEW if restored
        if ((lead.getStatus() == LeadStatus.WON || lead.getStatus() == LeadStatus.LOST) && status != LeadStatus.NEW) {
            throw new IllegalStateException("Cannot change status of a closed/won/lost lead");
        }

        lead.getActivities().add(new Activity(
                "STATUS_CHANGED",
                "Status updated from " + lead.getStatus() + " to " + status,
                performedBy
        ));
        
        lead.setStatus(status);
        if (status == LeadStatus.WON || status == LeadStatus.LOST) {
            lead.setClosedAt(Instant.now());
        }

        Lead saved = leadRepository.save(lead);
        return leadMapper.toResponse(saved);
    }

    @Override
    public LeadResponse changePriority(String id, LeadPriority priority, String performedBy) {
        Lead lead = leadRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead not found with ID: " + id));

        lead.getActivities().add(new Activity(
                "PRIORITY_CHANGED",
                "Priority updated from " + lead.getPriority() + " to " + priority,
                performedBy
        ));
        
        lead.setPriority(priority);
        Lead saved = leadRepository.save(lead);
        return leadMapper.toResponse(saved);
    }

    @Override
    public LeadResponse addNote(String id, String noteMessage, String author) {
        Lead lead = leadRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead not found with ID: " + id));

        lead.getNotes().add(new LeadNote(author, noteMessage));
        lead.getActivities().add(new Activity("NOTE_ADDED", "Note added by " + author, author));
        Lead saved = leadRepository.save(lead);
        return leadMapper.toResponse(saved);
    }

    @Override
    public PagedResponse<LeadResponse> searchAndFilterLeads(
            String search,
            List<String> statuses,
            List<String> priorities,
            List<String> sources,
            String assignedUser,
            String country,
            String projectType,
            Instant startDate,
            Instant endDate,
            Pageable pageable) {

        Page<Lead> page = leadRepository.searchAndFilterLeads(
                search, statuses, priorities, sources, assignedUser, country, projectType, startDate, endDate, pageable
        );

        List<LeadResponse> responses = page.getContent().stream()
                .map(leadMapper::toResponse)
                .collect(Collectors.toList());

        return new PagedResponse<>(
                responses,
                page.getNumber(),
                page.getSize(),
                page.getTotalElements(),
                page.getTotalPages(),
                page.isLast()
        );
    }

    @Override
    public CrmStatsResponse getDashboardStats() {
        CrmStatsResponse stats = new CrmStatsResponse();

        long total = leadRepository.count();
        stats.setTotalLeads(total);
        stats.setNewLeads(leadRepository.countByStatus(LeadStatus.NEW));
        stats.setQualifiedLeads(leadRepository.countByStatus(LeadStatus.QUALIFIED));
        stats.setWonLeads(leadRepository.countByStatus(LeadStatus.WON));
        stats.setLostLeads(leadRepository.countByStatus(LeadStatus.LOST));

        double rate = total == 0 ? 0.0 : ((double) stats.getWonLeads() / total) * 100.0;
        stats.setConversionRate(rate);

        // Fetch recent 5 leads
        Pageable topFive = PageRequest.of(0, 5, Sort.by(Sort.Direction.DESC, "createdAt"));
        Page<Lead> page = leadRepository.searchAndFilterLeads(
                null, null, null, null, null, null, null, null, null, topFive
        );
        stats.setRecentLeads(page.getContent().stream().map(leadMapper::toResponse).collect(Collectors.toList()));

        // Pipeline summary
        Map<String, Long> summary = new HashMap<>();
        for (LeadStatus status : LeadStatus.values()) {
            summary.put(status.name(), leadRepository.countByStatus(status));
        }
        stats.setPipelineSummary(summary);

        // Sources summary
        Map<String, Long> sources = new HashMap<>();
        for (LeadSource source : LeadSource.values()) {
            sources.put(source.name(), leadRepository.countBySource(source));
        }
        stats.setLeadSources(sources);

        return stats;
    }
}
