package com.businessos.backend.features.dashboard.dto;

import com.businessos.backend.features.lead.dto.LeadResponse;
import com.businessos.backend.features.lead.entity.Activity;

import java.util.List;
import java.util.Map;

public class DashboardSummaryResponse {

    private long totalLeads;
    private long newLeadsToday;
    private long qualifiedLeads;
    private long wonLeads;
    private long lostLeads;
    private double conversionRate;
    private double avgResponseTimeHours; // mock or calculated

    private List<LeadResponse> recentLeads;
    private List<Activity> recentActivities;
    private Map<String, Long> pipelineSummary;
    private Map<String, Long> leadSources;

    public DashboardSummaryResponse() {}

    // Getters and Setters
    public long getTotalLeads() {
        return totalLeads;
    }

    public void setTotalLeads(long totalLeads) {
        this.totalLeads = totalLeads;
    }

    public long getNewLeadsToday() {
        return newLeadsToday;
    }

    public void setNewLeadsToday(long newLeadsToday) {
        this.newLeadsToday = newLeadsToday;
    }

    public long getQualifiedLeads() {
        return qualifiedLeads;
    }

    public void setQualifiedLeads(long qualifiedLeads) {
        this.qualifiedLeads = qualifiedLeads;
    }

    public long getWonLeads() {
        return wonLeads;
    }

    public void setWonLeads(long wonLeads) {
        this.wonLeads = wonLeads;
    }

    public long getLostLeads() {
        return lostLeads;
    }

    public void setLostLeads(long lostLeads) {
        this.lostLeads = lostLeads;
    }

    public double getConversionRate() {
        return conversionRate;
    }

    public void setConversionRate(double conversionRate) {
        this.conversionRate = conversionRate;
    }

    public double getAvgResponseTimeHours() {
        return avgResponseTimeHours;
    }

    public void setAvgResponseTimeHours(double avgResponseTimeHours) {
        this.avgResponseTimeHours = avgResponseTimeHours;
    }

    public List<LeadResponse> getRecentLeads() {
        return recentLeads;
    }

    public void setRecentLeads(List<LeadResponse> recentLeads) {
        this.recentLeads = recentLeads;
    }

    public List<Activity> getRecentActivities() {
        return recentActivities;
    }

    public void setRecentActivities(List<Activity> recentActivities) {
        this.recentActivities = recentActivities;
    }

    public Map<String, Long> getPipelineSummary() {
        return pipelineSummary;
    }

    public void setPipelineSummary(Map<String, Long> pipelineSummary) {
        this.pipelineSummary = pipelineSummary;
    }

    public Map<String, Long> getLeadSources() {
        return leadSources;
    }

    public void setLeadSources(Map<String, Long> leadSources) {
        this.leadSources = leadSources;
    }
}
