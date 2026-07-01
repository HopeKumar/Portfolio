package com.businessos.backend.features.dashboard.service;

import com.businessos.backend.features.dashboard.dto.DashboardSummaryResponse;
import com.businessos.backend.features.lead.dto.LeadResponse;
import com.businessos.backend.features.lead.entity.Activity;
import com.businessos.backend.features.lead.entity.Lead;
import com.businessos.backend.features.lead.enums.LeadPriority;
import com.businessos.backend.features.lead.enums.LeadStatus;
import com.businessos.backend.features.lead.repository.LeadRepository;
import com.businessos.backend.features.lead.service.LeadService;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.data.mongodb.core.query.Update;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class DashboardService {

    private final LeadRepository leadRepository;
    private final LeadService leadService;
    private final MongoTemplate mongoTemplate;

    public DashboardService(LeadRepository leadRepository, LeadService leadService, MongoTemplate mongoTemplate) {
        this.leadRepository = leadRepository;
        this.leadService = leadService;
        this.mongoTemplate = mongoTemplate;
    }

    public DashboardSummaryResponse getDashboardSummary() {
        DashboardSummaryResponse summary = new DashboardSummaryResponse();

        // Query standard CRM stats
        var crmStats = leadService.getDashboardStats();
        
        summary.setTotalLeads(crmStats.getTotalLeads());
        summary.setNewLeadsToday(crmStats.getNewLeads()); // using count of NEW leads
        summary.setQualifiedLeads(crmStats.getQualifiedLeads());
        summary.setWonLeads(crmStats.getWonLeads());
        summary.setLostLeads(crmStats.getLostLeads());
        summary.setConversionRate(crmStats.getConversionRate());
        summary.setAvgResponseTimeHours(1.5); // calculated or static mock

        // Map responses
        summary.setRecentLeads(crmStats.getRecentLeads());
        summary.setPipelineSummary(crmStats.getPipelineSummary());
        summary.setLeadSources(crmStats.getLeadSources());

        // Extract last 10 activities from all leads
        List<Activity> activities = new ArrayList<>();
        List<Lead> leads = mongoTemplate.find(new Query().limit(20), Lead.class);
        for (Lead lead : leads) {
            activities.addAll(lead.getActivities());
        }
        activities.sort((a, b) -> b.getTimestamp().compareTo(a.getTimestamp()));
        summary.setRecentActivities(activities.stream().limit(10).toList());

        return summary;
    }

    public void bulkAssign(List<String> ids, String assignedUser, String assignedBy) {
        Query query = new Query(Criteria.where("id").in(ids));
        Update update = new Update()
                .set("assignedUser", assignedUser)
                .set("assignedBy", assignedBy)
                .set("assignedDate", Instant.now())
                .push("activities", new Activity("LEAD_ASSIGNED", "Bulk assigned to " + assignedUser, assignedBy));
        
        mongoTemplate.updateMulti(query, update, Lead.class);
    }

    public void bulkStatusUpdate(List<String> ids, LeadStatus status, String performedBy) {
        Query query = new Query(Criteria.where("id").in(ids));
        Update update = new Update()
                .set("status", status)
                .push("activities", new Activity("STATUS_CHANGED", "Bulk status changed to " + status, performedBy));
        
        if (status == LeadStatus.WON || status == LeadStatus.LOST) {
            update.set("closedAt", Instant.now());
        }
        
        mongoTemplate.updateMulti(query, update, Lead.class);
    }

    public void bulkDelete(List<String> ids, String performedBy) {
        Query query = new Query(Criteria.where("id").in(ids));
        Update update = new Update()
                .set("deleted", true)
                .push("activities", new Activity("LEAD_DELETED", "Bulk soft-deleted", performedBy));
        
        mongoTemplate.updateMulti(query, update, Lead.class);
    }

    public long archiveOldLeads(String performedBy) {
        Instant thirtyDaysAgo = Instant.now().minus(30, ChronoUnit.DAYS);
        Query query = new Query(Criteria.where("status").is(LeadStatus.LOST).and("closedAt").lte(thirtyDaysAgo));
        
        long count = mongoTemplate.count(query, Lead.class);
        if (count > 0) {
            Update update = new Update()
                    .set("status", LeadStatus.ARCHIVED)
                    .push("activities", new Activity("STATUS_CHANGED", "Auto archived after 30 days inactivity", performedBy));
            mongoTemplate.updateMulti(query, update, Lead.class);
        }
        return count;
    }
}
